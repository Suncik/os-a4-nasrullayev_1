var Module = {
    onRuntimeInitialized: function () { start(); }
  };
  
  let c, busy = false;
  const score = { x: 0, o: 0, d: 0 };
  const boardEl = document.getElementById("board");
  const statusEl = document.getElementById("status");
  const lines = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  const cells = [];
  
  for (let i = 0; i < 9; i++) {
    const b = document.createElement("button");
    b.className = "cell";
    b.setAttribute("aria-label", "Katak " + (i + 1));
    b.addEventListener("click", () => play(i));
    boardEl.appendChild(b);
    cells.push(b);
  }
  
  function start() {
    c = {
      init: Module.cwrap("init_game", null, ["number"]),
      level: Module.cwrap("set_difficulty", null, ["number"]),
      reset: Module.cwrap("reset_game", null, []),
      cell: Module.cwrap("get_cell", "number", ["number"]),
      winner: Module.cwrap("get_winner", "number", []),
      line: Module.cwrap("get_win_line", "number", []),
      move: Module.cwrap("player_move", "number", ["number"]),
      ai: Module.cwrap("ai_move", "number", [])
    };
    c.init(Date.now() % 100000);
    c.level(2);
    newGame();
  }
  
  function render(last) {
    for (let i = 0; i < 9; i++) {
      const v = c.cell(i);
      const el = cells[i];
      el.textContent = v === 1 ? "X" : v === 2 ? "O" : "";
      el.className = "cell" + (v === 1 ? " x" : v === 2 ? " o" : "") + (i === last ? " placed" : "");
      el.disabled = v !== 0 || c.winner() !== 0;
    }
    const w = c.winner();
    if (w === 1 || w === 2) {
      lines[c.line()].forEach(i => cells[i].classList.add("win"));
    }
  }
  
  function finish() {
    const w = c.winner();
    if (w === 0) return false;
    if (w === 1) { score.x++; statusEl.textContent = "Siz yutdingiz!"; }
    if (w === 2) { score.o++; statusEl.textContent = "Kompyuter yutdi"; }
    if (w === 3) { score.d++; statusEl.textContent = "Durang"; }
    document.getElementById("sx").textContent = score.x;
    document.getElementById("so").textContent = score.o;
    document.getElementById("sd").textContent = score.d;
    return true;
  }
  
  function play(i) {
    if (busy || !c.move(i)) return;
    render(i);
    if (finish()) return;
    busy = true;
    statusEl.textContent = "Kompyuter o‘ylayapti…";
    setTimeout(() => {
      const m = c.ai();
      render(m);
      busy = false;
      if (!finish()) statusEl.textContent = "Sizning navbatingiz";
    }, 350);
  }
  
  function newGame() {
    c.reset();
    busy = false;
    render(-1);
    statusEl.textContent = "Sizning navbatingiz";
  }
  
  document.getElementById("restart").addEventListener("click", () => c && newGame());
  
  document.querySelectorAll(".level").forEach(btn => {
    btn.addEventListener("click", () => {
      if (!c) return;
      document.querySelectorAll(".level").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      c.level(Number(btn.dataset.level));
      newGame();
    });
  });