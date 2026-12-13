import { pickBossDialogue } from "./bossDialogue";
import type { QuestionData } from '../types';
import { EnemyBase } from './Enemy';

export class Gauss extends EnemyBase {
  constructor(defeated: boolean = false) {
    super(
      'gauss',
      'Carl Gauss',
      'Prince of Mathematicians',
      './assets/GIFS/ENEMY PICS/GAUSS.png',
      './assets/GIFS/GAUSS_BG.png',
      './assets/GIFS/ANIMATED/gauss_button_idle.png',
      './assets/GIFS/ANIMATED/gauss_button.gif',
      './assets/GIFS/ANIMATED/GAUSS_DEFEATED.gif',
      100,
      defeated
    );
  }

  public getDescription(): string {
    return 'I am Carl Gauss, the "Prince of Mathematicians"! A child prodigy who pioneered advancements in number theory, algebra, geometry, and statistics, including modular arithmetic and the Gaussian distribution. My theories also influenced astronomy, geophysics, and electromagnetism!\n\nPrepare for an algebraic challenge, mortal!';
  }

  public generateQuestion(questionIndex: number, constant: number, randomChoice: number): QuestionData {
    let c1 = 0;
    let c2 = 0;
    let c3 = 0;
    let r1 = 0;
    let answer = 0;
    let instruction = '';
    let questionHtml = '';
    let latex = '';

    const index = questionIndex % 5;
    const rand = randomChoice % 3;

    switch (index) {
      case 0:
        switch (rand) {
          case 0:
            c1 = constant * 2 + 1;
            c2 = constant * 3;
            c3 = constant * 10 + (constant % (c1 - 1));
            answer = 4;
            break;
          case 1:
            c1 = constant * 2 + 1;
            c2 = constant * 5;
            c3 = constant * 20 + (constant % (c1 - 1));
            answer = 8;
            break;
          case 2:
          default:
            c1 = constant * 2 + 1;
            c2 = constant * 2;
            c3 = constant * 11 + (constant % (c1 - 1));
            answer = 5;
            break;
        }
        instruction = 'Solve for x:';
        questionHtml = `${c1}x + ${c2} = x + ${c3}`;
        latex = `${c1}x + ${c2} = x + ${c3}`;
        break;

      case 1:
        switch (rand) {
          case 0:
            c1 = constant * 2;
            c2 = constant;
            c3 = constant;
            answer = 1;
            break;
          case 1:
            c1 = constant * 2;
            c2 = constant;
            c3 = constant * 4;
            answer = 4;
            break;
          case 2:
          default:
            c1 = constant * 2;
            c2 = constant * 4;
            c3 = constant * 10;
            answer = -5;
            break;
        }
        instruction = 'Solve for x:';
        questionHtml = `${c1}x - ${c2}x - ${c3} = 0`;
        latex = `${c1}x - ${c2}x - ${c3} = 0`;
        break;

      case 2:
        switch (rand) {
          case 0:
            c1 = constant * 4 + constant * 8;
            c2 = constant * 4 * (constant * 8);
            answer = constant * 4;
            break;
          case 1:
            c1 = constant * 3 + constant * 3;
            c2 = constant * 3 * (constant * 3);
            answer = constant * 3;
            break;
          case 2:
          default:
            c1 = constant * 5 + constant * 7;
            c2 = constant * 5 * (constant * 7);
            answer = constant * 5;
            break;
        }
        instruction = 'The sum of two numbers is given. Find the value of the lower number:';
        questionHtml = `Sum = ${c1}, Product = ${c2}`;
        latex = `\\begin{cases} a + b = ${c1} \\\\ a \\times b = ${c2} \\end{cases} \\quad \\implies \\text{Find } \\min(a,b)`;
        break;

      case 3:
        switch (rand) {
          case 0:
            c1 = constant * 4 - constant * 8;
            c2 = constant * 4 * (constant * 8);
            answer = constant * 4;
            break;
          case 1:
            c1 = constant * 3 - constant * 3;
            c2 = constant * 3 * (constant * 3);
            answer = constant * 3;
            break;
          case 2:
          default:
            c1 = constant * 5 - constant * 7;
            c2 = constant * 5 * (constant * 7);
            answer = constant * 5;
            break;
        }
        instruction = 'The difference between two numbers is given. Find the value of the lower number:';
        questionHtml = `Difference = ${c1}, Product = ${c2}`;
        latex = `\\begin{cases} a - b = ${c1} \\\\ a \\times b = ${c2} \\end{cases} \\quad \\implies \\text{Find } \\min(a,b)`;
        break;

      case 4:
      default:
        switch (rand) {
          case 0:
            c1 = constant * 3;
            c2 = constant * 2;
            c3 = constant;
            r1 = constant * 2;
            answer = 0;
            break;
          case 1:
            c1 = constant * 6;
            c2 = constant * 3;
            c3 = constant;
            r1 = constant * 3;
            answer = 0;
            break;
          case 2:
          default:
            c1 = constant * 18;
            c2 = constant * 9;
            c3 = constant;
            r1 = constant * 9;
            answer = 0;
            break;
        }
        instruction = 'Solve for x in this system of linear equations:';
        questionHtml = `${c1}x + ${c2}y = ${r1}, ${c3}x - y = -1`;
        latex = `\\begin{cases} ${c1}x + ${c2}y = ${r1} \\\\ ${c3}x - y = -1 \\end{cases}`;
        break;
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
      "\"Not bad, but I'll still win!\"",
      "\"Lucky guess? I summed 1 to 100 faster as a boy!\"",
      "\"Correct... but one point is just noise on my bell curve.\"",
      "\"Fine work, but I measured the Earth itself!\"",
      "\"I found Ceres hiding in the sky. I'll find your mistakes too!\"",
    ] : [
      "\"As expected! You're no match for my equations!\"",
      "\"Wrong! Even my elimination method can't save you now.\"",
      "\"That answer sits way out on the tail of my bell curve!\"",
      "\"Wrong! I drew a perfect 17-sided shape. Can you not do this?\"",
      "\"Wrong! I never publish work with a mistake in it.\"",
    ]);
  }

  public getWinningDialogue(isDefeated: boolean): string {
    return isDefeated
      ? "You have proven yourself, but this challenge is far from over."
      : 'Another mind crumbled before mathematical perfection!';
  }
}
