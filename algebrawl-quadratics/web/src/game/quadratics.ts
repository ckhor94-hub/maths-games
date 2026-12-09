import type { EnemyId } from './types';

export interface QuadraticQuestion {
  instruction: string;
  latex: string;
  options: string[];
  answer: number;
}

const rand = (min: number, max: number) => min + Math.floor(Math.random() * (max - min + 1));
const gcd = (a: number, b: number): number => b === 0 ? Math.abs(a) : gcd(b, a % b);
const linear = (a: number, b: number) => `(${a === 1 ? '' : a}x${b < 0 ? '-' : '+'}${Math.abs(b)})`;
const polynomial = (a: number, b: number, c: number) => `${a === 1 ? '' : a}x^2${b === 0 ? '' : `${b < 0 ? '-' : '+'}${Math.abs(b) === 1 ? '' : Math.abs(b)}x`}${c === 0 ? '' : `${c < 0 ? '-' : '+'}${Math.abs(c)}`}`;

/** Builds questions from known integer factors. Distractors change the polynomial, not just its appearance. */
export function generateQuadratic(id: EnemyId, index: number): QuadraticQuestion {
  if (id === 'fibonacci' && index >= 4) {
    const common = rand(2, 6), a = rand(2, 4);
    let b = rand(-7, 7) || 1;
    while (gcd(a, b) !== 1) b = rand(-7, 7) || 1;
    const correct = `${common}x${linear(a, b)}`;
    const options = [correct, ...[1, 2, 3].map(n => `${common}x${linear(a, b + n)}`)];
    for (let i = options.length - 1; i > 0; i--) { const j = rand(0, i); [options[i], options[j]] = [options[j], options[i]]; }
    return { instruction: 'Factorise fully:', latex: polynomial(common * a, common * b, 0), options, answer: options.indexOf(correct) };
  }
  const nonMonic = id !== 'newton' && index >= 3;
  const a = nonMonic ? rand(1, 3) : 1;
  let d = nonMonic ? rand(1, 3) : 1;
  let b = rand(-7, 7) || 1;
  let e = rand(-7, 7) || -1;
  while (gcd(a, b) !== 1) b = rand(-7, 7) || 1;
  while (gcd(d, e) !== 1) e = rand(-7, 7) || -1;
  if (index >= 2 && index % 5 === 2) { d = a; e = b; }
  if ((index >= 4 && index % 5 === 4) || (id === 'fibonacci' && index % 5 === 3)) { d = a; e = -b; }
  const common = id === 'fibonacci' ? rand(2, index >= 3 ? 6 : 3) : 1;
  const A = common * a * d, B = common * (a * e + b * d), C = common * b * e;
  const factor = (u: number, v: number) => `${common === 1 ? '' : common}${linear(a, u)}${linear(d, v)}`;
  const correct = id === 'gauss' ? polynomial(A, B, C) : factor(b, e);
  const prompt = id === 'gauss' ? `${linear(a, b)}${linear(d, e)}` : polynomial(A, B, C);
  const options = [correct];
  let offset = 1;
  while (options.length < 4) {
    const candidate = id === 'gauss' ? polynomial(A, B + offset, C) : factor(b + offset, e);
    if (!options.includes(candidate)) options.push(candidate);
    offset++;
  }
  for (let i = options.length - 1; i > 0; i--) { const j = rand(0, i); [options[i], options[j]] = [options[j], options[i]]; }
  return { instruction: id === 'gauss' ? 'Expand and simplify:' : id === 'fibonacci' ? 'Factorise fully:' : 'Factorise:', latex: prompt, options, answer: options.indexOf(correct) };
}
