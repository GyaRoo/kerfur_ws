
// Every element in the face that can ever be toggled.
// Statics (whiskers, nose) are not listed because they never change.
const ALL_TOGGLEABLE = [
  "blur", "blul", "boyr", "boyl",
  "eyer", "eyel",
  "eshr", "eshl",
  "wnkr", "wnkl",
  "slpr", "slpl",
  "pplr", "ppll",
  "mthi", "mtho", "mthv", "mthd",
  "zzz1", "zzz2",
  "swtd",
  "ven1", "ven2", "ven3",
  "grid",
  "cir1", "cir2", "cir3", "cir4", "cir5", "cir6", "cir7", "cir8"
];

// What's visible in each named expression.
// Anything in ALL_TOGGLEABLE that isn't listed here is hidden for that expression.
const EXPRESSIONS = {
//NEUTRAL - PAD DEAD CENTER
 neutral: {
  visible: ["eyer", "eyel", "pplr", "ppll", "mthd"],
  lids: { rti: 0, rto: 0, rbi: 0, rbo: 0, lti: 0, lto: 0, lbi: 0, lbo: 0},
  brows: { l_rotate: 0, r_rotate: 0, l_translate: 0, r_translate: 0 },
  blinks: true,
  zzz: false,
  spinner: false,
  sacca: true,
  cross: false,
  track: true,
},
//BORED PAD ---
 bored: {
  visible: ["eyer", "eyel", "pplr", "ppll", "mthd"],
  lids: { rti: 0.2, rto: 0.2, rbi: 0.2, rbo: 0.2, lti: 0.2, lto: 0.2, lbi: 0.2, lbo: 0.2},
  brows: { l_rotate: 0, r_rotate: 0, l_translate: 0, r_translate: 0 },
  blinks: true,
  zzz: false,
  spinner: false,
  sacca: true,
  cross: false,
  track: true,
},
//DISDAINFUL PAD --+
 disdainful: {
  visible: ["eyer", "eyel", "pplr", "ppll", "mthv"],
  lids: { rti: 0.4, rto: 0.1, rbi: 0, rbo: 0, lti: 0, lto: 0, lbi: 0, lbo: 0},
  brows: { l_rotate: 0, r_rotate: -15, l_translate: 0, r_translate: 100 },
  blinks: true,
  zzz: false,
  spinner: false,
  sacca: true,
  cross: false,
  track: true,
},
//ANXIOUS PAD -+-
 anxious: {
  visible: ["eyer", "eyel", "pplr", "ppll", "mthd", "swtd"],
  lids: { rti: 0, rto: 0, rbi: 0, rbo: 0, lti: 0, lto: 0, lbi: 0, lbo: 0},
  brows: { l_rotate: 0, r_rotate: 0, l_translate: 0, r_translate: 0 },
  blinks: true,
  zzz: false,
  spinner: false,
  sacca: true,
  cross: false,
  track: true,
  pupilScale: 0.9,
},
//ANGRY PAD -++
 angry: {
  visible: ["eyer", "eyel", "pplr", "ppll", "mthv", "ven1", "ven2", "ven3"],
  lids: { rti: 0.5, rto: 0.1, rbi: 0, rbo: 0, lti: 0.5, lto: 0.1, lbi: 0, lbo: 0},
  brows: { l_rotate: 20, r_rotate: -20, l_translate: 125, r_translate: 125 },
  blinks: true,
  zzz: false,
  spinner: false,
  sacca: true,
  cross: false,
  track: true,
  pupilScale: 0.9,
},
//DOCILE PAD +--
 docile: {
  visible: ["eyer", "eyel", "pplr", "ppll", "mthi"],
  lids: { rti: 0, rto: 0, rbi: 0, rbo: 0, lti: 0, lto: 0, lbi: 0, lbo: 0},
  brows: { l_rotate: 0, r_rotate: 0, l_translate: 0, r_translate: 0 },
  blinks: true,
  zzz: false,
  spinner: false,
  sacca: true,
  cross: false,
  track: true,
 },
 //RELAXED PAD +-+
 relaxed: {
  visible: ["eyer", "eyel", "mthi"],  // note: no pupils!
  lids: { rti: 0.4, rto: 0.5, rbi: 0.4, rbo: 0.3, lti: 0.4, lto: 0.5, lbi: 0.4, lbo: 0.3},
  brows: { l_rotate: -5, r_rotate: 5, l_translate: 0, r_translate: 0 },
  blinks: false,
  zzz: true,
  spinner: false,
  sacca: false,
  cross: false,
  track: true,
},
 //SURPRISED PAD ++-
 surprised: {
  visible: ["eyer", "eyel", "pplr", "ppll", "mtho"],
  lids: { rti: 0, rto: 0, rbi: 0, rbo: 0, lti: 0, lto: 0, lbi: 0, lbo: 0},
  brows: { l_rotate: 0, r_rotate: 0, l_translate: 0, r_translate: 0 },
  blinks: true,
  zzz: false,
  spinner: false,
  sacca: true,
  cross: false,
  track: true,
},
 //JOYFUL PAD +++
 joyful: {
  visible: ["eyer", "eyel", "pplr", "ppll", "mthi"],
  lids: { rti: 0.4, rto: 0.1, rbi: 0, rbo: 0, lti: 0.5, lto: 0.1, lbi: 0, lbo: 0},
  brows: { l_rotate: 20, r_rotate: -15, l_translate: 125, r_translate: 100 },
  blinks: true,
  zzz: false,
  spinner: false,
  sacca: true,
  cross: false,
  track: true,
},
//SLEEPY SPECIAL CAL PAD INDEPENDENT
 sleepy: {
  visible: ["eyer", "eyel", "mthi", "zzz1", "zzz2"],  // note: no pupils!
  lids: { rti: 0.4, rto: 0.5, rbi: 0.4, rbo: 0.3, lti: 0.4, lto: 0.5, lbi: 0.4, lbo: 0.3},
  brows: { l_rotate: -5, r_rotate: 5, l_translate: 0, r_translate: 0 },
  blinks: false,
  zzz: true,
  spinner: false,
  sacca: false,
  cross: false,
  track: false,
},
//HAPPY PAD DEPENDENT HAPPY SPIKE
 happy: {
  visible: ["eyer", "eyel", "pplr", "ppll", "mtho", "blur", "blul"],  
  lids: { rti: 0.5, rto: 0.0, rbi: 0.4, rbo: 0, lti: 0.5, lto: 0.0, lbi: 0.4, lbo: 0},
  brows: { l_rotate: 15, r_rotate: -15, l_translate: 80, r_translate: 80 },
  blinks: false,
  zzz: false,
  spinner: false,
  sacca: false,
  cross: false,
  track: false,
  pupilScale: 1.3,
  arc: true,
},
//WINK TBD
 wink: {
  visible: ["eyer", "eyel", "pplr", "ppll", "mtho", ],  
  lids: { rti: 0, rto: 0, rbi: 0, rbo: 0, lti: 0, lto: 0, lbi: 0, lbo: 0},
  brows: { l_rotate: 5, r_rotate: -5, l_translate: 0, r_translate: 0 },
  blinks: false,
  zzz: false,
  spinner: false,
  sacca: false,
  cross: false,
  track: false,
  arc2: true,
},
//ERROR PAD SYSTEM DISCONNECTED
 error: {
  visible: ["eyer", "eyel", "pplr", "ppll", "mthd", "cir1", "cir2", "cir3", "cir4", "cir5", "cir6", "cir7", "cir8"], 
  lids: { topInner: 0.5, topOuter: 0.5, bottomInner: 0.3, bottomOuter: 0.3 },    // top lid fully closed
  lids: { rti: 0.5, rto: 0.5, rbi: 0.2, rbo: 0.2, lti: 0.5, lto: 0.5, lbi: 0.3, lbo: 0.3},
  brows: { l_rotate: 0, r_rotate: 0, l_translate: 100, r_translate: 0 },
  blinks: false,
  zzz: false,
  spinner: true,
  sacca: true,
  cross: false,
  track: false,
},
//SCRAPS
 sultry: {
  visible: ["eyer", "eyel", "pplr", "ppll", "mthi", "boyl", "boyr"],
  lids: { rti: 0.4, rto: 0.4, rbi: 0.2, rbo: 0.4, lti: 0.4, lto: 0.4, lbi: 0.2, lbo: 0.4},
  brows: { l_rotate: -15, r_rotate: 15, l_translate: 100, r_translate: 125 },
  eyespin: {deg: 20},
  blinks: true,
  zzz: false,
  spinner: false,
  sacca: true,
  cross: false,
  pupilScale: 0.8,
},
 ahegao: {
  visible: ["eyer", "eyel", "pplr", "ppll", "mtho", "swtd"],
  lids: { rti: 0, rto: 0, rbi: 0.5, rbo: 0.5, lti: 0, lto: 0, lbi: 0.3, lbo: 0.3},
  brows: { l_rotate: -15, r_rotate: 15, l_translate: 10, r_translate: 0 },
  blinks: false,
  zzz: false,
  spinner: false,
  sacca: false,
  cross: true,
},
 happyold: {
  visible: ["wnkr", "wnkl", "mtho"],
  lids: { rti: 0, rto: 0, rbi: 0, rbo: 0, lti: 0, lto: 0, lbi: 0, lbo: 0},
  brows: { l_rotate: 0, r_rotate: 0, l_translate: 0, r_translate: 0 },
  blinks: false,
  zzz: false,
  spinner: false,
  sacca: false,
  cross: false,
},


};

