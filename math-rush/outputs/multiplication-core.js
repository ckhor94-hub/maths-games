(function (root) {
  'use strict';
  const DAY = 86400000, MAX = 9;
  const valid = n => Number.isInteger(n) && n >= 1 && n <= 12;
  function key(a, b) {
    if (!valid(a) || !valid(b)) throw new RangeError('Factors must be integers from 1 to 12.');
    return `${Math.min(a, b)}x${Math.max(a, b)}`;
  }
  function tables(value = 'all') {
    if (value === 'all' || value === '' || value == null) return 'all';
    const list = Array.isArray(value) ? value : String(value).split(/[\s,+-]+/).filter(Boolean);
    const numbers = [...new Set(list.map(Number))].sort((a, b) => a - b);
    if (!numbers.length) return 'all';
    numbers.forEach(n => { if (!valid(n) || n > MAX) throw new RangeError('Tables must be integers from 1 to 9.'); });
    return numbers;
  }
  function facts(table = 'all') {
    const chosen = tables(table);
    const selected = chosen === 'all' ? Array.from({ length: MAX - 1 }, (_, i) => i + 2) : chosen;
    const result = new Map();
    selected.forEach(a => {
      for (let b = 1; b <= MAX; b++) {
        const id = key(a, b);
        if (!result.has(id)) result.set(id, { a, b, key: id });
      }
    });
    return [...result.values()];
  }
  function history(attempts = []) {
    const result = new Map();
    attempts.forEach(attempt => {
      const match = /^tables-(guided-)?(\d{1,2})x(\d{1,2})$/.exec(attempt.problemType || '');
      if (!match) return;
      const a = Number(match[2]), b = Number(match[3]);
      if (!valid(a) || !valid(b)) return;
      const id = key(a, b), previous = result.get(id);
      const independent = attempt.isCorrect === true && !match[1];
      const time = Date.parse(attempt.createdAt);
      if (!Number.isFinite(time)) return;
      const day = new Date(time).toISOString().slice(0, 10);
      const streak = independent ? Math.max(1, (previous?.streak || 0) + (previous?.lastSuccessfulDay === day ? 0 : 1)) : 0;
      result.set(id, {
        a, b, key: id, attempts: (previous?.attempts || 0) + 1,
        streak, needsHelp: !independent, time,
        lastSuccessfulDay: independent ? day : previous?.lastSuccessfulDay,
        due: independent ? time + [0, DAY, 3 * DAY, 7 * DAY, 14 * DAY][Math.min(streak, 4)] : time
      });
    });
    return result;
  }
  function choose(pool, summaries, recent = [], review = false, random = Math.random, now = Date.now()) {
    if (!pool.length) throw new RangeError('A practice pool is required.');
    const excluded = new Set(recent.slice(-2));
    let candidates = pool.filter(fact => !excluded.has(fact.key));
    if (!candidates.length) candidates = pool;
    const weights = candidates.map(fact => {
      const item = summaries.get(fact.key);
      return item?.needsHelp ? 9 : !item ? (review ? 2 : 4) : item.due <= now ? 5 : 1;
    });
    let pick = Math.min(0.999999999, Math.max(0, random())) * weights.reduce((a, b) => a + b, 0);
    for (let i = 0; i < candidates.length; i++) {
      pick -= weights[i];
      if (pick < 0) return candidates[i];
    }
    return candidates.at(-1);
  }
  function question(fact, format = 'multiply', random = Math.random) {
    key(fact.a, fact.b);
    if (format === 'mix') format = ['multiply', 'missing', 'divide'][Math.min(2, Math.floor(random() * 3))];
    const { a, b } = fact, product = a * b;
    if (format === 'divide') return { fact, format, prompt: `${product} ÷ ${a} = ?`, expected: b };
    if (format === 'missing') return { fact, format, prompt: `${a} × ? = ${product}`, expected: b };
    return { fact, format: 'multiply', prompt: `${a} × ${b} = ?`, expected: product };
  }
  function strategy(a, b, language = 'en') {
    key(a, b);
    const t = (x, y) => y;
    const group = {
      1: 'One group: the number stays the same.',
      2: `Double ${b}: add ${b} + ${b}.`,
      3: `Find 2 × ${b}, then add another ${b}.`,
      4: `Double ${b}, then double the result again.`,
      5: `Find 10 × ${b} and halve the result.`,
      6: `Add 5 × ${b} and one more group of ${b}.`,
      7: `Split into familiar groups: 5 × ${b} + 2 × ${b}.`,
      8: `Double ${b} three times: ×2 → ×4 → ×8.`,
      9: `Take 10 × ${b} and subtract one group of ${b}.`,
      10: `This is ${b} tens.`,
      11: `Split into 10 × ${b} + ${b}.`,
      12: `Split into 10 × ${b} + 2 × ${b}.`
    };
    return group[a];
  }
  function tableTip(a, language = 'en') {
    if (!valid(a)) throw new RangeError('Table must be an integer from 1 to 12.');
    const t = (x, y) => y;
    return {
      1: 'Times 1 — the number stays the same.',
      2: 'Every answer is a double. All answers are even: 2, 4, 6, 8…',
      3: 'Count on in threes. The digits of every answer add up to a multiple of 3.',
      4: 'Double, then double again. Every other answer from the 2 table.',
      5: 'Answers end in 5 or 0. It is half of ×10.',
      6: 'It is ×5 plus one more group. 6 × an even number ends in that digit: 6 × 4 = 24.',
      7: 'Split it: ×5 + ×2. The tricky ones are 7 × 6, 7 × 7, 7 × 8 — start there.',
      8: 'Double three times. The ones go down: 8, 6, 4, 2, 0.',
      9: '×10 minus one group. Tens go up, ones go down; the digits add up to 9.',
      10: 'Add a zero: 10 × 7 = 70.',
      11: 'Up to 9 the digit repeats: 11, 22, 33… After that, ×10 plus one more group.',
      12: t('×10 + ×2: 12 × 7 = 70 + 14 = 84.', '×10 + ×2: 12 × 7 = 70 + 14 = 84.')
    }[a];
  }
  function hidden(count, level = 'look', random = Math.random) {
    if (level === 'memory') return new Set(Array.from({ length: count }, (_, i) => i));
    if (level !== 'gaps') return new Set();
    const order = shuffle(Array.from({ length: count }, (_, i) => i), random);
    return new Set(order.slice(0, Math.ceil(count / 2)));
  }
  function shuffle(list, random = Math.random) {
    const copy = [...list];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.min(i, Math.floor(random() * (i + 1)));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }
  function answer(value) {
    const text = String(value).trim();
    return /^\d{1,3}$/.test(text) ? Number(text) : null;
  }
  const api = { MAX, key, tables, facts, tableTip, hidden, shuffle, history, choose, question, strategy, answer };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.MathRushMultiplication = api;
})(typeof window === 'undefined' ? globalThis : window);
