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
  }
];