///////////////////////////////////GAZE DIRECTION///////////////////////////////////

function lookAt(x, y) {
  // x and y are normalized: -1 to 1, where 0,0 is center
  // We translate by a small amount so the pupil stays within the eye
  const maxOffset = 35;  // in SVG cm units, since that's our viewBox unit
  const dx = x * maxOffset;
  const dy = y * maxOffset;
  const expr = EXPRESSIONS[activeExpression];
	if (expr && expr.track) {  
		document.getElementById("pplr_move").style.transform = `translate(${dx}px, ${dy}px)`;
		document.getElementById("ppll_move").style.transform = `translate(${dx}px, ${dy}px)`;
	}
}

function crossAt(x, y) {
  // x and y are normalized: -1 to 1, where 0,0 is center
  // We translate by a small amount so the pupil stays within the eye
  const maxOffset = 35;  // in SVG cm units, since that's our viewBox unit
  const dx = x * maxOffset;
  const dy = y * maxOffset;
  
  document.getElementById("pplr_move").style.transform = `translate(${dx}px, ${dy}px)`;
  document.getElementById("ppll_move").style.transform = `translate(${-dx}px, ${dy}px)`;
}

function saccAt(x, y) {
  // x and y are normalized: -1 to 1, where 0,0 is center
  // We translate by a small amount so the pupil stays within the eye
  const maxOffset = 35;  // in SVG cm units, since that's our viewBox unit
  const dx = x * maxOffset;
  const dy = y * maxOffset;
  
  document.getElementById("pplr_sacc").setAttribute("transform", `translate(${dx}, ${dy})`);
  document.getElementById("ppll_sacc").setAttribute("transform", `translate(${dx}, ${dy})`);
}

