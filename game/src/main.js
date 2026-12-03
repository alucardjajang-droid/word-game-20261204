// The Letter Shop — boot: one state, one loop.
// The loop ticks patience and repaints only the patience bar every frame;
// full renders happen on input, so the game stays light and readable.
const params = new URLSearchParams(location.search);
const seedParam = Number(params.get("seed") || "20261204");
const state = newGame(seedParam);
wireInput(state);
renderAll(state);

// Screenshot scenes (?shot=start|play|end) drive the real game, then freeze.
const shot = params.get("shot");
if (shot && typeof applyShot === "function") applyShot(state, shot);

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - last) / 1000);
  last = now;
  // Frozen while a screenshot scene is staged: the frame must not depend
  // on wall-clock time.
  if (shot) { requestAnimationFrame(frame); return; }
  const before = state.screen;
  tick(state, dt);
  if (state.screen !== before) renderAll(state);
  else if (state.screen === "play") renderPatience(state);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
