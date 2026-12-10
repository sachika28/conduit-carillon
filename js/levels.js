window.LEVELS = [
  {
    playerStart: { x: 60, y: 458 },
    platforms: [
      { x: 0, y: 490, w: 960, h: 50 },
      { x: 220, y: 415, w: 150, h: 18 },
      { x: 430, y: 345, w: 150, h: 18 },
      { x: 690, y: 0, w: 22, h: 410 }
    ],
    bells: [
      { x: 295, y: 378, note: "C" },
      { x: 505, y: 308, note: "E" }
    ],
    gates: [
      { x: 690, y: 410, w: 22, h: 80, chord: ["C", "E"] }
    ],
    tokens: [
      { x: 260, y: 405 },
      { x: 540, y: 335 },
      { x: 780, y: 480 }
    ],
    tokensRequired: 3,
    exit: { x: 880, y: 444 },
    surges: [],
    wind: null,
    hintText: "Move A/D, Jump W/Space. Strike C + E within 2s (E or click)."
  },
  {
    playerStart: { x: 50, y: 458 },
    platforms: [
      { x: 0, y: 490, w: 330, h: 50 },
      { x: 420, y: 490, w: 540, h: 50 },
      { x: 110, y: 415, w: 150, h: 18 },
      { x: 450, y: 415, w: 240, h: 18 },
      { x: 520, y: 335, w: 150, h: 18 },
      { x: 740, y: 0, w: 22, h: 410 }
    ],
    bells: [
      { x: 185, y: 378, note: "D" },
      { x: 490, y: 378, note: "C" },
      { x: 645, y: 378, note: "E" },
      { x: 595, y: 298, note: "G" }
    ],
    gates: [
      { x: 740, y: 410, w: 22, h: 80, chord: ["C", "E", "G"] }
    ],
    tokens: [
      { x: 155, y: 405 },
      { x: 565, y: 405 },
      { x: 640, y: 325 },
      { x: 810, y: 480 }
    ],
    tokensRequired: 4,
    exit: { x: 880, y: 444 },
    surges: [
      { type: "static", path: [{ x: 340, y: 494 }, { x: 410, y: 494 }] }
    ],
    wind: null,
    hintText: "Jump the voltage arc. Avoid wrong notes (D resets the chord)."
  },
  {
    playerStart: { x: 45, y: 458 },
    platforms: [
      { x: 0, y: 490, w: 540, h: 50 },
      { x: 620, y: 490, w: 340, h: 50 },
      { x: 110, y: 415, w: 180, h: 18 },
      { x: 450, y: 405, w: 220, h: 18 },
      { x: 380, y: 0, w: 22, h: 410 },
      { x: 740, y: 0, w: 22, h: 410 }
    ],
    bells: [
      { x: 155, y: 378, note: "C" },
      { x: 245, y: 378, note: "G" },
      { x: 505, y: 368, note: "E" },
      { x: 615, y: 368, note: "A" }
    ],
    gates: [
      { x: 380, y: 410, w: 22, h: 80, chord: ["C", "G"] },
      { x: 740, y: 410, w: 22, h: 80, chord: ["E", "A"] }
    ],
    tokens: [
      { x: 200, y: 405 },
      { x: 330, y: 480 },
      { x: 560, y: 395 },
      { x: 820, y: 480 }
    ],
    tokensRequired: 3,
    exit: { x: 885, y: 444 },
    surges: [],
    wind: { interval: 5.5, force: 90 },
    hintText: "Watch the wind warning! Gusts push you and uncollected tokens."
  },
  {
    playerStart: { x: 45, y: 458 },
    platforms: [
      { x: 0, y: 490, w: 260, h: 50 },
      { x: 340, y: 490, w: 260, h: 50 },
      { x: 680, y: 490, w: 280, h: 50 },
      { x: 100, y: 410, w: 140, h: 18 },
      { x: 250, y: 335, w: 130, h: 18 },
      { x: 410, y: 410, w: 140, h: 18 },
      { x: 560, y: 335, w: 120, h: 18 },
      { x: 750, y: 0, w: 22, h: 410 }
    ],
    bells: [
      { x: 200, y: 373, note: "C" },
      { x: 310, y: 298, note: "E" },
      { x: 445, y: 373, note: "G" }
    ],
    gates: [
      { x: 750, y: 410, w: 22, h: 80, chord: ["C", "E", "G"] }
    ],
    tokens: [
      { x: 145, y: 400 },
      { x: 350, y: 325 },
      { x: 510, y: 400 },
      { x: 620, y: 325 },
      { x: 815, y: 480 }
    ],
    tokensRequired: 4,
    exit: { x: 885, y: 444 },
    surges: [
      { type: "cycle", path: [{ x: 375, y: 412 }, { x: 375, y: 488 }], onTime: 1.4, offTime: 1.6, phase: 0 },
      { type: "cycle", path: [{ x: 605, y: 494 }, { x: 675, y: 494 }], onTime: 1.5, offTime: 1.5, phase: 0.7 }
    ],
    wind: { interval: 5.0, force: 110 },
    hintText: "Grab tokens on open ledges before wind sweeps them away!"
  }
];