///////////////////////////////////EYE ROTATION///////////////////////////////////

function setEyeL(rotateDeg) {
  // Pivot around the approximate center of the left brow
  // (adjust these to your brow's actual center in viewBox coords)
  const pivotX = 247;
  const pivotY = 272;  // remember the Y flip
  document.getElementById("eyel_spin").setAttribute(
    "transform",
    `rotate(${rotateDeg}, ${pivotX}, ${pivotY})`
  );
}

function setEyeR(rotateDeg) {
  // Pivot around the approximate center of the left brow
  // (adjust these to your brow's actual center in viewBox coords)
  const pivotX = 752;
  const pivotY = 272;  // remember the Y flip
  document.getElementById("eyer_spin").setAttribute(
    "transform",
    `rotate(${rotateDeg}, ${pivotX}, ${pivotY})`
  );
}

function setEyes(degrees) {
  setEyeR(degrees);
  setEyeL(-degrees);
}

///////////////////////////////////BROW POSITION///////////////////////////////////

function setBrowL(translateY, rotateDeg) {
  // Pivot around the approximate center of the left brow
  // (adjust these to your brow's actual center in viewBox coords)
  const pivotX = 400;
  const pivotY = 70;  // remember the Y flip
  document.getElementById("brwl_move").setAttribute(
    "transform",
    `translate(0, ${translateY}) rotate(${rotateDeg}, ${pivotX}, ${pivotY})`
  );
}

