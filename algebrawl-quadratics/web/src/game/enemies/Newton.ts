import { pickBossDialogue } from "./bossDialogue";
import type { QuestionData } from '../types';
import { EnemyBase } from './Enemy';

export class Newton extends EnemyBase {
  constructor(defeated: boolean = false) {
    super(
      'newton',
      'Isaac Newton',
      'Father of Modern Physics',
      './assets/GIFS/ENEMY PICS/NEWTON.png',
      './assets/GIFS/NEWTON_BG.png',
      './assets/GIFS/ANIMATED/newton_button_idle.png',
      './assets/GIFS/ANIMATED/newton_button.gif',
      './assets/GIFS/ANIMATED/NEWTON_DEFEATED.gif',
      100,
      defeated
    );
  }

  public getDescription(): string {
    return 'I am Isaac Newton, master of calculus, gravity, and the laws of motion!\n\nPioneer of classical mechanics, optics, and mathematical principles of natural philosophy.\n\nPrepare to feel the gravitational pull of defeat!';
  }

  public generateQuestion(questionIndex: number, constant: number, randomChoice: number): QuestionData {
    let c1 = 0;
    let c2 = 0;
    let c3 = 0;
    let c4 = 0;
    let answer = 0;
    let instruction = '';
    let questionHtml = '';
    let latex = '';

    const index = questionIndex % 5;
    const rand = randomChoice % 3;

    switch (index) {
      case 0:
        c1 = constant * constant;
        answer = constant;
        instruction = 'Difference of Squares: What is the missing number in the blank?';
        questionHtml = `x² - ${c1} = (x - _) (x + _)`;
        latex = `x^2 - ${c1} = (x - \\underline{\\quad})(x + \\underline{\\quad})`;
        break;

      case 1:
        switch (rand) {
          case 0:
            c1 = 2;
            c2 = constant;
            answer = constant;
            break;
          case 1:
            c1 = 3;
            c2 = constant * constant;
            answer = constant;
            break;
          case 2:
          default:
            c1 = 4;
            c2 = constant * constant * constant;
            answer = constant;
            break;
        }
        instruction = 'Solve for x (where x ≠ 0):';
        questionHtml = `x<sup>${c1}</sup> - ${c2}x = 0`;
        latex = `x^{${c1}} - ${c2}x = 0 \\quad (x \\neq 0)`;
        break;

      case 2:
        c1 = constant * 2;
        c2 = constant * 3;
        c3 = constant - 10;
        c4 = constant - 15;
        answer = c1 * c4 - c2 * c3;
        instruction = 'Find the determinant of the 2×2 matrix:';
        questionHtml = `| ${c1}  ${c2} | / | ${c3}  ${c4} |`;
        latex = `\\det \\begin{pmatrix} ${c1} & ${c2} \\\\ ${c3} & ${c4} \\end{pmatrix}`;
        break;

      case 3:
        switch (rand) {
          case 0:
            c1 = constant * 4;
            c2 = constant * 8;
            break;
          case 1:
            c1 = constant * 2;
            c2 = constant * 3;
            break;
          case 2:
          default:
            c1 = constant * 5;
            c2 = constant * 6;
            break;
        }
        answer = c1 * c2;
        instruction = 'Find the force (F = ma), in newtons:';
        questionHtml = `Mass = ${c1} kg, Acceleration = ${c2} m/s²`;
        latex = `m = ${c1}\\,\\text{kg}, \\; a = ${c2}\\,\\text{m/s}^2 \\implies F = ma`;
        break;

      case 4:
      default:
        switch (rand) {
          case 0:
            c1 = constant * 3;
            c2 = constant * 4;
            c3 = constant * 5;
            break;
          case 1:
            c1 = constant * 6;
            c2 = constant * 3;
            c3 = constant;
            break;
          case 2:
          default:
            c1 = constant * 18;
            c2 = constant * 9;
            c3 = constant * 2;
            break;
        }
        answer = c2 + c1 * c3;
        instruction = 'Kinematics: Using v = u + at, find the final velocity (v):';
        questionHtml = `Initial velocity (u) = ${c2} m/s, Acceleration (a) = ${c1} m/s², Time (t) = ${c3} s`;
        latex = `u = ${c2}\\,\\text{m/s}, \\, a = ${c1}\\,\\text{m/s}^2, \\, t = ${c3}\\,\\text{s} \\implies v = u + at`;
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
      "\"Ah, a clever mind! Well done!\"",
      "\"You must be standing on the shoulders of giants.\"",
      "\"Correct. Even my apple didn't fall that neatly!\"",
      "\"Correct, but my first law says I keep on moving!\"",
      "\"Impressive. That answer belongs in my Principia.\"",
    ] : [
      "\"Another mistake. Your defeat is only a matter of time.\"",
      "\"For every answer, an equal and opposite mistake!\"",
      "\"Wrong! Gravity is pulling your score back down.\"",
      "\"I invented calculus, and you got that wrong?\"",
      "\"Even my prism can't make that answer shine.\"",
    ]);
  }

  public getWinningDialogue(isDefeated: boolean): string {
    return isDefeated
      ? 'You may have bested me, but your journey is far from over!'
      : 'Laws of nature cannot be overcome by trivial attempts!';
  }
}
