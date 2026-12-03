// The Letter Shop — word list.
// Every entry: { w: word, m: meaning group } — `m` is empty for plain words
// that only serve length / letter / ending orders. Meaning groups power the
// "a word that means ..." orders; every other order is checked from the
// word's own letters, so any word in this list can answer it.
const WORD_LIST = [
  // ---- meaning groups (10 words each) ----
  // happy
  { w: "glad", m: "happy" }, { w: "joy", m: "happy" }, { w: "cheer", m: "happy" },
  { w: "smile", m: "happy" }, { w: "merry", m: "happy" }, { w: "jolly", m: "happy" },
  { w: "lucky", m: "happy" }, { w: "sunny", m: "happy" }, { w: "bliss", m: "happy" },
  { w: "delight", m: "happy" },
  // fast
  { w: "quick", m: "fast" }, { w: "swift", m: "fast" }, { w: "rapid", m: "fast" },
  { w: "speedy", m: "fast" }, { w: "dash", m: "fast" }, { w: "zoom", m: "fast" },
  { w: "rush", m: "fast" }, { w: "brisk", m: "fast" }, { w: "fleet", m: "fast" },
  { w: "hasty", m: "fast" },
  // big
  { w: "huge", m: "big" }, { w: "giant", m: "big" }, { w: "large", m: "big" },
  { w: "grand", m: "big" }, { w: "vast", m: "big" }, { w: "enormous", m: "big" },
  { w: "mighty", m: "big" }, { w: "massive", m: "big" }, { w: "hefty", m: "big" },
  { w: "colossal", m: "big" },
  // small
  { w: "tiny", m: "small" }, { w: "little", m: "small" }, { w: "mini", m: "small" },
  { w: "small", m: "small" }, { w: "wee", m: "small" }, { w: "petite", m: "small" },
  { w: "teeny", m: "small" }, { w: "pygmy", m: "small" }, { w: "dwarf", m: "small" },
  { w: "minute", m: "small" },
  // bright
  { w: "shiny", m: "bright" }, { w: "bright", m: "bright" }, { w: "glow", m: "bright" },
  { w: "radiant", m: "bright" }, { w: "vivid", m: "bright" }, { w: "gleam", m: "bright" },
  { w: "sparkle", m: "bright" }, { w: "luminous", m: "bright" }, { w: "brilliant", m: "bright" },
  { w: "glimmer", m: "bright" },
  // cold
  { w: "frost", m: "cold" }, { w: "chill", m: "cold" }, { w: "icy", m: "cold" },
  { w: "frozen", m: "cold" }, { w: "snow", m: "cold" }, { w: "winter", m: "cold" },
  { w: "chilly", m: "cold" }, { w: "frigid", m: "cold" }, { w: "arctic", m: "cold" },
  { w: "glacier", m: "cold" },
  // hot
  { w: "warm", m: "hot" }, { w: "fire", m: "hot" }, { w: "blaze", m: "hot" },
  { w: "burn", m: "hot" }, { w: "heat", m: "hot" }, { w: "scorch", m: "hot" },
  { w: "ember", m: "hot" }, { w: "flame", m: "hot" }, { w: "toast", m: "hot" },
  { w: "boil", m: "hot" },
  // quiet
  { w: "calm", m: "quiet" }, { w: "still", m: "quiet" }, { w: "hush", m: "quiet" },
  { w: "silent", m: "quiet" }, { w: "soft", m: "quiet" }, { w: "mute", m: "quiet" },
  { w: "peace", m: "quiet" }, { w: "serene", m: "quiet" }, { w: "tranquil", m: "quiet" },
  { w: "gentle", m: "quiet" },
  // brave
  { w: "bold", m: "brave" }, { w: "brave", m: "brave" }, { w: "hero", m: "brave" },
  { w: "lion", m: "brave" }, { w: "fearless", m: "brave" }, { w: "valiant", m: "brave" },
  { w: "daring", m: "brave" }, { w: "gallant", m: "brave" }, { w: "sturdy", m: "brave" },
  { w: "noble", m: "brave" },
  // smart
  { w: "wise", m: "smart" }, { w: "clever", m: "smart" }, { w: "smart", m: "smart" },
  { w: "sharp", m: "smart" }, { w: "genius", m: "smart" }, { w: "brainy", m: "smart" },
  { w: "witty", m: "smart" }, { w: "keen", m: "smart" }, { w: "astute", m: "smart" },
  { w: "sage", m: "smart" },
  // ---- plain words (no meaning group) ----
  { w: "apple", m: "" }, { w: "bread", m: "" }, { w: "chair", m: "" },
  { w: "dance", m: "" }, { w: "eagle", m: "" }, { w: "flute", m: "" },
  { w: "grape", m: "" }, { w: "house", m: "" }, { w: "ivory", m: "" },
  { w: "jelly", m: "" }, { w: "kite", m: "" }, { w: "lemon", m: "" },
  { w: "melon", m: "" }, { w: "night", m: "" }, { w: "ocean", m: "" },
  { w: "piano", m: "" }, { w: "queen", m: "" }, { w: "river", m: "" },
  { w: "stone", m: "" }, { w: "tiger", m: "" }, { w: "umbrella", m: "" },
  { w: "violet", m: "" }, { w: "whale", m: "" }, { w: "yarn", m: "" },
  { w: "zebra", m: "" }, { w: "anchor", m: "" }, { w: "bridge", m: "" },
  { w: "candle", m: "" }, { w: "dragon", m: "" }, { w: "engine", m: "" },
  { w: "feather", m: "" }, { w: "garden", m: "" }, { w: "harbor", m: "" },
  { w: "island", m: "" }, { w: "jungle", m: "" }, { w: "kitten", m: "" },
  { w: "lantern", m: "" }, { w: "meadow", m: "" }, { w: "needle", m: "" },
  { w: "orange", m: "" }, { w: "puzzle", m: "" }, { w: "quilt", m: "" },
  { w: "rocket", m: "" }, { w: "saddle", m: "" }, { w: "temple", m: "" },
  { w: "velvet", m: "" }, { w: "window", m: "" }, { w: "yellow", m: "" },
  { w: "zipper", m: "" }, { w: "baker", m: "" }, { w: "cliff", m: "" },
  { w: "drum", m: "" }, { w: "elf", m: "" }, { w: "frog", m: "" },
  { w: "goat", m: "" }, { w: "hill", m: "" }, { w: "ink", m: "" },
  { w: "jam", m: "" }, { w: "king", m: "" }, { w: "lamp", m: "" },
  { w: "moon", m: "" }, { w: "nest", m: "" }, { w: "owl", m: "" },
  { w: "pig", m: "" }, { w: "ring", m: "" }, { w: "sun", m: "" },
  { w: "tree", m: "" }, { w: "urn", m: "" }, { w: "van", m: "" },
  { w: "wolf", m: "" }, { w: "yak", m: "" }, { w: "zip", m: "" },
  { w: "book", m: "" }, { w: "cook", m: "" }, { w: "door", m: "" },
  { w: "egg", m: "" }, { w: "fish", m: "" }, { w: "gem", m: "" },
  { w: "hat", m: "" }, { w: "ice", m: "" }, { w: "jug", m: "" },
  { w: "key", m: "" }, { w: "leaf", m: "" }, { w: "milk", m: "" },
  { w: "nut", m: "" }, { w: "oak", m: "" }, { w: "pen", m: "" },
  { w: "quiz", m: "" }, { w: "rug", m: "" }, { w: "sock", m: "" },
  { w: "tea", m: "" }, { w: "up", m: "" }, { w: "vase", m: "" },
  { w: "web", m: "" }, { w: "box", m: "" }, { w: "cup", m: "" },
  { w: "dog", m: "" }, { w: "ear", m: "" }, { w: "fan", m: "" },
  { w: "gift", m: "" }, { w: "hen", m: "" }, { w: "iron", m: "" },
  { w: "jet", m: "" }, { w: "kite", m: "" }, { w: "log", m: "" },
  { w: "map", m: "" }, { w: "net", m: "" }, { w: "ox", m: "" },
  { w: "pie", m: "" }, { w: "rat", m: "" }, { w: "sea", m: "" },
  { w: "top", m: "" }, { w: "urn", m: "" }, { w: "vet", m: "" },
  { w: "wax", m: "" }, { w: "yew", m: "" }, { w: "zoo", m: "" },
  { w: "running", m: "" }, { w: "jumping", m: "" }, { w: "singing", m: "" },
  { w: "dancing", m: "" }, { w: "cooking", m: "" }, { w: "reading", m: "" },
  { w: "quickly", m: "" }, { w: "softly", m: "" }, { w: "gently", m: "" },
  { w: "bravely", m: "" }, { w: "happily", m: "" }, { w: "slowly", m: "" },
  { w: "singer", m: "" }, { w: "teacher", m: "" }, { w: "farmer", m: "" },
  { w: "baker", m: "" }, { w: "painter", m: "" }, { w: "writer", m: "" },
  { w: "played", m: "" }, { w: "jumped", m: "" }, { w: "walked", m: "" },
  { w: "talked", m: "" }, { w: "looked", m: "" }, { w: "helped", m: "" },
];

// Fast lookup: word -> entry.
const WORD_INDEX = {};
for (const entry of WORD_LIST) WORD_INDEX[entry.w] = entry;

// The meaning groups a customer can ask for.
const MEANING_GROUPS = ["happy", "fast", "big", "small", "bright", "cold", "hot", "quiet", "brave", "smart"];