function setBrowR(translateY, rotateDeg) {
  // Pivot around the approximate center of the left brow
  // (adjust these to your brow's actual center in viewBox coords)
  const pivotX = 600;
  const pivotY = 70;  // remember the Y flip
  document.getElementById("brwr_move").setAttribute(
    "transform",
    `translate(0, ${translateY}) rotate(${rotateDeg}, ${pivotX}, ${pivotY})`
  );
}

///////////////////////////////////Automation///////////////////////////////////


// The expression we're nominally in, separate from what's
// momentarily on screen. Blinks and other transient effects
// can change what's drawn without changing this.
let activeExpression = "neutral";

// Internal function: actually toggle the DOM to show a given expression.
// Does NOT update activeExpression. Used by both setExpression and transients.
function applyExpression(name) {
  const expr = EXPRESSIONS[name];
  if (!expr) {
    console.warn("unknown expression:", name);
    return;
  }
  
  // Visibility
  for (const partId of ALL_TOGGLEABLE) {
    const element = document.getElementById(partId);
    if (!element) continue;
    if (expr.visible.includes(partId)) {
      element.style.display = "";
    } else {
      element.style.display = "none";
    }
  }
  
  // Lids
  if (expr.lids) {
  setLidsR(expr.lids.rti, expr.lids.rto, expr.lids.rbi, expr.lids.rbo);
  setLidsL(expr.lids.lti, expr.lids.lto, expr.lids.lbi, expr.lids.lbo);
  }
  if (expr) {
  douBlink();
  }
  // Brows
  if (expr.brows) {
    setBrowL(expr.brows.l_translate, expr.brows.l_rotate);
    setBrowR(expr.brows.r_translate, expr.brows.r_rotate);
  }
    // Zzz animation: start if expression wants it, stop otherwise
  if (expr.zzz) {
    startZzz();
  } else {
    stopZzz();
  }
  
  if (expr.eyespin) {
  setEyes(expr.eyespin.deg);
  } else {
  setEyes(0);
  }
  
  
  
  if (expr.spinner) {
  startSpinner();
  } else {
  stopSpinner();
  }
  
  if (expr.cross) {
  crossAt(0.1,-1);
  } else {
  crossAt(0,0);
  }
 
  if (expr.arc) {
  saccAt(0,0);
  douBlink();
  crossAt(3,0.3);
  setPups (0.5,0,0.5,0);
  } else {
  crossAt(0,0);
  setPups (0,0,0,0);
  }
 
 
if (expr.pupilScale !== undefined) {
  setPupilScale(expr.pupilScale);
} else {
  setPupilScale(1.2);  // default
}  


  
}

// Public function: change the expression and remember it.
// This is what you call from the console or from outside.
function setExpression(name) {
  
  applyExpression(name);
  activeExpression = name;
}

// Show the blink expression briefly, then restore whatever we were in.
function doBlink() {
  // Snap lids fully closed
  setLids(1, 1, 0, 0);
  
  // After the blink duration, restore the active expression's lids
  setTimeout(() => {
	saccAt(0, 0);
    const expr = EXPRESSIONS[activeExpression];
    if (expr && expr.lids) {
      setLidsR(
        expr.lids.rti,
        expr.lids.rto,
        expr.lids.rbi,
        expr.lids.rbo,
	  );
	  setLidsL(
		expr.lids.lti,
        expr.lids.lto,
        expr.lids.lbi,
        expr.lids.lbo
      );
    } else {
      // Fallback: fully open if active expression has no lid info
      setLids(0, 0, 0, 0);
    }
  }, 120);
}

