"""Waist posture: turns mood and head direction into a body pose.

Subscribes /kerfur/pad_state and /kerfur/neck_pose, publishes /kerfur/waist_pose
(and the waist's speed/accel multipliers on /kerfur/waist_dynamics) for the
waist_controller micro-ROS node on the ESP32.

The neck does attention and is fast; the waist does posture and is slow. Two
layers are summed into one pose:

  POSTURE - from PAD, eased over posture_tau_sec.
            arousal   -> height: up when alert, slumped when low. The sleepy
                         and sick modes drop a little further.
            dominance -> lean: forward (and nodding in) when confident, drawn
                         back when not.
  FOLLOW  - the body follows the head. When the neck is turned past a dead
            band, the waist takes up a fraction of that yaw, eased over
            follow_tau_sec. The camera rides on the head and neck_tracker nulls
            image error, so the neck gives the angle back by itself as the
            body arrives. That only holds while the waist stays several times
            slower than the neck; keep follow_tau_sec well above the neck's
            response or the two loops fight.

Pose message: geometry_msgs/Twist carrying degrees and millimetres relative to
the waist's rest pose (the firmware contract, NOT SI):
  angular.x = pitch deg (negative tilts forward), angular.z = yaw deg
  linear.y = fore/aft mm (forward +), linear.z = height mm (up +)

Limits: the firmware refuses a whole pose if any leg is out of range, and a
refused pose means no motion at all. So every axis is clamped here to the
*_min / *_max parameters, which must sit inside the waist's real envelope
(measure it with waist_demo.py sweep; it changes with the shafts and the
firmware rest pose). Refusals reported on /kerfur/waist_log are surfaced as a
warning so a too-wide limit is visible instead of a silently frozen waist.

Fail soft: if pad_state goes stale the posture eases to neutral; if neck_pose
goes stale the follow eases to straight ahead. The pose is re-sent once a
second so the waist picks it up when it is armed.
"""

import math

import rclpy
from rclpy.node import Node

from geometry_msgs.msg import Twist, Vector3
from std_msgs.msg import String
from kerfur_msgs.msg import PADState


LOW_MODES = ("sleepy", "sick")


def clamp(v, lo, hi):
    return max(lo, min(hi, v))


