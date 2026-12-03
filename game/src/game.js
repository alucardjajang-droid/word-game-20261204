// The Letter Shop — game state.
// A day has 3 customers; a full game has 3 days. Each customer orders a word
// with a constraint and waits while their patience drains. Serve the right
// word fast for more coins; a wrong word or an empty patience bar costs a
// heart. Three hearts per day; lose them all and the shop closes early.

const CUSTOMERS_PER_DAY = 3;
const DAYS_PER_GAME = 3;
const PATIENCE_SECONDS = 45;
const RACK_SIZE = 9;

// Customer faces: flat, hand-drawn-by-code characters, one per visit.
const CUSTOMERS = [
  { name: "Mabel", color: "#e8836b", face: "M" },
  { name: "Otto", color: "#7fb069", face: "O" },
  { name: "Pip", color: "#f2b544", face: "P" },
  { name: "Rosa", color: "#c77dff", face: "R" },
  { name: "Finn", color: "#4cc9f0", face: "F" },
  { name: "June", color: "#ff8fa3", face: "J" },
  { name: "Ash", color: "#90a955", face: "A" },
  { name: "Bea", color: "#e07a5f", face: "B" },
  { name: "Kit", color: "#81b29a", face: "K" },
];

const PRAISE = ["Lovely!", "Brilliant!", "Splendid!", "Just right!", "Perfect fit!"];

function newGame(seed) {
  return {
    seed: seed,
    rng: makeRng(seed),
    screen: "title", // title | play | dayEnd | gameOver
    day: 1,
    customerIndex: 0,
    coins: 0,
    dayCoins: 0,
    hearts: 3,
    streak: 0,
    bestWord: "",
    served: 0,
    order: null,
    customer: null,
    rack: [], // { letter, used }
    built: [], // rack indexes in the answer tray
    patience: 1, // 0..1
    message: "",
    messageKind: "", // "" | "good" | "bad"
    dayStars: 0,
    dayServed: 0,
    totalServed: 0,
  };
}

function startDay(state) {
  state.dayCoins = 0;
  state.dayServed = 0;
  state.hearts = 3;
  state.customerIndex = 0;
  nextCustomer(state);
  state.screen = "play";
}

function nextCustomer(state) {
  const usedKinds = [];
  if (state.order) usedKinds.push(state.order.kind);
  const order = buildOrder(state.rng, usedKinds);
  const who = CUSTOMERS[Math.floor(state.rng() * CUSTOMERS.length)];
  state.order = order;
  state.customer = who;
  state.rack = order.rack.map((letter) => ({ letter: letter, used: false }));
  state.built = [];
  state.patience = 1;
  state.message = "";
  state.messageKind = "";
}

function builtWord(state) {
  return state.built.map((i) => state.rack[i].letter).join("");
}

function pickTile(state, index) {
  if (state.screen !== "play") return;
  const tile = state.rack[index];
  if (!tile || tile.used) return;
  if (state.built.length >= 12) return;
  tile.used = true;
  state.built.push(index);
}

function unpickTile(state, pos) {
  if (state.screen !== "play") return;
  const index = state.built[pos];
  if (index === undefined) return;
  state.rack[index].used = false;
  state.built.splice(pos, 1);
}

function clearBuilt(state) {
  for (const i of state.built) state.rack[i].used = false;
  state.built = [];
}

// Coins: 5 per letter + speed bonus (patience left x 20) + streak bonus.
function coinsFor(state, word) {
  const speed = Math.round(state.patience * 20);
  const streakBonus = state.streak * 3;
  return word.length * 5 + speed + streakBonus;
}

function submitWord(state) {
  if (state.screen !== "play") return;
  const word = builtWord(state);
  if (word.length < 2) {
    state.message = "Too short — spell at least 2 letters.";
    state.messageKind = "bad";
    return;
  }
  if (!isRealWord(word)) {
    state.message = '"' + word.toUpperCase() + '" is not in the shop dictionary.';
    state.messageKind = "bad";
    state.streak = 0;
    clearBuilt(state);
    return;
  }
  if (!satisfiesOrder(word, state.order)) {
    state.message = '"' + word.toUpperCase() + '" is a fine word — but it is not ' + state.order.label + '.';
    state.messageKind = "bad";
    state.streak = 0;
    clearBuilt(state);
    return;
  }
  // Served!
  const earned = coinsFor(state, word);
  state.coins += earned;
  state.dayCoins += earned;
  state.streak += 1;
  state.served += 1;
  state.dayServed += 1;
  state.totalServed += 1;
  if (word.length > state.bestWord.length) state.bestWord = word;
  state.message = PRAISE[Math.floor(state.rng() * PRAISE.length)] + " +" + earned + " coins";
  state.messageKind = "good";
  state.customerIndex += 1;
  if (state.customerIndex >= CUSTOMERS_PER_DAY) {
    finishDay(state);
  } else {
    nextCustomer(state);
    state.message = "";
    state.messageKind = "";
  }
}

function finishDay(state) {
  state.dayStars = state.dayServed === 3 ? 3 : state.dayServed === 2 ? 2 : 1;
  state.screen = "dayEnd";
}

function nextDay(state) {
  if (state.day >= DAYS_PER_GAME) {
    state.screen = "gameOver";
    return;
  }
  state.day += 1;
  startDay(state);
}

// Called every frame with seconds elapsed: drains patience.
function tick(state, dt) {
  if (state.screen !== "play") return;
  state.patience -= dt / PATIENCE_SECONDS;
  if (state.patience <= 0) {
    state.patience = 0;
    state.hearts -= 1;
    state.streak = 0;
    if (state.hearts <= 0) {
      state.screen = "gameOver";
      return;
    }
    const leaver = state.customer.name;
    state.customerIndex += 1;
    if (state.customerIndex >= CUSTOMERS_PER_DAY) {
      finishDay(state);
    } else {
      nextCustomer(state);
    }
    // Set after nextCustomer, which clears the message for the new order.
    state.message = leaver + " got tired of waiting and left!";
    state.messageKind = "bad";
  }
}