function douBlink() {
  // Snap lids fully closed
  setLids(0.5, 0.5, 0.5, 0.5);
  
  // After the blink duration, restore the active expression's lids
  setTimeout(() => {
	saccAt(0, 0);
    const expr = EXPRESSIONS[activeExpression];
    if (expr && expr.lids) {
      setLidsR(
        expr.lids.rti,
        expr.lids.rto,
        expr.lids.rbi,
        expr.lids.rbo,
	  );
	  setLidsL(
		expr.lids.lti,
        expr.lids.lto,
        expr.lids.lbi,
        expr.lids.lbo
      );
    } else {
      // Fallback: fully open if active expression has no lid info
      setLids(0, 0, 0, 0);
    }
  }, 120);
}
// Schedule the next blink at a randomized interval.
// Calls itself recursively to chain blinks indefinitely.
function scheduleBlink() {
  const delay = 3000 + Math.random() * 5000;
  setTimeout(() => {
    const expr = EXPRESSIONS[activeExpression];
    if (expr && expr.blinks) {
      douBlink();
	if ( (Math.random() * 10) <= 3) {
	setTimeout(() => {
		
		douBlink();
	}, 500);
    }
  }
    scheduleBlink();  // keep scheduling regardless, so it resumes if you switch back
  }, delay);
}

// Tiny random gaze shift to simulate fixational behavior.
function doSaccade() {
  // small random offset, biased toward center via the range
  const x = (Math.random() - 0.5) * 0.3;  // -0.3 to 0.3
  const y = (Math.random() - 0.5) * 0.2;  // -0.2 to 0.2
  saccAt(x, y);
}

function scheduleSaccade() {
  const delay = 1500 + Math.random() * 3000;  // 1.5 to 4.5 seconds
  setTimeout(() => {
    const expr = EXPRESSIONS[activeExpression];
    if (expr && expr.sacca) {
      doSaccade();
    }
    scheduleSaccade();
  }, delay);
}

// Right eye geometry, from your measurements
// (in un-flipped viewBox coordinates: y goes DOWN, eye spans y=110 to y=440)
const EYE_TOP = 110;     // y of eye's top edge
const EYE_BOTTOM = 440;  // y of eye's bottom edge

// Track current lid positions per eye so we can change one without affecting the other
let lidStateR = { topInner: 0, topOuter: 0, bottomInner: 0, bottomOuter: 0 };
let lidStateL = { topInner: 0, topOuter: 0, bottomInner: 0, bottomOuter: 0 };

let lid2StateR = { topInner: 0, topOuter: 0, bottomInner: 0, bottomOuter: 0 };
let lid2StateL = { topInner: 0, topOuter: 0, bottomInner: 0, bottomOuter: 0 };

let pupStateR = { topInner: 0, topOuter: 0, bottomInner: 0, bottomOuter: 0 };
let pupStateL = { topInner: 0, topOuter: 0, bottomInner: 0, bottomOuter: 0 };


//New Eyelids

const EYE_LEFT_R = 590;
const EYE_RIGHT_R = 960;

// Left eye horizontal bounds
const EYE_LEFT_L = 40;
const EYE_RIGHT_L = 410;

let pupilScale = 1.0;

function setPupilScale(scale) {
  pupilScale = scale;
  document.getElementById("pplr_scale").style.transform = `scale(${scale})`;
  document.getElementById("ppll_scale").style.transform = `scale(${scale})`;
}

function setPupsR(topInner, topOuter, bottomInner, bottomOuter) {
  topInner = Math.max(0, Math.min(1, topInner));
  topOuter = Math.max(0, Math.min(1, topOuter));
  bottomInner = Math.max(0, Math.min(1, bottomInner));
  bottomOuter = Math.max(0, Math.min(1, bottomOuter));
  
  pupStateR.topInner = topInner;
  pupStateR.topOuter = topOuter;
  pupStateR.bottomInner = bottomInner;
  pupStateR.bottomOuter = bottomOuter;
  
  // For right eye: inner corner (closer to nose) is on the LEFT
  // Top lid corners: Y in [0%, 100%] from eye top
  const topInnerPct = topInner * 100;
  const topOuterPct = topOuter * 100;
  // Bottom lid corners: Y from 100% (open) toward 0% (closed)
  const botInnerPct = 100 - bottomInner * 100;
  const botOuterPct = 100 - bottomOuter * 100;
  
  const clipPath = `polygon(0% ${topInnerPct}%, 100% ${topOuterPct}%, 100% ${botOuterPct}%, 0% ${botInnerPct}%)`;
  
  document.getElementById("pplr").style.clipPath = clipPath;
}

