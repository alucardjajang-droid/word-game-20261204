# The Letter Shop

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/alucardjajang-droid/word-game-20261204/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/alucardjajang-droid/word-game-20261204/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

A small, original word game for the [make.fun word game bounty](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01): **The Letter Shop**. Customers order words. You spell them.

## The twist

Customers never want *any* word — they want the **right** word. Each customer
orders a word with a rule: a meaning ("a word that means HAPPY"), a length,
a starting letter, a double letter, a vowel count, or an ending. **There is
no single right answer** — GLAD, JOY, MERRY all pay for "a word that means
HAPPY". Find *your* word from the letter rack before the customer's patience
runs out. Serve it fast for more coins.

## How to play

1. **Read the order** in the customer's speech bubble (the hint helps).
2. **Spell a word from your rack** — click tiles or type on the keyboard.
3. **Serve it** (Enter or the SERVE button). Any real word that fits the
   order pays: 5 coins per letter + a speed bonus + a streak bonus.

3 customers a day, 3 days, 3 hearts a day. A wrong word or an empty patience
bar costs a heart; lose all three and the shop closes early.

## Play it

Static files under `game/` — no install, no network. Open `game/index.html`
in desktop Chrome (or serve `game/` with any static server). Keyboard + mouse.

## Files

- `game/index.html` — the page and all four screens (title, play, day end, game over)
- `game/style.css` — the warm shop look (deep teal, amber gold, cream paper)
- `game/src/words.js` — the shop dictionary (~240 words, 10 meaning groups)
- `game/src/orders.js` — order generation, constraint checks, seeded RNG
- `game/src/game.js` — state: days, customers, hearts, streaks, coins
- `game/src/render.js` — state → DOM
- `game/src/input.js` — mouse + keyboard
- `game/src/shots.js` — deterministic screenshot scenes (`?shot=start|play|end`)
- `game/src/main.js` — boot + game loop
- `main.ts` — hands the entry in: copies `game/` + `screenshots/` to `/output`
  and writes `/output/dossier.json`

## License

MIT
