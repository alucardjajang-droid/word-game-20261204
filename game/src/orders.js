// The Letter Shop — customer orders.
// An order is a constraint on the word the player must spell. Every order is
// built from a real word in WORD_LIST, so there is always at least one answer
// — but the player may find ANY word that satisfies the constraint, which is
// the whole point: the shop sells words, not one right answer.

// Seeded random (mulberry32) so screenshot scenes are deterministic.
function makeRng(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pick(rng, arr) { return arr[Math.floor(rng() * arr.length)]; }

function shuffle(rng, arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
}

const VOWELS = "aeiou";
const FILLER_LETTERS = "etaoinshrdlcumwfgypbvkjxqz";

function countVowels(word) {
  let n = 0;
  for (const ch of word) if (VOWELS.indexOf(ch) >= 0) n++;
  return n;
}

function hasDoubleLetter(word) {
  for (let i = 1; i < word.length; i++) if (word[i] === word[i - 1]) return true;
  return false;
}

// Every order kind, with its label shown to the player and its checker.
const ORDER_KINDS = [
  {
    kind: "meaning",
    label: (o) => "a word that means " + o.value.toUpperCase(),
    hint: (o) => "Think of something " + o.value + "…",
    test: (word, o) => (WORD_INDEX[word] || {}).m === o.value,
    targets: (rng) => {
      const group = pick(rng, MEANING_GROUPS);
      const words = WORD_LIST.filter((e) => e.m === group);
      return { value: group, target: pick(rng, words).w };
    },
  },
  {
    kind: "length",
    label: (o) => "a word of exactly " + o.value + " letters",
    hint: (o) => "Count the tiles — " + o.value + " letters, no more, no less.",
    test: (word, o) => word.length === o.value,
    targets: (rng) => {
      const len = pick(rng, [4, 5, 5, 6, 6, 7]);
      const words = WORD_LIST.filter((e) => e.w.length === len);
      return { value: len, target: pick(rng, words).w };
    },
  },
  {
    kind: "starts",
    label: (o) => "a word that starts with " + o.value.toUpperCase(),
    hint: (o) => "It begins with " + o.value.toUpperCase() + "…",
    test: (word, o) => word[0] === o.value,
    targets: (rng) => {
      const letter = pick(rng, "bcdfghjklmnpqrstvwxz".split(""));
      const words = WORD_LIST.filter((e) => e.w[0] === letter);
      if (!words.length) return null;
      return { value: letter, target: pick(rng, words).w };
    },
  },
  {
    kind: "double",
    label: (o) => "a word with a DOUBLE letter",
    hint: () => "Two of the same letter, side by side.",
    test: (word) => hasDoubleLetter(word),
    targets: (rng) => {
      const words = WORD_LIST.filter((e) => hasDoubleLetter(e.w));
      return { value: null, target: pick(rng, words).w };
    },
  },
  {
    kind: "vowels",
    label: (o) => "a word with exactly " + o.value + " vowels",
    hint: (o) => "A, E, I, O, U — count " + o.value + " of them.",
    test: (word, o) => countVowels(word) === o.value,
    targets: (rng) => {
      const n = pick(rng, [2, 2, 3, 3]);
      const words = WORD_LIST.filter((e) => countVowels(e.w) === n);
      return { value: n, target: pick(rng, words).w };
    },
  },
  {
    kind: "ends",
    label: (o) => "a word that ends in -" + o.value.toUpperCase(),
    hint: (o) => "It finishes with -" + o.value.toUpperCase() + ".",
    test: (word, o) => word.endsWith(o.value),
    targets: (rng) => {
      const suf = pick(rng, ["ing", "ly", "er", "ed"]);
      const words = WORD_LIST.filter((e) => e.w.endsWith(suf));
      return { value: suf, target: pick(rng, words).w };
    },
  },
];

// Build one order: pick a kind, pick a target word that satisfies it, then
// deal a 9-tile rack from the target's letters plus filler letters.
function buildOrder(rng, usedKinds) {
  const kinds = shuffle(rng, ORDER_KINDS).filter((k) => usedKinds.indexOf(k.kind) < 0);
  for (const kindDef of kinds) {
    const t = kindDef.targets(rng);
    if (!t) continue;
    const target = t.target;
    const letters = target.split("");
    while (letters.length < 9) letters.push(pick(rng, FILLER_LETTERS.split("")));
    return {
      kind: kindDef.kind,
      value: t.value,
      target: target,
      label: kindDef.label({ value: t.value }),
      hint: kindDef.hint({ value: t.value }),
      rack: shuffle(rng, letters),
      test: kindDef.test,
    };
  }
  // Fallback: a plain length order from any word.
  const target = pick(rng, WORD_LIST).w;
  const letters = target.split("");
  while (letters.length < 9) letters.push(pick(rng, FILLER_LETTERS.split("")));
  return {
    kind: "length", value: target.length, target: target,
    label: "a word of exactly " + target.length + " letters",
    hint: "Count the tiles.",
    rack: shuffle(rng, letters),
    test: ORDER_KINDS[1].test,
  };
}

// Is `word` a real word in the shop's dictionary?
function isRealWord(word) { return !!WORD_INDEX[word]; }

// Does `word` satisfy the order?
function satisfiesOrder(word, order) { return order.test(word, order); }