function setPupsL(topInner, topOuter, bottomInner, bottomOuter) {
  topInner = Math.max(0, Math.min(1, topInner));
  topOuter = Math.max(0, Math.min(1, topOuter));
  bottomInner = Math.max(0, Math.min(1, bottomInner));
  bottomOuter = Math.max(0, Math.min(1, bottomOuter));
  
  pupStateL.topInner = topInner;
  pupStateL.topOuter = topOuter;
  pupStateL.bottomInner = bottomInner;
  pupStateL.bottomOuter = bottomOuter;
  
  // For right eye: inner corner (closer to nose) is on the LEFT
  // Top lid corners: Y in [0%, 100%] from eye top
  const topInnerPct = topInner * 100;
  const topOuterPct = topOuter * 100;
  // Bottom lid corners: Y from 100% (open) toward 0% (closed)
  const botInnerPct = 100 - bottomInner * 100;
  const botOuterPct = 100 - bottomOuter * 100;
  
  const clipPath = `polygon(0% ${topOuterPct}%, 100% ${topInnerPct}%, 100% ${botInnerPct}%, 0% ${botOuterPct}%)`;
  
  document.getElementById("ppll").style.clipPath = clipPath;
}

function setPups(topInner, topOuter, bottomInner, bottomOuter) {
  setPupsR(topInner, topOuter, bottomInner, bottomOuter);
  setPupsL(topInner, topOuter, bottomInner, bottomOuter);
}

///////////////////////////////////EYELIDS///////////////////////////////////

function setLidsR(topInner, topOuter, bottomInner, bottomOuter) {
  topInner = Math.max(0, Math.min(1, topInner));
  topOuter = Math.max(0, Math.min(1, topOuter));
  bottomInner = Math.max(0, Math.min(1, bottomInner));
  bottomOuter = Math.max(0, Math.min(1, bottomOuter));
  
  lidStateR.topInner = topInner;
  lidStateR.topOuter = topOuter;
  lidStateR.bottomInner = bottomInner;
  lidStateR.bottomOuter = bottomOuter;
  
  // For right eye: inner corner (closer to nose) is on the LEFT
  // Top lid corners: Y in [0%, 100%] from eye top
  const topInnerPct = topInner * 100;
  const topOuterPct = topOuter * 100;
  // Bottom lid corners: Y from 100% (open) toward 0% (closed)
  const botInnerPct = 100 - bottomInner * 100;
  const botOuterPct = 100 - bottomOuter * 100;
  
  const clipPath = `polygon(0% ${topInnerPct}%, 100% ${topOuterPct}%, 100% ${botOuterPct}%, 0% ${botInnerPct}%)`;
  
  document.getElementById("eyer").style.clipPath = clipPath;
}

function setLidsL(topInner, topOuter, bottomInner, bottomOuter) {
  topInner = Math.max(0, Math.min(1, topInner));
  topOuter = Math.max(0, Math.min(1, topOuter));
  bottomInner = Math.max(0, Math.min(1, bottomInner));
  bottomOuter = Math.max(0, Math.min(1, bottomOuter));
  
  lidStateL.topInner = topInner;
  lidStateL.topOuter = topOuter;
  lidStateL.bottomInner = bottomInner;
  lidStateL.bottomOuter = bottomOuter;
  
  // For right eye: inner corner (closer to nose) is on the LEFT
  // Top lid corners: Y in [0%, 100%] from eye top
  const topInnerPct = topInner * 100;
  const topOuterPct = topOuter * 100;
  // Bottom lid corners: Y from 100% (open) toward 0% (closed)
  const botInnerPct = 100 - bottomInner * 100;
  const botOuterPct = 100 - bottomOuter * 100;
  
  const clipPath = `polygon(0% ${topOuterPct}%, 100% ${topInnerPct}%, 100% ${botInnerPct}%, 0% ${botOuterPct}%)`;
  
  document.getElementById("eyel").style.clipPath = clipPath;
}

