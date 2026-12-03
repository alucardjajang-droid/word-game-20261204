// The Letter Shop — rendering: state -> DOM. One render pass per change,
// plus a cheap per-frame patience update so the bar drains smoothly.
const $ = (id) => document.getElementById(id);

function showScreen(name) {
  for (const s of ["title", "play", "dayend", "gameover"]) {
    $("screen-" + s).classList.toggle("on", s === name);
  }
}

function renderHud(state) {
  $("hud-day").textContent = "DAY " + state.day + " / " + DAYS_PER_GAME;
  $("hud-coins").textContent = "● " + state.coins;
  $("hud-streak").textContent = "🔥 streak " + state.streak;
  $("hud-hearts").textContent = "♥ ".repeat(state.hearts).trim() || "—";
}

function renderCustomer(state) {
  const who = state.customer;
  const face = $("customer-face");
  face.textContent = who.face;
  face.style.background = who.color;
  $("customer-name").textContent = who.name;
  $("order-text").textContent = state.order.label;
  $("order-hint").textContent = state.order.hint;
}

function renderTray(state) {
  const tray = $("tray");
  tray.innerHTML = "";
  const word = builtWord(state);
  for (let pos = 0; pos < state.built.length; pos++) {
    const tile = document.createElement("div");
    tile.className = "tile in-tray";
    tile.textContent = state.rack[state.built[pos]].letter.toUpperCase();
    tile.title = "click to take back";
    tile.addEventListener("click", () => { unpickTile(state, pos); renderPlay(state); });
    tray.appendChild(tile);
  }
  // Empty slots hint at the word length the player is building toward.
  for (let i = state.built.length; i < Math.max(4, state.built.length); i++) {
    const slot = document.createElement("div");
    slot.className = "tray-slot";
    tray.appendChild(slot);
  }
  if (!word) {
    const hint = document.createElement("div");
    hint.style.cssText = "color:rgba(247,234,208,.55);font-size:17px;font-style:italic;";
    hint.textContent = "click tiles below, or just type…";
    tray.appendChild(hint);
  }
}

function renderRack(state) {
  const rack = $("rack");
  rack.innerHTML = "";
  state.rack.forEach((tile, i) => {
    const el = document.createElement("div");
    el.className = "tile" + (tile.used ? " used" : "");
    el.textContent = tile.letter.toUpperCase();
    el.addEventListener("click", () => { pickTile(state, i); renderPlay(state); });
    rack.appendChild(el);
  });
}

function renderMessage(state) {
  const m = $("message");
  m.textContent = state.message;
  m.className = state.messageKind || "";
  m.id = "message";
}

function renderPlay(state) {
  renderHud(state);
  renderCustomer(state);
  renderTray(state);
  renderRack(state);
  renderMessage(state);
  $("foot-served").textContent =
    "served " + state.totalServed + " · best word " + (state.bestWord ? state.bestWord.toUpperCase() : "—");
}

// Per-frame: only the patience bar moves.
function renderPatience(state) {
  const fill = $("patience-fill");
  fill.style.width = Math.max(0, state.patience * 100) + "%";
  fill.style.background =
    state.patience > 0.5 ? "linear-gradient(90deg,#7fb069,#f2b544)" : "linear-gradient(90deg,#e8836b,#f2b544)";
}

function renderDayEnd(state) {
  renderHud(state);
  $("dayend-num").textContent = state.day;
  $("dayend-stars").textContent = "★".repeat(state.dayStars) + "☆".repeat(3 - state.dayStars);
  $("dayend-coins").textContent = state.dayCoins;
  $("dayend-served").textContent = state.dayServed + " / " + CUSTOMERS_PER_DAY;
  $("dayend-best").textContent = state.bestWord ? state.bestWord.toUpperCase() : "—";
  $("btn-nextday").textContent = state.day >= DAYS_PER_GAME ? "SEE THE TOTAL ▶" : "NEXT DAY ▶";
}

function renderGameOver(state) {
  renderHud(state);
  $("go-coins").textContent = state.coins;
  $("go-served").textContent = state.totalServed;
  $("go-best").textContent = state.bestWord ? state.bestWord.toUpperCase() : "—";
  $("gameover-line").textContent =
    state.hearts <= 0
      ? "The shop closed early — too many customers walked out!"
      : "Three fine days at the shop. The town is talking!";
}

function renderAll(state) {
  if (state.screen === "title") { showScreen("title"); renderHud(state); }
  else if (state.screen === "play") { showScreen("play"); renderPlay(state); }
  else if (state.screen === "dayEnd") { showScreen("dayend"); renderDayEnd(state); }
  else { showScreen("gameover"); renderGameOver(state); }
}
