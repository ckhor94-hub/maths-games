import assert from 'node:assert/strict';
import { generateQuadratic } from '../src/game/quadratics.ts';

// Independently evaluate each displayed expression at five integer points.
function value(expression, x) {
  const tokens = expression.replaceAll('^2', '**2')
    .replace(/(\d|\))(?=x|\()/g, '$1*')
    .replace(/x(?=\()/g, 'x*')
    .replaceAll('x', `(${x})`);
  assert.match(tokens, /^[0-9+*(). -]+$/);
  return Function(`return (${tokens})`)();
}
const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
for (const boss of ['gauss', 'newton', 'fibonacci']) {
  let squares = 0, difference = 0, algebraic = 0;
  for (let i = 0; i < 1000; i++) {
    const question = generateQuadratic(boss, i % 5);
    const points = [-3, -1, 0, 1, 2];
    const expected = points.map(x => value(question.latex, x));
    const matches = question.options.map(option => points.every((x, k) => value(option, x) === expected[k]));
    assert.equal(question.options.length, 4);
    assert.equal(matches.filter(Boolean).length, 1);
    assert.equal(matches[question.answer], true);
    const c = value(question.latex, 0);
    const a = (value(question.latex, 1) + value(question.latex, -1) - 2 * c) / 2;
    const b = value(question.latex, 1) - a - c;
    if (boss !== 'gauss') {
      const hcf = gcd(gcd(a, b), c);
      if (boss === 'newton') { assert.equal(hcf, 1); assert.equal(a, 1); }
      else assert.ok(hcf > 1);
      const answer = question.options[question.answer];
      if (boss === 'fibonacci') {
        const prefix = Number(answer.match(/^\d+/)?.[0]);
        assert.equal(prefix, hcf);
        if (c === 0) assert.match(answer, /^\d+x\(/);
      }
    }
    if (i % 5 === 2) squares++;
    if ((i % 5 === 4 && boss !== 'fibonacci') || (i % 5 === 3 && boss === 'fibonacci')) { assert.ok(expected[1] === expected[3]); difference++; }
    if (i % 5 === 4 && boss === 'fibonacci') algebraic++;
  }
  console.log(`${boss}: 1000 questions, ${squares} square stages, ${difference} difference stages, ${algebraic} algebraic factor stages`);
}
