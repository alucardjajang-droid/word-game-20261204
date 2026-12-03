// The Letter Shop — screenshot scenes behind ?shot=start|play|end&seed=N.
// Each scene drives the real game forward from a fresh seeded state, so the
// frame is what a short game really looks like and the same seed always
// gives the same frame. The timer is frozen for the shot (patience is set
// by hand) so the frame never depends on wall-clock time.

// Pick the rack tiles spelling `word`, in order.
function spellWord(state, word) {
  for (const ch of word) {
    const index = state.rack.findIndex((t) => !t.used && t.letter === ch);
    if (index < 0) return false;
    pickTile(state, index);
  }
  return true;
}

// Serve the current customer with their target word, fast.
function serveTarget(state) {
  if (!spellWord(state, state.order.target)) return false;
  state.patience = 0.8;
  submitWord(state);
  return true;
}

function applyShot(state, shot) {
  if (shot === "start") {
    // Title / how-to screen, as loaded.
    return;
  }
  if (shot === "play") {
    startDay(state);
    // Build the first three letters of the answer, mid-thought.
    const word = state.order.target;
    spellWord(state, word.slice(0, 3));
    state.patience = 0.62;
    state.message = "";
    renderAll(state);
    renderPatience(state);
    return;
  }
  if (shot === "end") {
    startDay(state);
    // Serve all three customers of day 1, then stop on the day-end screen.
    for (let i = 0; i < CUSTOMERS_PER_DAY; i++) {
      if (state.screen !== "play") break;
      state.patience = 0.85;
      serveTarget(state);
    }
    if (state.screen === "play") finishDay(state);
    renderAll(state);
    return;
  }
}