function setLids(topInner, topOuter, bottomInner, bottomOuter) {
  setLidsR(topInner, topOuter, bottomInner, bottomOuter);
  setLidsL(topInner, topOuter, bottomInner, bottomOuter);
}

///////////////////////////////////EYESHADOW///////////////////////////////////

function setEshR(topInner, topOuter, bottomInner, bottomOuter) {
  topInner = Math.max(0, Math.min(1, topInner));
  topOuter = Math.max(0, Math.min(1, topOuter));
  bottomInner = Math.max(0, Math.min(1, bottomInner));
  bottomOuter = Math.max(0, Math.min(1, bottomOuter));
  
  lid2StateR.topInner = topInner;
  lid2StateR.topOuter = topOuter;
  lid2StateR.bottomInner = bottomInner;
  lid2StateR.bottomOuter = bottomOuter;
  
  // For right eye: inner corner (closer to nose) is on the LEFT
  // Top lid corners: Y in [0%, 100%] from eye top
  const topInnerPct = topInner * 100;
  const topOuterPct = topOuter * 100;
  // Bottom lid corners: Y from 100% (open) toward 0% (closed)
  const botInnerPct = 100 - bottomInner * 100;
  const botOuterPct = 100 - bottomOuter * 100;
  
  const clipPath = `polygon(0% ${topInnerPct}%, 100% ${topOuterPct}%, 100% ${botOuterPct}%, 0% ${botInnerPct}%)`;
  
  document.getElementById("eshr").style.clipPath = clipPath;
}

function setEshL(topInner, topOuter, bottomInner, bottomOuter) {
  topInner = Math.max(0, Math.min(1, topInner));
  topOuter = Math.max(0, Math.min(1, topOuter));
  bottomInner = Math.max(0, Math.min(1, bottomInner));
  bottomOuter = Math.max(0, Math.min(1, bottomOuter));
  
  lid2StateL.topInner = topInner;
  lid2StateL.topOuter = topOuter;
  lid2StateL.bottomInner = bottomInner;
  lid2StateL.bottomOuter = bottomOuter;
  
  // For right eye: inner corner (closer to nose) is on the LEFT
  // Top lid corners: Y in [0%, 100%] from eye top
  const topInnerPct = topInner * 100;
  const topOuterPct = topOuter * 100;
  // Bottom lid corners: Y from 100% (open) toward 0% (closed)
  const botInnerPct = 100 - bottomInner * 100;
  const botOuterPct = 100 - bottomOuter * 100;
  
  const clipPath = `polygon(0% ${topOuterPct}%, 100% ${topInnerPct}%, 100% ${botInnerPct}%, 0% ${botOuterPct}%)`;
  
  document.getElementById("eshl").style.clipPath = clipPath;
}

function setEsh(topInner, topOuter, bottomInner, bottomOuter) {
  setEshR(topInner, topOuter, bottomInner, bottomOuter);
  setEshL(topInner, topOuter, bottomInner, bottomOuter);
}


//zzz

let zzzInterval = null;

// Tracks which step of the cycle we're in (0, 1, 2, 3)
let zzzPhase = 0;

function zzzStep() {
  const z1 = document.getElementById("zzz1");
  const z2 = document.getElementById("zzz2");
  if (!z1 || !z2) return;
  
  switch (zzzPhase) {
    case 0: z1.style.opacity = 1; z2.style.opacity = 0; break;
    case 1: z1.style.opacity = 1; z2.style.opacity = 1; break;
    case 2: z1.style.opacity = 0; z2.style.opacity = 1; break;
    case 3: z1.style.opacity = 0; z2.style.opacity = 0; break;
  }
  
  zzzPhase = (zzzPhase + 1) % 4;
}

