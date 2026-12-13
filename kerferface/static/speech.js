// speech.js - blabber playback + text overlay for Kerferface.
// Python decides the score; this file only plays what it's handed.

const Speech = (() => {
  let ctx = null;
  let master = null;
  let overlay = null;
  let clearTimer = null;
  const chimes = {};

  // Letter library: 26 recordings back to back, A..Z, LETTER_SECS each.
  let letters = null;
  const LETTER_SECS = 0.15;

  // Oscillator patches, plus one sampled patch. ref_hz is the pitch_hz
  // at which the sample plays at native speed.
  const TIMBRES = {
    default:   { type: "triangle", cutoff: 1200, detune: 0 },
    sulk:      { type: "triangle", cutoff: 700,  detune: -18 },
    sleepy:    { type: "sine",     cutoff: 500,  detune: 0 },
    playful:   { type: "square",   cutoff: 1800, detune: +6 },
    animalese: { sample: true, ref_hz: 440 },
  };

  function ensureContext() {
    if (ctx) return;
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain();
    master.gain.value = 0.8;
    master.connect(ctx.destination);
  }

  async function loadBuffer(url) {
    const resp = await fetch(url);
    return await ctx.decodeAudioData(await resp.arrayBuffer());
  }

  // lettersUrl is optional. Without it the sampled patch falls back to
  // the default oscillator, so the face never goes silent over a 404.
  async function init(overlayId, chimeManifest, lettersUrl) {
    ensureContext();
    ctx.resume();
    overlay = document.getElementById(overlayId);

    if (lettersUrl) {
      try {
        letters = await loadBuffer(lettersUrl);
        // Expect ~3.9 s (26 x 0.15). Anything else means LETTER_SECS is wrong.
        console.log(`letter library loaded: ${letters.duration.toFixed(2)} s`);
      } catch (e) {
        console.warn("letter library failed to load:", e);
      }
    }
    for (const [name, url] of Object.entries(chimeManifest || {})) {
      try { chimes[name] = await loadBuffer(url); }
      catch (e) { console.warn(`chime ${name} failed to load:`, e); }
    }
  }

  // --- Oscillator blip ---
  function blip(t, hz, dur, gain, patch) {
    const osc = ctx.createOscillator();
    const filt = ctx.createBiquadFilter();
    const env = ctx.createGain();

    osc.type = patch.type;
    osc.frequency.setValueAtTime(hz, t);
    osc.detune.setValueAtTime(patch.detune, t);
    filt.type = "lowpass";
    filt.frequency.setValueAtTime(patch.cutoff, t);

    env.gain.setValueAtTime(0.0001, t);
    env.gain.exponentialRampToValueAtTime(gain, t + 0.008);
    env.gain.exponentialRampToValueAtTime(0.0001, t + dur);

    osc.connect(filt).connect(env).connect(master);
    osc.start(t);
    osc.stop(t + dur + 0.01);
  }

  // --- Sampled blip: one slice of the letter library ---
  function sampleBlip(t, letter, hz, dur, gain, patch) {
    const idx = letter.charCodeAt(0) - 65;          // 'A' -> 0
    if (idx < 0 || idx > 25) return;

    const rate = hz / patch.ref_hz;
    const src = ctx.createBufferSource();
    const env = ctx.createGain();
    src.buffer = letters;
    src.playbackRate.setValueAtTime(rate, t);

    // Short fades so slice edges don't click.
    const fade = Math.min(0.004, dur / 4);
    env.gain.setValueAtTime(0, t);
    env.gain.linearRampToValueAtTime(gain, t + fade);
    env.gain.setValueAtTime(gain, t + dur - fade);
    env.gain.linearRampToValueAtTime(0, t + dur);

    src.connect(env).connect(master);
    // The third argument is seconds of buffer content, not wall time:
    // dur seconds at this rate consumes dur * rate of the library. Clamp
    // to one slot so a high rate can't bleed into the next letter.
    src.start(t, idx * LETTER_SECS, Math.min(dur * rate, LETTER_SECS));
  }

  function say(score) {
    if (!overlay) { console.warn("Speech.say before init"); return; }
    ensureContext();
    if (ctx.state === "suspended") ctx.resume();

    let patch = TIMBRES[score.timbre] || TIMBRES.default;
    if (patch.sample && !letters) patch = TIMBRES.default;

    const n = score.syllables.length;
    const t0 = ctx.currentTime + 0.05;

    if (clearTimer) clearTimeout(clearTimer);
    overlay.textContent = "";
    overlay.classList.add("visible");

    let t = t0;
    for (let i = 0; i < n; i++) {
      const chunk = score.syllables[i];
      const hz = score.pitch_hz[i];
      const dur = score.duration_sec[i];

      if (patch.sample) {
        // Convention: the first A-Z letter in the chunk is the one sounded.
        // A chunk with no letter is a silent beat that still reveals text.
        const m = chunk.match(/[a-z]/i);
        if (m) sampleBlip(t, m[0].toUpperCase(), hz, dur, score.gain, patch);
      } else {
        blip(t, hz, dur, score.gain, patch);
      }

      const delayMs = (t - ctx.currentTime) * 1000;
      setTimeout(() => { overlay.textContent += chunk; }, Math.max(0, delayMs));

      t += dur + score.gap_sec[i];
    }

    const totalMs = (t - ctx.currentTime) * 1000;
    clearTimer = setTimeout(() => {
      overlay.classList.remove("visible");
    }, totalMs + 2500);
  }

  function chime(name) {
    ensureContext();
    const buf = chimes[name];
    if (!buf) { console.warn(`no chime: ${name}`); return; }
    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.connect(master);
    src.start();
  }

  return { init, say, chime };
})();