class WaistPosture(Node):
    def __init__(self):
        super().__init__("waist_posture")

        # --- Parameters (declared with defaults; set in kerfur_params.yaml) ---
        self.declare_parameter("publish_rate_hz", 10.0)
        # Posture layer.
        self.declare_parameter("posture_tau_sec", 3.0)        # ease time; higher = lazier
        self.declare_parameter("height_per_arousal_mm", 8.0)  # arousal +1 -> this far up
        self.declare_parameter("low_mode_drop_mm", 6.0)       # extra slump in sleepy / sick
        self.declare_parameter("lean_per_dominance_mm", 8.0)  # dominance +1 -> this far forward
        self.declare_parameter("pitch_per_dominance_deg", 4.0)  # ... and nodding in this much
        # Follow layer.
        self.declare_parameter("follow_ratio", 0.3)           # share of neck yaw the body takes
        self.declare_parameter("follow_dead_deg", 6.0)        # neck yaw below this: body stays put
        self.declare_parameter("follow_tau_sec", 2.5)
        # Envelope (relative to the firmware rest pose). Must be inside the
        # waist's real reach or poses get refused.
        self.declare_parameter("height_min_mm", -8.0)
        self.declare_parameter("height_max_mm", 8.0)
        self.declare_parameter("lean_min_mm", -12.0)
        self.declare_parameter("lean_max_mm", 3.0)
        self.declare_parameter("pitch_limit_deg", 4.0)
        self.declare_parameter("yaw_limit_deg", 10.0)
        # Housekeeping.
        self.declare_parameter("stale_sec", 3.0)
        self.declare_parameter("min_delta", 0.1)              # deg or mm; publish threshold
        self.declare_parameter("speed_mult", 0.3)             # the waist carries the upper body
        self.declare_parameter("accel_mult", 0.3)

        g = lambda n: self.get_parameter(n).value
        self.rate = g("publish_rate_hz")
        self.posture_tau = g("posture_tau_sec")
        self.height_per_arousal = g("height_per_arousal_mm")
        self.low_mode_drop = g("low_mode_drop_mm")
        self.lean_per_dominance = g("lean_per_dominance_mm")
        self.pitch_per_dominance = g("pitch_per_dominance_deg")
        self.follow_ratio = g("follow_ratio")
        self.follow_dead = g("follow_dead_deg")
        self.follow_tau = g("follow_tau_sec")
        self.height_min, self.height_max = g("height_min_mm"), g("height_max_mm")
        self.lean_min, self.lean_max = g("lean_min_mm"), g("lean_max_mm")
        self.pitch_limit = g("pitch_limit_deg")
        self.yaw_limit = g("yaw_limit_deg")
        self.stale_sec = g("stale_sec")
        self.min_delta = g("min_delta")
        self.speed_mult = g("speed_mult")
        self.accel_mult = g("accel_mult")

        # --- State ---
        self.arousal = self.dominance = 0.0
        self.mode = "default"
        self.neck_yaw = 0.0                    # deg, firmware frame
        self.last_pad = None
        self.last_neck = None
        # Current eased pose: height mm, lean mm, lean-in pitch deg, yaw deg.
        self.height = self.lean = self.pitch_in = self.yaw = 0.0
        self.sent = None
        self.last_refusal_warn = None

        # --- I/O ---
        self.create_subscription(PADState, "/kerfur/pad_state", self.on_pad, 10)
        self.create_subscription(Twist, "/kerfur/neck_pose", self.on_neck, 10)
        self.create_subscription(String, "/kerfur/waist_log", self.on_waist_log, 10)
        self.pose_pub = self.create_publisher(Twist, "/kerfur/waist_pose", 10)
        self.dyn_pub = self.create_publisher(Vector3, "/kerfur/waist_dynamics", 10)

        self.create_timer(1.0 / self.rate, self.tick)
        self.create_timer(1.0, self.keepalive)

        self.get_logger().info(
            f"waist_posture up: /kerfur/waist_pose at {self.rate}Hz, "
            f"posture tau {self.posture_tau}s, follow {self.follow_ratio} of neck yaw "
            f"past {self.follow_dead} deg, tau {self.follow_tau}s"
        )

    # ----- inputs -----------------------------------------------------------
    def on_pad(self, msg: PADState):
        self.arousal = clamp(msg.arousal, -1.0, 1.0)
        self.dominance = clamp(msg.dominance, -1.0, 1.0)
        self.mode = msg.mode
        self.last_pad = self.get_clock().now()

    def on_neck(self, msg: Twist):
        self.neck_yaw = msg.angular.z
        self.last_neck = self.get_clock().now()

    def on_waist_log(self, msg: String):
        if "refused" not in msg.data:
            return
        now = self.get_clock().now()
        if (self.last_refusal_warn is not None and
                (now - self.last_refusal_warn).nanoseconds / 1e9 < 5.0):
            return
        self.last_refusal_warn = now
        self.get_logger().warn(
            f"waist refused a pose (height {self.height:+.1f} mm, lean {self.lean:+.1f} mm, "
            f"pitch-in {self.pitch_in:+.1f} deg, yaw {self.yaw:+.1f} deg) - "
            f"tighten the *_min/*_max limits. Firmware said: {msg.data}"
        )

    # ----- helpers ----------------------------------------------------------
    def _stale(self, t):
        return t is None or (self.get_clock().now() - t).nanoseconds / 1e9 > self.stale_sec

    def _targets(self):
        """Where each axis wants to be right now, already clamped."""
        if self._stale(self.last_pad):
            height = lean = pitch_in = 0.0
        else:
            height = self.arousal * self.height_per_arousal
            if self.mode in LOW_MODES:
                height -= self.low_mode_drop
            lean = self.dominance * self.lean_per_dominance
            pitch_in = self.dominance * self.pitch_per_dominance

        if self._stale(self.last_neck):
            yaw = 0.0
        else:
            excess = max(0.0, abs(self.neck_yaw) - self.follow_dead)
            yaw = math.copysign(excess * self.follow_ratio, self.neck_yaw)

        return (clamp(height, self.height_min, self.height_max),
                clamp(lean, self.lean_min, self.lean_max),
                clamp(pitch_in, -self.pitch_limit, self.pitch_limit),
                clamp(yaw, -self.yaw_limit, self.yaw_limit))

    # ----- main loop --------------------------------------------------------
    def tick(self):
        t_height, t_lean, t_pitch, t_yaw = self._targets()
        dt = 1.0 / self.rate
        a_post = 1.0 - math.exp(-dt / self.posture_tau)
        a_foll = 1.0 - math.exp(-dt / self.follow_tau)
        self.height += (t_height - self.height) * a_post
        self.lean += (t_lean - self.lean) * a_post
        self.pitch_in += (t_pitch - self.pitch_in) * a_post
        self.yaw += (t_yaw - self.yaw) * a_foll

        cur = (self.height, self.lean, self.pitch_in, self.yaw)
        if self.sent is not None and all(abs(c - s) < self.min_delta
                                         for c, s in zip(cur, self.sent)):
            return
        self._publish_pose()

    def keepalive(self):
        self.dyn_pub.publish(Vector3(x=float(self.speed_mult), y=float(self.accel_mult), z=0.0))
        self._publish_pose()

    def _publish_pose(self):
        self.sent = (self.height, self.lean, self.pitch_in, self.yaw)
        msg = Twist()
        msg.linear.z = float(self.height)
        msg.linear.y = float(self.lean)
        msg.angular.x = float(-self.pitch_in)   # firmware frame: negative pitch tilts forward
        msg.angular.z = float(self.yaw)
        self.pose_pub.publish(msg)


def main():
    rclpy.init()
    node = WaistPosture()
    try:
        rclpy.spin(node)
    except KeyboardInterrupt:
        pass
    finally:
        node.destroy_node()
        rclpy.shutdown()


if __name__ == "__main__":
    main()
