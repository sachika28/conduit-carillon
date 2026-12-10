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

  const STORAGE_KEY = "g1250_conduit_carillon_progress";
  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const d = JSON.parse(raw);
        return { unlocked: d.unlocked || 0, cleared: Array.isArray(d.cleared) ? d.cleared : [] };
      }
    } catch (e) {}
    return { unlocked: 0, cleared: [] };
  }
  function saveProgress(prog) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(prog));
    } catch (e) {}
  }
  const progress = loadProgress();

  const keys = {};
  const uiButtons = [];
  const state = {
    screen: "TITLE",
    time: 0,
    levelIndex: 0,
    lives: 2,
    loseReason: "",
    timeLimit: 0,
    timer: 0,
    hintText: "",
    hintTimer: 0,
    playerStart: { x: 80, y: 468 },
    platforms: [
      { x: 0, y: 500, w: 960, h: 40 },
      { x: 180, y: 420, w: 160, h: 18 },
      { x: 420, y: 340, w: 160, h: 18 }
    ],
    bells: [
      { x: 240, y: 382, note: "C", ringTime: 7, ringTimer: 0 },
      { x: 480, y: 302, note: "E", ringTime: 7, ringTimer: 0 }
    ],
    gates: [
      { x: 640, y: 420, w: 22, h: 80, chord: ["C", "E"], open: false, flashTimer: 0 }
    ],
    tokens: [
      { x: 260, y: 404, vx: 0, vy: 0, collected: false, lost: false },
      { x: 500, y: 324, vx: 0, vy: 0, collected: false, lost: false }
    ],
    tokensRequired: 2,
    tokensCollected: 0,
    exit: { x: 860, y: 454, w: 34, h: 46 },
    wind: null,
    windTimer: 0,
    windActive: 0,
    windDir: 1,
    surges: [],
    particles: [],
    orderedGates: false,
    player: { x: 80, y: 468, w: 24, h: 32, vx: 0, vy: 0, onGround: false, facing: 1, invuln: 0 }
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

  function spawnParticles(x, y, color, count, speed) {
    for (let i = 0; i < count; i++) {
      const a = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const sp = (speed || 70) * (0.5 + Math.random() * 0.7);
      state.particles.push({
        x,
        y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp,
        life: 0.45 + Math.random() * 0.25,
        maxLife: 0.7,
        color,
        size: 2.5 + Math.random() * 1.5
      });
    }
  }

  function updateParticles(dt) {
    for (let i = state.particles.length - 1; i >= 0; i--) {
      const pt = state.particles[i];
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      pt.life -= dt;
      if (pt.life <= 0) state.particles.splice(i, 1);
    }
  }

  function strikeBell(bell) {
    bell.ringTimer = bell.ringTime || 5;
    spawnParticles(bell.x, bell.y, PAL.bell, 8, 85);
    if (window.AudioEngine) {
      AudioEngine.unlock();
      AudioEngine.playBell(bell.note);
    }
    onBellStruck(bell);
  }

  function isChordRinging(chord) {
    const avail = state.bells.filter((b) => b.ringTimer > 0).map((b) => b.note);
    for (const n of chord) {
      const idx = avail.indexOf(n);
      if (idx < 0) return false;
      avail.splice(idx, 1);
    }
    return true;
  }

  function onBellStruck() {
    if (state.orderedGates) {
      const nextIdx = state.gates.findIndex((g) => !g.open);
      if (nextIdx < 0) return;
      const nextGate = state.gates[nextIdx];
      if (isChordRinging(nextGate.chord)) {
        nextGate.open = true;
        spawnParticles(nextGate.x + nextGate.w / 2, nextGate.y + nextGate.h * 0.3, PAL.gate, 8, 95);
        spawnParticles(nextGate.x + nextGate.w / 2, nextGate.y + nextGate.h * 0.7, PAL.bell, 6, 85);
        if (window.AudioEngine) AudioEngine.playGateOpen();
        return;
      }
      const wrongOrder = state.gates.some((g, i) => i > nextIdx && !g.open && isChordRinging(g.chord));
      if (wrongOrder) {
        for (const g of state.gates) {
          g.open = false;
          g.flashTimer = 0.5;
        }
        for (const b of state.bells) b.ringTimer = 0;
        if (window.AudioEngine) AudioEngine.playGateFail();
      }
      return;
    }
    let opened = false;
    for (const g of state.gates) {
      if (!g.open && isChordRinging(g.chord)) {
        g.open = true;
        opened = true;
        spawnParticles(g.x + g.w / 2, g.y + g.h * 0.3, PAL.gate, 8, 95);
        spawnParticles(g.x + g.w / 2, g.y + g.h * 0.7, PAL.bell, 6, 85);
      }
    }
    if (opened && window.AudioEngine) AudioEngine.playGateOpen();
  }

  function loadLevel(idx) {
    const levels = window.LEVELS || [];
    if (!levels.length) return;
    const i = Math.max(0, Math.min(idx, levels.length - 1));
    const lvl = levels[i];
    state.levelIndex = i;
    state.time = 0;
    state.playerStart = { x: lvl.playerStart.x, y: lvl.playerStart.y };
    state.platforms = lvl.platforms.map((p) => ({ ...p }));
    state.bells = lvl.bells.map((b) => ({
      x: b.x,
      y: b.y,
      note: b.note,
      ringTime: b.ringTime || 5,
      ringTimer: 0
    }));
    state.gates = lvl.gates.map((g) => ({
      x: g.x,
      y: g.y,
      w: g.w || 22,
      h: g.h || 80,
      chord: g.chord.slice(),
      open: false,
      flashTimer: 0
    }));
    state.tokens = lvl.tokens.map((t) => ({
      x: t.x,
      y: t.y,
      ox: t.x,
      oy: t.y,
      vx: 0,
      vy: 0,
      collected: false,
      lost: false
    }));
    state.tokensRequired = lvl.tokensRequired;
    state.exit = { w: 34, h: 46, ...lvl.exit };
    state.surges = (lvl.surges || []).map((s) => ({
      ...s,
      path: s.path.map((pt) => ({ ...pt }))
    }));
    state.wind = lvl.wind ? { ...lvl.wind } : null;
    state.timeLimit = lvl.timeLimit || 0;
    state.orderedGates = !!lvl.orderedGates;
    state.hintText = lvl.hintText || "";
    state.hintTimer = state.hintText ? 4.0 : 0;
    restartLevel();
  }

  function loseLevel(reason) {
    state.loseReason = reason || "Conduit failure";
    state.screen = "LOSE";
  }

  function winLevel() {
    state.screen = "WIN";
    if (!progress.cleared.includes(state.levelIndex)) progress.cleared.push(state.levelIndex);
    const maxIdx = ((window.LEVELS && window.LEVELS.length) || 10) - 1;
    if (state.levelIndex + 1 > progress.unlocked) {
      progress.unlocked = Math.min(maxIdx, state.levelIndex + 1);
    }
    saveProgress(progress);
    if (window.AudioEngine) AudioEngine.playWin();
  }

  function restartLevel() {
    state.lives = 2;
    state.loseReason = "";
    state.tokensCollected = 0;
    state.windTimer = 0;
    state.windActive = 0;
    state.windDir = state.wind && state.wind.dir ? state.wind.dir : 1;
    state.timer = state.timeLimit || 0;
    state.player = {
      x: state.playerStart.x,
      y: state.playerStart.y,
      w: 24,
      h: 32,
      vx: 0,
      vy: 0,
      onGround: false,
      facing: 1,
      invuln: 0
    };
    for (const g of state.gates) {
      g.open = false;
      g.flashTimer = 0;
    }
    for (const t of state.tokens) {
      t.x = t.ox !== undefined ? t.ox : t.x;
      t.y = t.oy !== undefined ? t.oy : t.y;
      t.vx = 0;
      t.vy = 0;
      t.collected = false;
      t.lost = false;
    }
    for (const b of state.bells) b.ringTimer = 0;
    state.particles = [];
    state.hintTimer = state.hintText ? 4.0 : 0;
    state.screen = "PLAYING";
  }

  function onKeyDown(e) {
    if (window.AudioEngine) AudioEngine.unlock();
    if (e.code === "KeyP" || e.code === "Escape") {
      if (state.screen === "PLAYING") state.screen = "PAUSED";
      else if (state.screen === "PAUSED") state.screen = "PLAYING";
      else if (state.screen === "LEVEL_SELECT") state.screen = "TITLE";
      return;
    }
    if (e.code === "Enter") {
      if (state.screen === "TITLE") { loadLevel(0); return; }
      if (state.screen === "WIN") {
        if (state.levelIndex + 1 < (window.LEVELS || []).length) loadLevel(state.levelIndex + 1);
        else state.screen = "TITLE";
        return;
      }
      if (state.screen === "LOSE") { restartLevel(); return; }
    }
    if (e.code === "KeyR" && (state.screen === "PLAYING" || state.screen === "PAUSED" || state.screen === "WIN" || state.screen === "LOSE")) {
      restartLevel();
      return;
    }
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
    if (state.screen !== "PLAYING") {
      for (const btn of uiButtons) {
        if (x >= btn.x && x <= btn.x + btn.w && y >= btn.y && y <= btn.y + btn.h) {
          btn.action();
          return;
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

    const windPush = state.wind && state.windActive > 0 ? state.windDir * state.wind.force : 0;
    p.vx = move * MOVE_SPEED + windPush;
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
    if (p.y > H + 40) {
      onPlayerHit();
      if (state.screen === "PLAYING") {
        p.x = state.playerStart.x;
        p.y = state.playerStart.y;
        p.vx = 0;
        p.vy = 0;
        p.invuln = 1.1;
      }
    }
  }

  function isExitUnlocked() {
    return state.gates.every((g) => g.open) && state.tokensCollected >= state.tokensRequired;
  }

  function segRectHit(x1, y1, x2, y2, r) {
    const rx = r.x + 2, ry = r.y + 2, rw = r.w - 4, rh = r.h - 4;
    const minX = Math.min(x1, x2), maxX = Math.max(x1, x2);
    const minY = Math.min(y1, y2), maxY = Math.max(y1, y2);
    if (maxX < rx || minX > rx + rw || maxY < ry || minY > ry + rh) return false;
    const steps = Math.max(4, Math.ceil(Math.hypot(x2 - x1, y2 - y1) / 8));
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const px = x1 + (x2 - x1) * t;
      const py = y1 + (y2 - y1) * t;
      if (px >= rx && px <= rx + rw && py >= ry && py <= ry + rh) return true;
    }
    return false;
  }

  function samplePath(path, dist) {
    let total = 0;
    const lens = [];
    for (let i = 0; i < path.length - 1; i++) {
      const l = Math.hypot(path[i + 1].x - path[i].x, path[i + 1].y - path[i].y);
      lens.push(l);
      total += l;
    }
    if (total === 0) return { pos: path[0], dir: { x: 1, y: 0 } };
    const cycle = total * 2;
    let d = ((dist % cycle) + cycle) % cycle;
    if (d > total) d = cycle - d;
    for (let i = 0; i < lens.length; i++) {
      if (d <= lens[i] || i === lens.length - 1) {
        const f = lens[i] > 0 ? d / lens[i] : 0;
        const p0 = path[i], p1 = path[i + 1];
        const l = lens[i] || 1;
        return {
          pos: { x: p0.x + (p1.x - p0.x) * f, y: p0.y + (p1.y - p0.y) * f },
          dir: { x: (p1.x - p0.x) / l, y: (p1.y - p0.y) / l }
        };
      }
      d -= lens[i];
    }
    return { pos: path[0], dir: { x: 1, y: 0 } };
  }

  function getSurgeSegment(s) {
    if (!s.path || s.path.length < 2) return null;
    let active = true;
    if (s.type === "cycle" || (s.onTime && s.offTime)) {
      const period = (s.onTime || 1.5) + (s.offTime || 1.5);
      const t = (state.time + (s.phase || 0)) % period;
      if (t >= (s.onTime || 1.5)) active = false;
    }
    if (s.type === "move") {
      const speed = s.speed || 110;
      const dist = (state.time + (s.phase || 0)) * speed;
      const { pos, dir } = samplePath(s.path, dist);
      const half = (s.span || 26) * 0.5;
      return {
        a: { x: pos.x - dir.x * half, y: pos.y - dir.y * half },
        b: { x: pos.x + dir.x * half, y: pos.y + dir.y * half },
        rail: s.path,
        active
      };
    }
    return { a: s.path[0], b: s.path[1], active };
  }

  function onPlayerHit() {
    state.lives -= 1;
    if (state.lives <= 0) {
      state.lives = 0;
      loseLevel("Circuit integrity lost");
    }
  }

  function updateSurges(dt) {
    if (state.player.invuln > 0) state.player.invuln = Math.max(0, state.player.invuln - dt);
    if (state.player.invuln > 0) return;
    for (const s of state.surges) {
      const seg = getSurgeSegment(s);
      if (seg && seg.active && segRectHit(seg.a.x, seg.a.y, seg.b.x, seg.b.y, state.player)) {
        state.player.invuln = 1.1;
        if (window.AudioEngine) AudioEngine.playHurt();
        onPlayerHit();
        break;
      }
    }
  }

  function updateWind(dt) {
    const w = state.wind;
    if (!w || !w.interval) return;
    if (state.windActive > 0) {
      state.windActive = Math.max(0, state.windActive - dt);
      if (state.windActive === 0) state.windDir = w.dir || -state.windDir;
      return;
    }
    state.windTimer += dt;
    if (state.windTimer >= w.interval) {
      state.windTimer = 0;
      state.windActive = 1.25;
      if (window.AudioEngine) AudioEngine.playWind();
    }
  }

  function updateTokens(dt, solids) {
    const px = state.player.x + state.player.w / 2;
    const py = state.player.y + state.player.h / 2;
    const windForce = state.wind && state.windActive > 0 ? state.windDir * state.wind.force : 0;
    for (const t of state.tokens) {
      if (t.collected || t.lost) continue;
      if (windForce !== 0) t.vx = windForce * 0.7;
      else t.vx *= Math.max(0, 1 - 6 * dt);
      t.vy = Math.min(t.vy + GRAVITY * dt, 700);
      t.x += t.vx * dt;
      for (const s of solids) {
        if (t.x + 8 > s.x && t.x - 8 < s.x + s.w && t.y + 8 > s.y && t.y - 8 < s.y + s.h) {
          if (t.vx > 0) t.x = s.x - 8;
          else if (t.vx < 0) t.x = s.x + s.w + 8;
          t.vx = 0;
        }
      }
      t.y += t.vy * dt;
      for (const s of solids) {
        if (t.x + 8 > s.x && t.x - 8 < s.x + s.w && t.y + 8 > s.y && t.y - 8 < s.y + s.h) {
          if (t.vy >= 0 && t.y - t.vy * dt <= s.y) {
            t.y = s.y - 8;
            t.vy = 0;
          }
        }
      }
      if (t.y > H + 20 || t.x < -20 || t.x > W + 20) {
        t.lost = true;
        continue;
      }
      if (Math.hypot(px - t.x, py - t.y) < 22) {
        t.collected = true;
        state.tokensCollected += 1;
        spawnParticles(t.x, t.y, PAL.token, 6, 65);
        if (window.AudioEngine) AudioEngine.playToken();
      }
    }
  }

  function update(dt) {
    if (state.screen !== "PLAYING") return;
    state.time += dt;
    if (state.timeLimit > 0) {
      state.timer -= dt;
      if (state.timer <= 0) {
        state.timer = 0;
        loseLevel("Time expired");
        return;
      }
    }
    if (state.hintTimer > 0) state.hintTimer = Math.max(0, state.hintTimer - dt);
    for (const b of state.bells) {
      if (b.ringTimer > 0) b.ringTimer = Math.max(0, b.ringTimer - dt);
    }
    for (const g of state.gates) {
      if (g.flashTimer > 0) g.flashTimer = Math.max(0, g.flashTimer - dt);
    }
    const solids = state.platforms.concat(state.gates.filter((g) => !g.open));
    updateWind(dt);
    updatePlayer(dt, solids);
    if (state.screen !== "PLAYING") return;
    updateTokens(dt, solids);
    updateParticles(dt);
    const remaining = state.tokens.filter((t) => !t.lost).length;
    if (remaining < state.tokensRequired) {
      loseLevel("Too few tokens remaining");
      return;
    }
    updateSurges(dt);
    if (state.screen === "PLAYING" && state.exit && isExitUnlocked() && overlaps(state.player, state.exit)) {
      winLevel();
    }
  }

  function drawBackdrop() {
    ctx.strokeStyle = PAL.plat;
    ctx.lineWidth = 2;
    for (let x = 120; x < W; x += 240) {
      ctx.beginPath();
      ctx.moveTo(x, 38);
      ctx.lineTo(x, H);
      ctx.stroke();
      ctx.fillStyle = PAL.plat;
      ctx.fillRect(x - 6, 110, 12, 6);
      ctx.fillRect(x - 6, 280, 12, 6);
    }
  }

  function drawPlatforms() {
    for (const p of state.platforms) {
      ctx.fillStyle = PAL.plat;
      ctx.fillRect(p.x, p.y, p.w, p.h);
      ctx.strokeStyle = PAL.platEdge;
      ctx.lineWidth = 2;
      ctx.strokeRect(p.x + 1, p.y + 1, p.w - 2, p.h - 2);
      ctx.fillStyle = PAL.bell;
      ctx.fillRect(p.x + 4, p.y + 4, 2, 2);
      if (p.w > 24) ctx.fillRect(p.x + p.w - 6, p.y + 4, 2, 2);
    }
  }

  function drawParticles() {
    for (const pt of state.particles) {
      ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
      ctx.fillStyle = pt.color;
      ctx.fillRect(pt.x - pt.size / 2, pt.y - pt.size / 2, pt.size, pt.size);
    }
    ctx.globalAlpha = 1;
  }

  function drawPlayer() {
    const p = state.player;
    if (p.invuln > 0 && Math.floor(p.invuln * 16) % 2 === 0) return;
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
        const frac = Math.min(1, b.ringTimer / (b.ringTime || 5));
        ctx.strokeStyle = PAL.bell;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, 2, 16 + 18 * frac, 0, Math.PI * 2);
        ctx.stroke();
        ctx.shadowColor = PAL.bell;
        ctx.shadowBlur = 12 * Math.max(0.25, frac);
        ctx.rotate(Math.sin(b.ringTimer * 24) * 0.08 * frac);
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
    state.gates.forEach((g, idx) => {
      const col = g.flashTimer > 0 ? PAL.arc : PAL.gate;
      if (g.open) {
        ctx.strokeStyle = PAL.gate;
        ctx.lineWidth = 1.5;
        ctx.strokeRect(g.x + 2, g.y + 2, g.w - 4, 8);
        ctx.strokeRect(g.x + 2, g.y + g.h - 10, g.w - 4, 8);
        return;
      }
      ctx.fillStyle = col;
      ctx.fillRect(g.x + 4, g.y, g.w - 8, g.h);
      ctx.fillStyle = PAL.bell;
      ctx.fillRect(g.x, g.y, g.w, 6);
      ctx.fillRect(g.x, g.y + g.h - 6, g.w, 6);
      ctx.fillStyle = PAL.hud;
      ctx.font = "bold 12px monospace";
      ctx.textAlign = "center";
      const label = state.orderedGates ? `#${idx + 1} ${g.chord.join("+")}` : g.chord.join("+");
      ctx.fillText(label, g.x + g.w / 2, g.y - 8);
    });
  }

  function drawTokens() {
    for (const t of state.tokens) {
      if (t.collected || t.lost) continue;
      ctx.save();
      ctx.translate(t.x, t.y);
      ctx.fillStyle = PAL.token;
      ctx.beginPath();
      ctx.moveTo(0, -8);
      ctx.lineTo(7, 0);
      ctx.lineTo(0, 8);
      ctx.lineTo(-7, 0);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = PAL.bell;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.restore();
    }
  }

  function drawExit() {
    const e = state.exit;
    if (!e) return;
    const open = isExitUnlocked();
    ctx.fillStyle = PAL.plat;
    ctx.fillRect(e.x, e.y, e.w, e.h);
    ctx.strokeStyle = open ? PAL.gate : PAL.platEdge;
    ctx.lineWidth = 2.5;
    ctx.strokeRect(e.x, e.y, e.w, e.h);
    if (open) {
      ctx.fillStyle = PAL.gate;
      ctx.fillRect(e.x + 5, e.y + 5, e.w - 10, e.h - 5);
    } else {
      ctx.strokeStyle = PAL.wind;
      ctx.beginPath();
      ctx.moveTo(e.x + 6, e.y + 8);
      ctx.lineTo(e.x + e.w - 6, e.y + e.h - 8);
      ctx.moveTo(e.x + e.w - 6, e.y + 8);
      ctx.lineTo(e.x + 6, e.y + e.h - 8);
      ctx.stroke();
    }
  }

  function drawWind() {
    const w = state.wind;
    if (!w || !w.interval) return;
    if (state.windActive > 0) {
      ctx.strokeStyle = PAL.wind;
      ctx.lineWidth = 1.5;
      for (let i = 0; i < 8; i++) {
        const y = 60 + i * 60;
        const offset = ((state.time * 420 * state.windDir + i * 130) % W + W) % W;
        ctx.beginPath();
        ctx.moveTo(offset, y);
        ctx.lineTo(offset + 42 * state.windDir, y);
        ctx.stroke();
      }
    }
    const warn = state.windActive > 0 || w.interval - state.windTimer <= 1.0;
    if (warn) {
      ctx.fillStyle = PAL.wind;
      ctx.font = "bold 14px monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const arrow = state.windDir > 0 ? "WIND >>>" : "<<< WIND";
      ctx.fillText(arrow, 690, 19);
    }
  }

  function drawSurges() {
    for (const s of state.surges) {
      const seg = getSurgeSegment(s);
      if (!seg) continue;
      const { a, b, active, rail } = seg;
      if (rail) {
        ctx.save();
        ctx.setLineDash([4, 6]);
        ctx.strokeStyle = PAL.platEdge;
        ctx.lineWidth = 1;
        ctx.beginPath();
        rail.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
        ctx.stroke();
        ctx.restore();
        ctx.fillStyle = PAL.platEdge;
        for (const p of rail) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.fillStyle = PAL.bell;
      ctx.beginPath();
      ctx.arc(a.x, a.y, 4, 0, Math.PI * 2);
      ctx.arc(b.x, b.y, 4, 0, Math.PI * 2);
      ctx.fill();
      if (!active) {
        ctx.save();
        ctx.setLineDash([4, 6]);
        ctx.strokeStyle = PAL.platEdge;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
        ctx.restore();
        continue;
      }
      const dx = b.x - a.x, dy = b.y - a.y;
      const len = Math.hypot(dx, dy) || 1;
      const nx = -dy / len, ny = dx / len;
      const pts = [a];
      const segs = Math.max(4, Math.floor(len / 16));
      for (let i = 1; i < segs; i++) {
        const f = i / segs;
        const jit = Math.sin(state.time * 48 + i * 7.3) * 5;
        pts.push({ x: a.x + dx * f + nx * jit, y: a.y + dy * f + ny * jit });
      }
      pts.push(b);

      ctx.save();
      ctx.shadowColor = PAL.arc;
      ctx.shadowBlur = 10;
      ctx.strokeStyle = PAL.arc;
      ctx.lineWidth = 4;
      ctx.beginPath();
      pts.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
      ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = PAL.arcCore;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.restore();
    }
  }

  function drawHUD() {
    ctx.save();
    ctx.fillStyle = PAL.plat;
    ctx.fillRect(0, 0, W, 38);
    ctx.strokeStyle = PAL.platEdge;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, 38);
    ctx.lineTo(W, 38);
    ctx.stroke();

    ctx.fillStyle = PAL.hud;
    ctx.font = "bold 14px monospace";
    ctx.textBaseline = "middle";
    ctx.textAlign = "left";
    const total = (window.LEVELS && window.LEVELS.length) || 10;
    ctx.fillText(`LVL ${state.levelIndex + 1}/${total}`, 14, 19);

    ctx.fillText(`LIVES:`, 115, 19);
    for (let i = 0; i < 2; i++) {
      ctx.fillStyle = i < state.lives ? PAL.bell : PAL.platEdge;
      ctx.fillRect(172 + i * 16, 13, 11, 12);
    }

    ctx.fillStyle = PAL.hud;
    ctx.fillText(`TOKENS: ${state.tokensCollected}/${state.tokensRequired}`, 225, 19);

    const nextGate = state.gates.find((g) => !g.open);
    if (nextGate) {
      ctx.fillStyle = PAL.hud;
      ctx.fillText("CHORD:", 350, 19);
      const avail = state.bells.filter((b) => b.ringTimer > 0).map((b) => b.note);
      nextGate.chord.forEach((n, idx) => {
        const matchIdx = avail.indexOf(n);
        const lit = matchIdx >= 0;
        if (lit) avail.splice(matchIdx, 1);
        const bx = 414 + idx * 28;
        ctx.fillStyle = lit ? PAL.bell : PAL.bg;
        ctx.fillRect(bx, 8, 22, 22);
        ctx.strokeStyle = lit ? PAL.bell : PAL.platEdge;
        ctx.lineWidth = 1.5;
        ctx.strokeRect(bx, 8, 22, 22);
        ctx.fillStyle = lit ? PAL.bg : PAL.wind;
        ctx.textAlign = "center";
        ctx.fillText(n, bx + 11, 19);
      });
      ctx.textAlign = "left";
    } else {
      ctx.fillStyle = PAL.gate;
      ctx.fillText("GATES: OPEN", 350, 19);
    }

    ctx.textAlign = "right";
    if (state.timeLimit > 0) {
      ctx.fillStyle = state.timer <= 10 ? PAL.arc : PAL.hud;
      ctx.fillText(`TIME: ${Math.ceil(state.timer)}s`, W - 90, 19);
    }
    ctx.fillStyle = PAL.wind;
    ctx.font = "12px monospace";
    ctx.fillText("[R] [P]", W - 14, 19);

    if (state.hintTimer > 0 && state.hintText) {
      ctx.fillStyle = "rgba(30,26,22,0.88)";
      ctx.fillRect(140, 48, W - 280, 30);
      ctx.strokeStyle = PAL.platEdge;
      ctx.strokeRect(140, 48, W - 280, 30);
      ctx.fillStyle = PAL.hud;
      ctx.font = "13px monospace";
      ctx.textAlign = "center";
      ctx.fillText(state.hintText, W / 2, 63);
    }
    ctx.restore();
  }

  function drawButton(x, y, w, h, label, action, accent) {
    uiButtons.push({ x, y, w, h, action });
    ctx.fillStyle = PAL.plat;
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = accent || PAL.bell;
    ctx.lineWidth = 2;
    ctx.strokeRect(x, y, w, h);
    ctx.fillStyle = PAL.hud;
    ctx.font = "bold 16px monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(label, x + w / 2, y + h / 2);
  }

  function drawTitle() {
    ctx.fillStyle = PAL.bell;
    ctx.font = "bold 36px monospace";
    ctx.textAlign = "center";
    ctx.fillText("G1250: CONDUIT CARILLON", W / 2, 165);
    ctx.fillStyle = PAL.gate;
    ctx.font = "15px monospace";
    ctx.fillText("ACOUSTIC SUBSTATION PUZZLE-PLATFORMER", W / 2, 205);

    drawButton(W / 2 - 110, 260, 220, 44, "PLAY", () => loadLevel(progress.unlocked));
    drawButton(W / 2 - 110, 320, 220, 44, "LEVEL SELECT", () => { state.screen = "LEVEL_SELECT"; }, PAL.gate);

    ctx.fillStyle = PAL.wind;
    ctx.font = "13px monospace";
    ctx.fillText("A/D: Move   W/Space: Jump   E: Strike Bell   R: Restart   P/Esc: Pause", W / 2, 430);
  }

  function drawLevelSelect() {
    ctx.fillStyle = PAL.bell;
    ctx.font = "bold 28px monospace";
    ctx.textAlign = "center";
    ctx.fillText("SELECT SUBSTATION SECTOR", W / 2, 75);

    const levels = window.LEVELS || [];
    const cols = 5, bw = 136, bh = 84, gapX = 24, gapY = 26;
    const startX = (W - (cols * bw + (cols - 1) * gapX)) / 2;
    const startY = 130;
    for (let i = 0; i < levels.length; i++) {
      const col = i % cols;
      const row = Math.floor(i / cols);
      const x = startX + col * (bw + gapX);
      const y = startY + row * (bh + gapY);
      const unlocked = i <= progress.unlocked;
      const cleared = progress.cleared.includes(i);
      if (unlocked) {
        uiButtons.push({ x, y, w: bw, h: bh, action: () => loadLevel(i) });
      }
      ctx.fillStyle = PAL.plat;
      ctx.fillRect(x, y, bw, bh);
      ctx.strokeStyle = !unlocked ? PAL.platEdge : cleared ? PAL.gate : PAL.bell;
      ctx.lineWidth = 2;
      ctx.strokeRect(x, y, bw, bh);

      ctx.fillStyle = unlocked ? PAL.hud : PAL.wind;
      ctx.font = "bold 20px monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(`SECTOR ${i + 1}`, x + bw / 2, y + 30);
      ctx.font = "12px monospace";
      ctx.fillStyle = !unlocked ? PAL.wind : cleared ? PAL.gate : PAL.bell;
      ctx.fillText(!unlocked ? "LOCKED" : cleared ? "CLEARED" : "READY", x + bw / 2, y + 58);
    }

    drawButton(W / 2 - 90, 420, 180, 40, "BACK", () => { state.screen = "TITLE"; }, PAL.platEdge);
  }

  function drawOverlay(title, sub, buttons) {
    ctx.fillStyle = "rgba(30, 26, 22, 0.82)";
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = PAL.plat;
    ctx.fillRect(W / 2 - 200, 140, 400, 260);
    ctx.strokeStyle = PAL.platEdge;
    ctx.lineWidth = 2;
    ctx.strokeRect(W / 2 - 200, 140, 400, 260);

    ctx.fillStyle = PAL.hud;
    ctx.font = "bold 26px monospace";
    ctx.textAlign = "center";
    ctx.fillText(title, W / 2, 190);
    if (sub) {
      ctx.fillStyle = PAL.wind;
      ctx.font = "14px monospace";
      ctx.fillText(sub, W / 2, 224);
    }
    buttons.forEach((b, i) => {
      drawButton(W / 2 - 100, 255 + i * 48, 200, 38, b.label, b.action, b.accent);
    });
  }

  function render() {
    uiButtons.length = 0;
    ctx.fillStyle = PAL.bg;
    ctx.fillRect(0, 0, W, H);
    if (state.screen === "TITLE") {
      drawTitle();
      return;
    }
    if (state.screen === "LEVEL_SELECT") {
      drawLevelSelect();
      return;
    }
    drawBackdrop();
    drawPlatforms();
    drawExit();
    drawGates();
    drawSurges();
    drawTokens();
    drawBells();
    drawPlayer();
    drawParticles();
    drawWind();
    drawHUD();
    if (state.screen === "PAUSED") {
      drawOverlay("PAUSED", `SECTOR ${state.levelIndex + 1}`, [
        { label: "RESUME", action: () => { state.screen = "PLAYING"; }, accent: PAL.gate },
        { label: "RETRY", action: restartLevel },
        { label: "TITLE", action: () => { state.screen = "TITLE"; }, accent: PAL.platEdge }
      ]);
    } else if (state.screen === "WIN") {
      const hasNext = state.levelIndex + 1 < (window.LEVELS || []).length;
      const btns = [];
      if (hasNext) btns.push({ label: "NEXT SECTOR", action: () => loadLevel(state.levelIndex + 1), accent: PAL.gate });
      btns.push({ label: "RETRY", action: restartLevel });
      btns.push({ label: "LEVELS", action: () => { state.screen = "LEVEL_SELECT"; }, accent: PAL.platEdge });
      drawOverlay(hasNext ? "SECTOR CLEARED" : "SUBSTATION RESTORED", `TOKENS ${state.tokensCollected}/${state.tokensRequired}`, btns);
    } else if (state.screen === "LOSE") {
      drawOverlay("CONDUIT FAILURE", state.loseReason, [
        { label: "RETRY (R)", action: restartLevel, accent: PAL.arc },
        { label: "LEVELS", action: () => { state.screen = "LEVEL_SELECT"; }, accent: PAL.platEdge }
      ]);
    }
  }

  let last = performance.now();
  function loop(now) {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    update(dt);
    render();
    requestAnimationFrame(loop);
  }
  if (window.LEVELS && window.LEVELS.length > 0) {
    loadLevel(0);
    state.screen = "TITLE";
  }
  requestAnimationFrame(loop);
})();
