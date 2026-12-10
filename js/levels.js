window.LEVELS = [
  {
    playerStart: { x: 45, y: 458 },
    platforms: [
      { x: 0, y: 490, w: 960, h: 50 },
      { x: 240, y: 418, w: 150, h: 18 },
      { x: 110, y: 345, w: 150, h: 18 },
      { x: 690, y: 0, w: 22, h: 410 }
    ],
    bells: [
      { x: 185, y: 308, note: "C", ringTime: 7 },
      { x: 585, y: 453, note: "E", ringTime: 7 }
    ],
    gates: [
      { x: 690, y: 410, w: 22, h: 80, chord: ["C", "E"] }
    ],
    tokens: [
      { x: 145, y: 335 },
      { x: 315, y: 408 },
      { x: 785, y: 480 }
    ],
    tokensRequired: 3,
    exit: { x: 880, y: 444 },
    surges: [
      { type: "cycle", path: [{ x: 440, y: 415 }, { x: 440, y: 488 }], onTime: 1.4, offTime: 1.6, phase: 0 }
    ],
    wind: { interval: 6.5, force: 65 },
    hintText: "Strike high C first with E, then reach E below while C still rings (7s)."
  },
  {
    playerStart: { x: 40, y: 458 },
    platforms: [
      { x: 0, y: 490, w: 360, h: 50 },
      { x: 440, y: 490, w: 520, h: 50 },
      { x: 80, y: 415, w: 140, h: 18 },
      { x: 210, y: 340, w: 140, h: 18 },
      { x: 510, y: 415, w: 150, h: 18 },
      { x: 740, y: 0, w: 22, h: 410 }
    ],
    bells: [
      { x: 120, y: 378, note: "C", ringTime: 7 },
      { x: 260, y: 303, note: "E", ringTime: 7 },
      { x: 585, y: 378, note: "G", ringTime: 7 }
    ],
    gates: [
      { x: 740, y: 410, w: 22, h: 80, chord: ["C", "E", "G"] }
    ],
    tokens: [
      { x: 175, y: 405 },
      { x: 310, y: 330 },
      { x: 540, y: 405 },
      { x: 815, y: 480 }
    ],
    tokensRequired: 3,
    exit: { x: 880, y: 444 },
    surges: [
      { type: "static", path: [{ x: 368, y: 494 }, { x: 432, y: 494 }] },
      { type: "cycle", path: [{ x: 480, y: 415 }, { x: 480, y: 488 }], onTime: 1.3, offTime: 1.5, phase: 0.4 }
    ],
    wind: { interval: 5.5, force: 95 },
    hintText: "Ring farthest bells C and E before crossing to G; grab open-ledge tokens."
  },
  {
    playerStart: { x: 40, y: 458 },
    platforms: [
      { x: 0, y: 490, w: 540, h: 50 },
      { x: 620, y: 490, w: 340, h: 50 },
      { x: 60, y: 345, w: 130, h: 18 },
      { x: 170, y: 418, w: 170, h: 18 },
      { x: 445, y: 415, w: 150, h: 18 },
      { x: 610, y: 345, w: 120, h: 18 },
      { x: 400, y: 0, w: 22, h: 410 },
      { x: 760, y: 0, w: 22, h: 410 }
    ],
    bells: [
      { x: 110, y: 308, note: "C", ringTime: 7 },
      { x: 290, y: 381, note: "G", ringTime: 7 },
      { x: 490, y: 378, note: "E", ringTime: 7 },
      { x: 670, y: 308, note: "A", ringTime: 7 }
    ],
    gates: [
      { x: 400, y: 410, w: 22, h: 80, chord: ["C", "G"] },
      { x: 760, y: 410, w: 22, h: 80, chord: ["E", "A"] }
    ],
    tokens: [
      { x: 150, y: 335 },
      { x: 240, y: 408 },
      { x: 550, y: 405 },
      { x: 825, y: 480 }
    ],
    tokensRequired: 3,
    exit: { x: 885, y: 444 },
    surges: [
      { type: "move", path: [{ x: 120, y: 472 }, { x: 360, y: 472 }], speed: 100, span: 24 }
    ],
    wind: { interval: 4.5, force: 115 },
    hintText: "Dodge the patrolling floor surge and brace for regular gusts."
  },
  {
    playerStart: { x: 40, y: 458 },
    platforms: [
      { x: 0, y: 490, w: 960, h: 50 },
      { x: 160, y: 418, w: 130, h: 18 },
      { x: 60, y: 345, w: 130, h: 18 },
      { x: 300, y: 345, w: 130, h: 18 },
      { x: 510, y: 415, w: 150, h: 18 },
      { x: 740, y: 0, w: 22, h: 410 }
    ],
    bells: [
      { x: 120, y: 308, note: "C", ringTime: 5.5 },
      { x: 365, y: 308, note: "E", ringTime: 5.5 },
      { x: 585, y: 378, note: "G", ringTime: 5.5 }
    ],
    gates: [
      { x: 740, y: 410, w: 22, h: 80, chord: ["C", "E", "G"] }
    ],
    tokens: [
      { x: 150, y: 335 },
      { x: 395, y: 335 },
      { x: 545, y: 405 },
      { x: 815, y: 480 }
    ],
    tokensRequired: 3,
    exit: { x: 885, y: 444 },
    surges: [
      { type: "move", path: [{ x: 220, y: 472 }, { x: 690, y: 472 }], speed: 130, span: 24 },
      { type: "cycle", path: [{ x: 470, y: 250 }, { x: 470, y: 355 }], onTime: 1.1, offTime: 1.3, phase: 0 }
    ],
    wind: { interval: 5.0, force: 115 },
    hintText: "Chain quick jumps from C -> E -> G before the 5.5s rings fade."
  },
  {
    playerStart: { x: 35, y: 458 },
    platforms: [
      { x: 0, y: 490, w: 480, h: 50 },
      { x: 540, y: 490, w: 420, h: 50 },
      { x: 80, y: 415, w: 140, h: 18 },
      { x: 240, y: 340, w: 140, h: 18 },
      { x: 500, y: 415, w: 230, h: 18 },
      { x: 450, y: 0, w: 22, h: 410 },
      { x: 790, y: 0, w: 22, h: 410 }
    ],
    bells: [
      { x: 120, y: 378, note: "C", ringTime: 5.5 },
      { x: 310, y: 303, note: "D", ringTime: 5.5 },
      { x: 405, y: 453, note: "G", ringTime: 5.5 },
      { x: 540, y: 378, note: "E", ringTime: 5.5 },
      { x: 615, y: 378, note: "G", ringTime: 5.5 },
      { x: 695, y: 378, note: "A", ringTime: 5.5 }
    ],
    gates: [
      { x: 450, y: 410, w: 22, h: 80, chord: ["C", "D", "G"] },
      { x: 790, y: 410, w: 22, h: 80, chord: ["E", "G", "A"] }
    ],
    tokens: [
      { x: 180, y: 405 },
      { x: 265, y: 330 },
      { x: 615, y: 405 },
      { x: 850, y: 480 }
    ],
    tokensRequired: 3,
    exit: { x: 900, y: 444 },
    surges: [
      { type: "cycle", path: [{ x: 120, y: 345 }, { x: 120, y: 410 }], onTime: 1.2, offTime: 1.6, phase: 0 },
      { type: "cycle", path: [{ x: 310, y: 270 }, { x: 310, y: 335 }], onTime: 1.2, offTime: 1.6, phase: 0.8 },
      { type: "cycle", path: [{ x: 540, y: 345 }, { x: 540, y: 410 }], onTime: 1.1, offTime: 1.5, phase: 0.3 },
      { type: "cycle", path: [{ x: 695, y: 345 }, { x: 695, y: 410 }], onTime: 1.1, offTime: 1.5, phase: 1.0 }
    ],
    wind: { interval: 4.8, force: 120 },
    hintText: "Surges guard the bells - wait for the off-cycle before striking."
  },
  {
    playerStart: { x: 35, y: 458 },
    platforms: [
      { x: 0, y: 490, w: 360, h: 50 },
      { x: 430, y: 490, w: 240, h: 50 },
      { x: 730, y: 490, w: 230, h: 50 },
      { x: 60, y: 415, w: 180, h: 18 },
      { x: 345, y: 415, w: 175, h: 18 },
      { x: 610, y: 415, w: 160, h: 18 },
      { x: 630, y: 340, w: 110, h: 18 },
      { x: 290, y: 0, w: 22, h: 410 },
      { x: 560, y: 0, w: 22, h: 410 },
      { x: 810, y: 0, w: 22, h: 410 }
    ],
    bells: [
      { x: 100, y: 378, note: "C", ringTime: 5.5 },
      { x: 200, y: 378, note: "E", ringTime: 5.5 },
      { x: 385, y: 378, note: "G", ringTime: 5.5 },
      { x: 475, y: 378, note: "A", ringTime: 5.5 },
      { x: 645, y: 378, note: "D", ringTime: 5.5 },
      { x: 735, y: 378, note: "F", ringTime: 5.5 },
      { x: 685, y: 303, note: "B", ringTime: 5.5 }
    ],
    gates: [
      { x: 290, y: 410, w: 22, h: 80, chord: ["C", "E"] },
      { x: 560, y: 410, w: 22, h: 80, chord: ["G", "A"] },
      { x: 810, y: 410, w: 22, h: 80, chord: ["D", "F", "B"] }
    ],
    tokens: [
      { x: 150, y: 405 },
      { x: 430, y: 405 },
      { x: 685, y: 330 },
      { x: 690, y: 405 },
      { x: 855, y: 480 }
    ],
    tokensRequired: 5,
    exit: { x: 900, y: 444 },
    surges: [
      { type: "move", path: [{ x: 100, y: 472 }, { x: 260, y: 472 }], speed: 115, span: 22 },
      { type: "cycle", path: [{ x: 435, y: 335 }, { x: 435, y: 412 }], onTime: 1.1, offTime: 1.4, phase: 0 },
      { type: "move", path: [{ x: 605, y: 472 }, { x: 780, y: 472 }], speed: 125, span: 22 }
    ],
    wind: { interval: 4.0, force: 155 },
    hintText: "Three gates, strong wind - collect all 5 tokens before gusts steal them."
  },
  {
    playerStart: { x: 40, y: 458 },
    platforms: [
      { x: 0, y: 490, w: 960, h: 50 },
      { x: 240, y: 420, w: 110, h: 18 },
      { x: 160, y: 345, w: 140, h: 18 },
      { x: 90, y: 270, w: 120, h: 18 },
      { x: 365, y: 415, w: 135, h: 18 },
      { x: 750, y: 0, w: 22, h: 410 }
    ],
    bells: [
      { x: 145, y: 233, note: "C", ringTime: 4.5 },
      { x: 230, y: 308, note: "E", ringTime: 4.5 },
      { x: 430, y: 378, note: "G", ringTime: 4.5 },
      { x: 650, y: 453, note: "B", ringTime: 4.5 }
    ],
    gates: [
      { x: 750, y: 410, w: 22, h: 80, chord: ["C", "E", "G", "B"] }
    ],
    tokens: [
      { x: 145, y: 260 },
      { x: 230, y: 335 },
      { x: 430, y: 405 },
      { x: 820, y: 480 }
    ],
    tokensRequired: 4,
    exit: { x: 890, y: 444 },
    surges: [
      { type: "move", path: [{ x: 270, y: 280 }, { x: 570, y: 472 }], speed: 125, span: 24 },
      { type: "move", path: [{ x: 570, y: 280 }, { x: 270, y: 472 }], speed: 125, span: 24, phase: 1.2 }
    ],
    wind: { interval: 4.5, force: 130 },
    hintText: "Start high at C and descend through E -> G -> B past crossing surges."
  },
  {
    playerStart: { x: 30, y: 458 },
    platforms: [
      { x: 0, y: 490, w: 170, h: 50 },
      { x: 400, y: 490, w: 150, h: 50 },
      { x: 750, y: 490, w: 210, h: 50 },
      { x: 135, y: 418, w: 85, h: 18 },
      { x: 245, y: 348, w: 85, h: 18 },
      { x: 340, y: 418, w: 85, h: 18 },
      { x: 510, y: 418, w: 85, h: 18 },
      { x: 615, y: 348, w: 85, h: 18 },
      { x: 705, y: 418, w: 80, h: 18 },
      { x: 440, y: 0, w: 22, h: 410 },
      { x: 790, y: 0, w: 22, h: 410 }
    ],
    bells: [
      { x: 177, y: 381, note: "C", ringTime: 4.5 },
      { x: 287, y: 311, note: "E", ringTime: 4.5 },
      { x: 382, y: 381, note: "G", ringTime: 4.5 },
      { x: 552, y: 381, note: "D", ringTime: 4.5 },
      { x: 657, y: 311, note: "F", ringTime: 4.5 },
      { x: 745, y: 381, note: "A", ringTime: 4.5 }
    ],
    gates: [
      { x: 440, y: 410, w: 22, h: 80, chord: ["C", "E", "G"] },
      { x: 790, y: 410, w: 22, h: 80, chord: ["D", "F", "A"] }
    ],
    tokens: [
      { x: 177, y: 408 },
      { x: 287, y: 338 },
      { x: 552, y: 408 },
      { x: 657, y: 338 },
      { x: 840, y: 480 }
    ],
    tokensRequired: 4,
    exit: { x: 895, y: 444 },
    surges: [
      { type: "cycle", path: [{ x: 287, y: 270 }, { x: 287, y: 342 }], onTime: 1.0, offTime: 1.2, phase: 0 },
      { type: "move", path: [{ x: 470, y: 472 }, { x: 540, y: 472 }], speed: 90, span: 20 },
      { type: "cycle", path: [{ x: 657, y: 270 }, { x: 657, y: 342 }], onTime: 1.0, offTime: 1.2, phase: 0.6 }
    ],
    wind: { interval: 4.0, force: 140 },
    timeLimit: 60,
    hintText: "Narrow ledges, 4s gusts, 60s clock - keep moving between rings."
  },
  {
    playerStart: { x: 40, y: 458 },
    platforms: [
      { x: 0, y: 490, w: 960, h: 50 },
      { x: 250, y: 415, w: 210, h: 18 },
      { x: 90, y: 345, w: 170, h: 18 },
      { x: 650, y: 0, w: 22, h: 410 },
      { x: 730, y: 0, w: 22, h: 410 },
      { x: 810, y: 0, w: 22, h: 410 }
    ],
    bells: [
      { x: 495, y: 453, note: "C", ringTime: 3.5 },
      { x: 595, y: 453, note: "E", ringTime: 3.5 },
      { x: 125, y: 308, note: "G", ringTime: 3.5 },
      { x: 220, y: 308, note: "B", ringTime: 3.5 },
      { x: 290, y: 378, note: "D", ringTime: 3.5 },
      { x: 410, y: 378, note: "A", ringTime: 3.5 }
    ],
    gates: [
      { x: 650, y: 410, w: 22, h: 80, chord: ["C", "E"] },
      { x: 730, y: 410, w: 22, h: 80, chord: ["G", "B"] },
      { x: 810, y: 410, w: 22, h: 80, chord: ["D", "A"] }
    ],
    tokens: [
      { x: 170, y: 335 },
      { x: 350, y: 405 },
      { x: 545, y: 480 },
      { x: 855, y: 480 }
    ],
    tokensRequired: 4,
    exit: { x: 895, y: 444 },
    surges: [
      { type: "move", path: [{ x: 80, y: 472 }, { x: 420, y: 472 }], speed: 130, span: 22 },
      { type: "cycle", path: [{ x: 350, y: 345 }, { x: 350, y: 412 }], onTime: 1.0, offTime: 1.2, phase: 0 }
    ],
    wind: { interval: 4.0, force: 145 },
    orderedGates: true,
    hintText: "Open gates in order (#1 -> #2 -> #3); wrong order closes all gates!"
  },
  {
    playerStart: { x: 30, y: 458 },
    platforms: [
      { x: 0, y: 490, w: 350, h: 50 },
      { x: 420, y: 490, w: 240, h: 50 },
      { x: 720, y: 490, w: 240, h: 50 },
      { x: 60, y: 415, w: 200, h: 18 },
      { x: 115, y: 340, w: 110, h: 18 },
      { x: 355, y: 415, w: 200, h: 18 },
      { x: 410, y: 340, w: 110, h: 18 },
      { x: 645, y: 415, w: 175, h: 18 },
      { x: 690, y: 340, w: 110, h: 18 },
      { x: 300, y: 0, w: 22, h: 410 },
      { x: 590, y: 0, w: 22, h: 410 },
      { x: 840, y: 0, w: 22, h: 410 }
    ],
    bells: [
      { x: 90, y: 378, note: "C", ringTime: 3.5 },
      { x: 165, y: 378, note: "E", ringTime: 3.5 },
      { x: 235, y: 378, note: "G", ringTime: 3.5 },
      { x: 170, y: 303, note: "A", ringTime: 3.5 },
      { x: 385, y: 378, note: "D", ringTime: 3.5 },
      { x: 460, y: 378, note: "F", ringTime: 3.5 },
      { x: 530, y: 378, note: "A", ringTime: 3.5 },
      { x: 465, y: 303, note: "C", ringTime: 3.5 },
      { x: 675, y: 378, note: "E", ringTime: 3.5 },
      { x: 735, y: 378, note: "G", ringTime: 3.5 },
      { x: 795, y: 378, note: "B", ringTime: 3.5 },
      { x: 745, y: 303, note: "D", ringTime: 3.5 }
    ],
    gates: [
      { x: 300, y: 410, w: 22, h: 80, chord: ["C", "E", "G", "A"] },
      { x: 590, y: 410, w: 22, h: 80, chord: ["D", "F", "A", "C"] },
      { x: 840, y: 410, w: 22, h: 80, chord: ["E", "G", "B", "D"] }
    ],
    tokens: [
      { x: 125, y: 405 },
      { x: 170, y: 330 },
      { x: 420, y: 405 },
      { x: 465, y: 330 },
      { x: 765, y: 405 },
      { x: 870, y: 480 }
    ],
    tokensRequired: 5,
    exit: { x: 905, y: 444 },
    surges: [
      { type: "move", path: [{ x: 80, y: 472 }, { x: 270, y: 472 }], speed: 135, span: 22 },
      { type: "cycle", path: [{ x: 360, y: 494 }, { x: 410, y: 494 }], onTime: 0.9, offTime: 1.0, phase: 0 },
      { type: "move", path: [{ x: 465, y: 315 }, { x: 465, y: 472 }], speed: 105, span: 22 },
      { type: "cycle", path: [{ x: 665, y: 494 }, { x: 715, y: 494 }], onTime: 0.9, offTime: 1.0, phase: 0.4 },
      { type: "move", path: [{ x: 650, y: 472 }, { x: 815, y: 472 }], speed: 145, span: 22 }
    ],
    wind: { interval: 3.0, force: 170 },
    timeLimit: 75,
    hintText: "Finale: 3 gates, 4-note chords, 3.5s rings, 75s clock, gale gusts!"
  }
];