function startZzz() {
  if (zzzInterval) return;  // already running
  zzzPhase = 0;
  zzzStep();  // immediate first step
  zzzInterval = setInterval(zzzStep, 700);
}

function stopZzz() {
  if (zzzInterval) {
    clearInterval(zzzInterval);
    zzzInterval = null;
  }
  // Make sure both are off when stopped
  const z1 = document.getElementById("zzz1");
  const z2 = document.getElementById("zzz2");
  if (z1) z1.style.opacity = 0;
  if (z2) z2.style.opacity = 0;
}

//error

const SPINNER_TRAIL_LENGTH = 4;  // how many segments are visible at any time

let spinnerInterval = null;
let spinnerPhase = 0;

function spinnerStep() {
  for (let i = 1; i <= 8; i++) {
    const el = document.getElementById(`cir${i}`);
    if (!el) continue;
    
    // How many steps ago was this segment the active one?
    // (modulo to handle wraparound)
    const stepsAgo = (spinnerPhase - (i - 1) + 8) % 8;
    
    // Opacity decreases as stepsAgo increases, up to the trail length
    if (stepsAgo < SPINNER_TRAIL_LENGTH) {
      const opacity = 1 - (stepsAgo / SPINNER_TRAIL_LENGTH);
      el.style.opacity = opacity;
    } else {
      el.style.opacity = 0;
    }
  }
  
  spinnerPhase = (spinnerPhase + 1) % 8;
}

function startSpinner() {
  if (spinnerInterval) return;
  spinnerPhase = 0;
  spinnerStep();
  spinnerInterval = setInterval(spinnerStep, 120);
}

function stopSpinner() {
  if (spinnerInterval) {
    clearInterval(spinnerInterval);
    spinnerInterval = null;
  }
  for (let i = 1; i <= 8; i++) {
    const el = document.getElementById(`cir${i}`);
    if (el) el.style.opacity = 0;
  }
}


// Initial state
setExpression("neutral");

// Start the autonomic behaviors
scheduleBlink();
scheduleSaccade();







// ===== WebSocket connection to hub =====

let ws = null;
let wsReconnectDelay = 500;  // milliseconds, grows on failed attempts

function wsConnect() {
  // Build the WebSocket URL from the current page location
  const proto = location.protocol === "https:" ? "wss" : "ws";
  const url = `${proto}://${location.host}/ws`;
  
  console.log("connecting to", url);
  ws = new WebSocket(url);
  
  ws.addEventListener("open", () => {
    console.log("ws connected");
    wsReconnectDelay = 500;  // reset backoff on successful connect
    sendEvent({ type: "ready" });
  });
  
  ws.addEventListener("message", (event) => {
    try {
      const msg = JSON.parse(event.data);
      handleCommand(msg);
    } catch (e) {
      console.warn("bad message:", event.data, e);
    }
  });
  
  ws.addEventListener("close", () => {
    console.log("ws closed, reconnecting in", wsReconnectDelay, "ms");
    setTimeout(wsConnect, wsReconnectDelay);
    wsReconnectDelay = Math.min(wsReconnectDelay * 1.5, 5000);  // backoff
  });
  
  ws.addEventListener("error", (e) => {
    console.warn("ws error:", e);
    // close event will fire after this; reconnect happens there
  });
}

function sendEvent(obj) {
  if (ws && ws.readyState === WebSocket.OPEN) {
    ws.send(JSON.stringify(obj));
  }
}

function handleCommand(msg) {
  switch (msg.type) {
	case "say":   
	  Speech.say(msg);        
	  break;
	case "chime": 
	  Speech.chime(msg.name); 
	  break;
    case "setExpression":
      setExpression(msg.name);
      break;
    case "lookAt":
      lookAt(msg.x, msg.y);
      break;
    default:
      console.warn("unknown command type:", msg.type);
  }
}

// Start the connection
wsConnect();

document.addEventListener("DOMContentLoaded", () => {
  Speech.init("speech-overlay", {}, "/static/animalese.wav");   // adjust to your static route
});

