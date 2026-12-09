// LLL Algebra prototype level loader.
// Imports the ORIGINAL level data untouched from ../levels.js, fetches one
// custom topic set from topics/<slug>.json (?topic=<slug>, default
// linear-equations), and re-exports the merged data in exactly the shape
// the original index.html module expects, plus CUSTOM_TOPIC / CUSTOM_LINK.
// Custom levels become their own topic ("custom-<slug>") appended after the
// 13 built-in topics, so every original feature (home cards, level select,
// daily challenge, mixed review, endless, tricky spots, achievements,
// hints, "Show me" replay, stars, sounds) keeps working and can include them.

import {
  LEVELS as ORIGINAL_LEVELS,
  ACHIEVEMENTS as ORIGINAL_ACHIEVEMENTS,
  TIER_TIPS
} from "../levels.js";

const params = new URLSearchParams(location.search);
const rawSlug = (params.get("topic") || "").toLowerCase();
const slug = /^[a-z0-9][a-z0-9-]{0,63}$/.test(rawSlug) ? rawSlug : "linear-equations";
const rawDifficulty = params.get("difficulty");
const difficulty = ["auto", "easy", "medium", "hard"].includes(rawDifficulty)
  ? rawDifficulty
  : "auto";

// requested = a student link (?topic=... was given). Without it the
// prototype opens on the normal home screen with the custom card added.
const CUSTOM_LINK = { requested: params.has("topic"), slug, difficulty };

let CUSTOM_TOPIC = null;
let customLevels = [];

function isValidLevel(lv) {
  return lv && typeof lv.id === "string" && typeof lv.equation === "string"
    && ["easy", "medium", "hard"].includes(lv.difficulty)
    && Array.isArray(lv.steps) && lv.steps.length > 0
    && lv.steps.every(s => s && typeof s.action === "string"
        && (typeof s.value === "number" || typeof s.value === "string")
        && typeof s.result === "string"
        && (s.wrong === undefined
            || (Array.isArray(s.wrong) && s.wrong.length === 3
                && new Set(s.wrong).size === 3 && !s.wrong.includes(s.value))))
    && Array.isArray(lv.hints) && lv.hints.length === lv.steps.length
    && typeof lv.explanation === "string" && lv.explanation.length > 0;
}

try {
  const res = await fetch(new URL(`./topics/${slug}.json`, import.meta.url), { cache: "no-cache" });
  if (!res.ok) throw new Error(`topic fetch ${res.status}`);
  const doc = await res.json();
  if (!doc || doc.slug !== slug || !Array.isArray(doc.levels) || !doc.levels.length
      || !doc.levels.every(isValidLevel)) {
    throw new Error("topic file failed validation");
  }
  const key = `custom-${slug}`;
  customLevels = doc.levels.map(lv => ({
    id: lv.id,
    topic: key,
    equation: lv.equation,
    answer: lv.answer,
    difficulty: lv.difficulty,
    type: lv.type || "custom",
    basePoints: typeof lv.basePoints === "number" ? lv.basePoints : 10,
    steps: lv.steps,
    // Engine expects per-language objects; custom topics are English-only,
    // so ja falls back to the same English text rather than blank hints.
    hints: { en: lv.hints, ja: lv.hints },
    explanation: { en: lv.explanation, ja: lv.explanation }
  }));
  CUSTOM_TOPIC = {
    key,
    slug,
    title: doc.title || slug,
    description: doc.description || "",
    sample: doc.sample || customLevels[0].equation,
    tutorialBody: doc.tutorialBody || doc.description || "",
    tutorialTips: Array.isArray(doc.tutorialTips) ? doc.tutorialTips.slice(0, 3) : [],
    status: doc.status || ""
  };
} catch (e) {
  // Unknown/broken topic: fall back to the untouched original game.
  // app-proto-v1.js shows a banner when a student link asked for a topic
  // that did not load, so the failure is honest, never silent.
  CUSTOM_TOPIC = null;
  customLevels = [];
}

const LEVELS = [...ORIGINAL_LEVELS, ...customLevels];

const LEVELS_BY_TOPIC_AND_DIFFICULTY = LEVELS.reduce((acc, lvl) => {
  acc[lvl.topic] = acc[lvl.topic] || {};
  (acc[lvl.topic][lvl.difficulty] = acc[lvl.topic][lvl.difficulty] || []).push(lvl);
  return acc;
}, {});

const customAchievements = CUSTOM_TOPIC ? [
  {
    id: `${CUSTOM_TOPIC.key}_warmup`, group: CUSTOM_TOPIC.key, topic: CUSTOM_TOPIC.key, kind: "warmup",
    name: { en: `${CUSTOM_TOPIC.title} Warm-up`, ja: `${CUSTOM_TOPIC.title} Warm-up` },
    desc: { en: `Clear every Easy level in ${CUSTOM_TOPIC.title}`, ja: `Clear every Easy level in ${CUSTOM_TOPIC.title}` }
  },
  {
    id: `${CUSTOM_TOPIC.key}_master`, group: CUSTOM_TOPIC.key, topic: CUSTOM_TOPIC.key, kind: "master",
    name: { en: `${CUSTOM_TOPIC.title} Master`, ja: `${CUSTOM_TOPIC.title} Master` },
    desc: { en: `Clear every level in ${CUSTOM_TOPIC.title}`, ja: `Clear every level in ${CUSTOM_TOPIC.title}` }
  },
  {
    id: `${CUSTOM_TOPIC.key}_perfect`, group: CUSTOM_TOPIC.key, topic: CUSTOM_TOPIC.key, kind: "perfect",
    name: { en: `${CUSTOM_TOPIC.title} Perfectionist`, ja: `${CUSTOM_TOPIC.title} Perfectionist` },
    desc: { en: `Earn every star in ${CUSTOM_TOPIC.title}`, ja: `Earn every star in ${CUSTOM_TOPIC.title}` }
  }
] : [];

const ACHIEVEMENTS = [...ORIGINAL_ACHIEVEMENTS, ...customAchievements];

export { LEVELS, LEVELS_BY_TOPIC_AND_DIFFICULTY, ACHIEVEMENTS, TIER_TIPS, CUSTOM_TOPIC, CUSTOM_LINK };
