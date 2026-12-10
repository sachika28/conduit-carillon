(() => {
  const W = 960;
  const H = 540;
  const PAL = {
    bg: "#1E1A16",
    plat: "#4A3B2C",
    platEdge: "#7A6247",
    player: "#D8CFC0",
    bell: "#C9A227",
    gate: "#4FA3A0",
    token: "#E8D9B5",
    arc: "#E2583E",
    arcCore: "#FFE3C2",
    wind: "#9C8F7A",
    hud: "#D8CFC0"
  };

  const canvas = document.getElementById("game");
  const ctx = canvas.getContext("2d");

  const GRAVITY = 1150;
  const MOVE_SPEED = 240;
  const JUMP_VEL = -480;

  const keys = {};
  const state = {
    screen: "PLAYING",
    time: 0,
    platforms: [
      { x: 0, y: 500, w: 960, h: 40 },
      { x: 180, y: 420, w: 160, h: 18 },
      { x: 420, y: 340, w: 160, h: 18 }
    ],
    bells: [
      { x: 240, y: 382, note: "C", ringTimer: 0 },
      { x: 480, y: 302, note: "E", ringTimer: 0 }
    ],
    gates: [
      { x: 640, y: 420, w: 22, h: 80, chord: ["C", "E"], open: false, flashTimer: 0 }
    ],
    chordNotes: [],
    chordTimer: 0,
    player: { x: 80, y: 468, w: 24, h: 32, vx: 0, vy: 0, onGround: false, facing: 1 }
  };

  function resize() {
    const scale = Math.min(window.innerWidth / W, window.innerHeight / H);
    canvas.style.width = `${Math.floor(W * scale)}px`;
    canvas.style.height = `${Math.floor(H * scale)}px`;
  }
  window.addEventListener("resize", resize);
  resize();

  window.addEventListener("keydown", (e) => {
    keys[e.code] = true;
    onKeyDown(e);
  });
  window.addEventListener("keyup", (e) => {
    keys[e.code] = false;
  });
  canvas.addEventListener("mousedown", (e) => {
    const rect = canvas.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * W;
    const y = ((e.clientY - rect.top) / rect.height) * H;
    onClick(x, y);
  });

  function strikeBell(bell) {
    bell.ringTimer = 0.7;
    if (window.AudioEngine) {
      AudioEngine.unlock();
      AudioEngine.playBell(bell.note);
    }
    onBellStruck(bell);
  }

  function chordFits(seq, chord) {
    const counts = {};
    for (const n of chord) counts[n] = (counts[n] || 0) + 1;
    for (const n of seq) {
      if (!counts[n]) return false;
      counts[n] -= 1;
    }
    return true;
  }

  function onBellStruck(bell) {
    const closed = state.gates.filter((g) => !g.open);
    if (!closed.length) return;
    const nextSeq = state.chordNotes.concat(bell.note);
    const matching = closed.filter((g) => chordFits(nextSeq, g.chord));
    if (matching.length > 0) {
      if (state.chordNotes.length === 0) state.chordTimer = 2.0;
      state.chordNotes = nextSeq;
      let opened = false;
      for (const g of matching) {
        if (nextSeq.length === g.chord.length) {
          g.open = true;
          opened = true;
        }
      }
      if (opened) {
        state.chordNotes = [];
        state.chordTimer = 0;
        if (window.AudioEngine) AudioEngine.playGateOpen();
      }
    } else {
      state.chordNotes = [];
      state.chordTimer = 0;
      for (const g of closed) g.flashTimer = 0.45;
      if (window.AudioEngine) AudioEngine.playGateFail();
    }
  }

  function onKeyDown(e) {
    if (window.AudioEngine) AudioEngine.unlock();
    if (e.code === "KeyE" && state.screen === "PLAYING") {
      const px = state.player.x + state.player.w / 2;
      const py = state.player.y + state.player.h / 2;
      let best = null;
      let bestDist = 56;
      for (const b of state.bells) {
        const d = Math.hypot(b.x - px, b.y - py);
        if (d < bestDist) {
          bestDist = d;
          best = b;
        }
      }
      if (best) strikeBell(best);
    }
  }

  function onClick(x, y) {
    if (window.AudioEngine) AudioEngine.unlock();
    if (state.screen === "PLAYING") {
      for (const b of state.bells) {
        if (Math.hypot(b.x - x, b.y - y) <= 26) {
          strikeBell(b);
          break;
        }
      }
    }
  }

  function overlaps(a, b) {
    return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
  }

  function updatePlayer(dt, solidList) {
    const p = state.player;
    const left = keys.KeyA || keys.ArrowLeft;
    const right = keys.KeyD || keys.ArrowRight;
    let move = 0;
    if (left) move -= 1;
    if (right) move += 1;
    if (move !== 0) p.facing = move;

    p.vx = move * MOVE_SPEED;
    if ((keys.KeyW || keys.Space || keys.ArrowUp) && p.onGround) {
      p.vy = JUMP_VEL;
      p.onGround = false;
    }

    p.vy = Math.min(p.vy + GRAVITY * dt, 900);

    p.x += p.vx * dt;
    if (p.x < 0) p.x = 0;
    if (p.x + p.w > W) p.x = W - p.w;
    for (const s of solidList) {
      if (overlaps(p, s)) {
        if (p.vx > 0) p.x = s.x - p.w;
        else if (p.vx < 0) p.x = s.x + s.w;
      }
    }

    p.y += p.vy * dt;
    p.onGround = false;
    for (const s of solidList) {
      if (overlaps(p, s)) {
        if (p.vy > 0) {
          p.y = s.y - p.h;
          p.vy = 0;
          p.onGround = true;
        } else if (p.vy < 0) {
          p.y = s.y + s.h;
          p.vy = 0;
        }
      }
    }
    if (p.y > H + 60) {
      p.y = H + 60;
      p.vy = 0;
    }
  }

  function update(dt) {
    state.time += dt;
    for (const b of state.bells) {
      if (b.ringTimer > 0) b.ringTimer = Math.max(0, b.ringTimer - dt);
    }
    for (const g of state.gates) {
      if (g.flashTimer > 0) g.flashTimer = Math.max(0, g.flashTimer - dt);
    }
    if (state.chordTimer > 0) {
      state.chordTimer -= dt;
      if (state.chordTimer <= 0) {
        state.chordTimer = 0;
        state.chordNotes = [];
      }
    }
    const solids = state.platforms.concat(state.gates.filter((g) => !g.open));
    updatePlayer(dt, solids);
  }

  function drawPlatforms() {
    for (const p of state.platforms) {
      ctx.fillStyle = PAL.plat;
      ctx.fillRect(p.x, p.y, p.w, p.h);
      ctx.strokeStyle = PAL.platEdge;
      ctx.lineWidth = 2;
      ctx.strokeRect(p.x + 1, p.y + 1, p.w - 2, p.h - 2);
    }
  }

  function drawPlayer() {
    const p = state.player;
    ctx.fillStyle = PAL.player;
    ctx.fillRect(p.x + 3, p.y + 8, p.w - 6, p.h - 12);
    ctx.fillRect(p.x + 5, p.y, p.w - 10, 10);
    ctx.fillRect(p.x + 5, p.y + p.h - 4, 5, 4);
    ctx.fillRect(p.x + p.w - 10, p.y + p.h - 4, 5, 4);
    ctx.fillStyle = PAL.bg;
    const eyeX = p.facing > 0 ? p.x + 13 : p.x + 7;
    ctx.fillRect(eyeX, p.y + 3, 4, 3);
  }

  function drawBells() {
    const px = state.player.x + state.player.w / 2;
    const py = state.player.y + state.player.h / 2;
    for (const b of state.bells) {
      ctx.save();
      ctx.translate(b.x, b.y);
      if (b.ringTimer > 0) {
        ctx.shadowColor = PAL.bell;
        ctx.shadowBlur = 14 * (b.ringTimer / 0.7);
        ctx.rotate(Math.sin(b.ringTimer * 38) * 0.14 * b.ringTimer);
      }
      ctx.fillStyle = PAL.bell;
      ctx.beginPath();
      ctx.arc(0, -4, 11, Math.PI, 0);
      ctx.lineTo(14, 10);
      ctx.lineTo(-14, 10);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.arc(0, 12, 3.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;

      ctx.fillStyle = PAL.bg;
      ctx.font = "bold 12px monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(b.note, 0, 2);

      if (Math.hypot(b.x - px, b.y - py) < 56) {
        ctx.fillStyle = PAL.hud;
        ctx.font = "10px monospace";
        ctx.fillText("[E]", 0, -21);
      }
      ctx.restore();
    }
  }

  function drawGates() {
    for (const g of state.gates) {
      const col = g.flashTimer > 0 ? PAL.arc : PAL.gate;
      if (g.open) {
        ctx.strokeStyle = PAL.gate;
        ctx.lineWidth = 1.5;
        ctx.strokeRect(g.x + 2, g.y + 2, g.w - 4, 8);
        ctx.strokeRect(g.x + 2, g.y + g.h - 10, g.w - 4, 8);
        continue;
      }
      ctx.fillStyle = col;
      ctx.fillRect(g.x + 4, g.y, g.w - 8, g.h);
      ctx.fillStyle = PAL.bell;
      ctx.fillRect(g.x, g.y, g.w, 6);
      ctx.fillRect(g.x, g.y + g.h - 6, g.w, 6);
      ctx.fillStyle = PAL.hud;
      ctx.font = "bold 12px monospace";
      ctx.textAlign = "center";
      ctx.fillText(g.chord.join("+"), g.x + g.w / 2, g.y - 8);
    }
  }

  function render() {
    ctx.fillStyle = PAL.bg;
    ctx.fillRect(0, 0, W, H);
    drawPlatforms();
    drawGates();
    drawBells();
    drawPlayer();
  }

  let last = performance.now();
  function loop(now) {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    update(dt);
    render();
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
})();
