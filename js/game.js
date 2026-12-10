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

  const keys = {};
  const state = {
    screen: "PLAYING",
    time: 0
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

  function onKeyDown(e) {}
  function onClick(x, y) {}

  function update(dt) {
    state.time += dt;
  }

  function render() {
    ctx.fillStyle = PAL.bg;
    ctx.fillRect(0, 0, W, H);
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
