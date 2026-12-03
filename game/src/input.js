// The Letter Shop — input: mouse clicks and keyboard, both play the game.
// Typing a letter picks the first free rack tile with that letter; Enter
// serves the word; Backspace takes the last tile back.
function wireInput(state) {
  $("btn-start").addEventListener("click", () => {
    startDay(state);
    renderAll(state);
  });
  $("btn-nextday").addEventListener("click", () => {
    nextDay(state);
    renderAll(state);
  });
  $("btn-again").addEventListener("click", () => {
    const fresh = newGame((Math.random() * 1e9) | 0);
    Object.assign(state, fresh);
    renderAll(state);
  });
  $("btn-submit").addEventListener("click", () => {
    submitWord(state);
    renderAll(state);
  });
  $("btn-clear").addEventListener("click", () => {
    clearBuilt(state);
    renderPlay(state);
  });

  document.addEventListener("keydown", (e) => {
    if (state.screen === "title" && (e.key === "Enter" || e.key === " ")) {
      startDay(state);
      renderAll(state);
      return;
    }
    if (state.screen === "dayEnd" && e.key === "Enter") {
      nextDay(state);
      renderAll(state);
      return;
    }
    if (state.screen === "gameOver" && e.key === "Enter") {
      const fresh = newGame((Math.random() * 1e9) | 0);
      Object.assign(state, fresh);
      renderAll(state);
      return;
    }
    if (state.screen !== "play") return;
    const key = e.key.toLowerCase();
    if (key === "enter") {
      submitWord(state);
      renderAll(state);
    } else if (key === "backspace") {
      if (state.built.length) unpickTile(state, state.built.length - 1);
      renderPlay(state);
    } else if (key === "escape") {
      clearBuilt(state);
      renderPlay(state);
    } else if (/^[a-z]$/.test(key)) {
      const index = state.rack.findIndex((t) => !t.used && t.letter === key);
      if (index >= 0) {
        pickTile(state, index);
        renderPlay(state);
      }
    }
  });
}
