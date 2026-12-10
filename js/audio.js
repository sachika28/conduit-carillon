window.AudioEngine = (() => {
  let ctx = null;

  const NOTES = {
    C: 261.63,
    D: 293.66,
    E: 329.63,
    F: 349.23,
    G: 392.00,
    A: 440.00,
    B: 493.88
  };

  function ensureCtx() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === "suspended") ctx.resume();
    return ctx;
  }

  function playBell(note) {
    const c = ensureCtx();
    if (!c) return;
    const freq = NOTES[note] || 329.63;
    const now = c.currentTime;
    const partials = [
      { mult: 1.0, gain: 0.28, decay: 1.4 },
      { mult: 2.0, gain: 0.14, decay: 0.9 },
      { mult: 2.76, gain: 0.08, decay: 0.55 },
      { mult: 4.07, gain: 0.04, decay: 0.35 }
    ];
    for (const p of partials) {
      const osc = c.createOscillator();
      const g = c.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq * p.mult, now);
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(p.gain, now + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0008, now + p.decay);
      osc.connect(g);
      g.connect(c.destination);
      osc.start(now);
      osc.stop(now + p.decay + 0.02);
    }
  }

  function tone(freq, dur, type, vol, endFreq) {
    const c = ensureCtx();
    if (!c) return;
    const now = c.currentTime;
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = type || "sine";
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq) osc.frequency.exponentialRampToValueAtTime(endFreq, now + dur);
    g.gain.setValueAtTime(vol || 0.12, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + dur);
    osc.connect(g);
    g.connect(c.destination);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  return {
    unlock: ensureCtx,
    playBell,
    playToken: () => tone(660, 0.14, "triangle", 0.12, 990),
    playGateOpen: () => {
      tone(392, 0.22, "triangle", 0.14, 523.25);
      setTimeout(() => tone(523.25, 0.26, "sine", 0.12, 659.25), 70);
    },
    playGateFail: () => tone(165, 0.22, "sawtooth", 0.1, 110),
    playHurt: () => tone(190, 0.24, "sawtooth", 0.15, 75),
    playWind: () => tone(120, 0.45, "sine", 0.06, 95),
    playWin: () => {
      ["C", "E", "G"].forEach((n, i) => setTimeout(() => playBell(n), i * 110));
    }
  };
})();
