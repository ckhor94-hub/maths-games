import { pickBossDialogue } from "./bossDialogue";
import type { QuestionData } from '../types';
import { EnemyBase } from './Enemy';

export class Fibonacci extends EnemyBase {
  constructor(defeated: boolean = false) {
    super(
      'fibonacci',
      'Fibonacci',
      'Father of Western Mathematics',
      './assets/GIFS/ENEMY PICS/FIBONACCI.png',
      './assets/GIFS/FIBONACCI_BG.png',
      './assets/GIFS/ANIMATED/fibonacci_button_idle.png',
      './assets/GIFS/ANIMATED/fibonacci_button.gif',
      './assets/GIFS/ANIMATED/FIBONACCI_DEFEATED.gif',
      100,
      defeated
    );
  }

  public getDescription(): string {
    return 'I am Fibonacci, the "Father of Western Mathematics"!\n\nFamous for my Fibonacci sequence, which revolutionized number theory and influenced art, geometry, and nature.\nAuthor of Liber Abaci (Book of the Abacus), introducing Hindu-Arabic numerals to Europe!\n\nI see patterns in your failure. Prepare to be defeated!';
  }

  private generateFib(n: number): number[] {
    const fib = [0, 1];
    for (let i = 2; i <= Math.max(n + 2, 15); i++) {
      fib[i] = fib[i - 1] + fib[i - 2];
    }
    return fib;
  }

  public generateQuestion(questionIndex: number, constant: number): QuestionData {
    // Ensure constant is at least 4 for safe indexing
    const c = Math.max(constant, 4);
    const fib = this.generateFib(c + 5);

    let answer = 0;
    let instruction = '';
    let questionHtml = '';
    let latex = '';

    const index = questionIndex % 5;

    switch (index) {
      case 0: {
        const prev1 = fib[c - 3];
        const prev2 = fib[c - 2];
        answer = fib[c - 1];
        instruction = 'What is the next number in this sequence?';
        questionHtml = `${prev1}, ${prev2}, ?`;
        latex = `${prev1}, \\; ${prev2}, \\; \\underline{\\quad}`;
        break;
      }

      case 1: {
        const c1 = c * 2;
        const c2 = c * c;
        answer = c;
        instruction = 'Solve for x in the quadratic equation:';
        questionHtml = `x² - ${c1}x + ${c2} = 0`;
        latex = `x^2 - ${c1}x + ${c2} = 0`;
        break;
      }

      case 2: {
        answer = fib[c - 1];
        instruction = `What number is in position #${c} in the Fibonacci sequence (where 1st = 0, 2nd = 1, 3rd = 1...)?`;
        questionHtml = `Position ${c} = ?`;
        latex = `F_{${c}} = \\; ? \\quad (\\text{where } F_1 = 0, F_2 = 1, F_3 = 1, \\dots)`;
        break;
      }

      case 3: {
        const targetVal = fib[c - 1];
        answer = c;
        instruction = `What position is the number ${targetVal} in the Fibonacci sequence (where 1st = 0, 2nd = 1...)?`;
        questionHtml = `Value ${targetVal} is at position: ?`;
        latex = `F_n = ${targetVal} \\implies n = \\; ?`;
        break;
      }

      case 4:
      default: {
        let sum = 0;
        for (let i = 0; i < c; i++) {
          sum += fib[i];
        }
        answer = sum;
        instruction = `What is the sum of the first ${c} numbers in the Fibonacci sequence?`;
        questionHtml = `Sum of first ${c} terms = ?`;
        latex = `\\sum_{i=1}^{${c}} F_i = \\; ? \\quad (F_1 = 0, F_2 = 1, \\dots)`;
        break;
      }
    }

    return {
      instruction,
      questionHtml,
      latex,
      answer,
    };
  }

  public getDialogue(isCorrect: boolean): string {
    return pickBossDialogue(isCorrect ? [
      "\"You've solved the puzzle with finesse\"",
      "\"Correct! Your skill grows like my rabbits: 1, 1, 2, 3, 5...\"",
      "\"A golden answer, almost as fine as the golden ratio.\"",
      "\"Well done. You add up as neatly as my sequence.\"",
      "\"Correct! You'd have made a fine merchant in Pisa.\"",
    ] : [
      "\"Feel the force of my wrath!\"",
      "\"Wrong! Even the Leaning Tower stands straighter than that!\"",
      "\"Wrong! That answer is far from golden.\"",
      "\"Your answer is spiralling out of control!\"",
      "\"1, 1, 2, 3, 5, 8... and you still missed it!\"",
    ]);
  }

  public getWinningDialogue(isDefeated: boolean): string {
    return isDefeated
      ? "You've defeated me. May your brilliance shine brighter as you continue!"
      : 'The golden spiral closes in on you!';
  }
}
