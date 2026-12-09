import type { EnemyId, QuestionData } from '../types';

export abstract class EnemyBase {
  public id: EnemyId;
  public name: string;
  public title: string;
  public hp: number;
  public maxHp: number;
  public defeated: boolean;
  public imagePath: string;
  public bgImagePath: string;
  public buttonIdlePath: string;
  public buttonActivePath: string;
  public defeatedGifPath: string;

  constructor(
    id: EnemyId,
    name: string,
    title: string,
    imagePath: string,
    bgImagePath: string,
    buttonIdlePath: string,
    buttonActivePath: string,
    defeatedGifPath: string,
    hp: number = 100,
    defeated: boolean = false
  ) {
    this.id = id;
    this.name = name;
    this.title = title;
    this.imagePath = imagePath;
    this.bgImagePath = bgImagePath;
    this.buttonIdlePath = buttonIdlePath;
    this.buttonActivePath = buttonActivePath;
    this.defeatedGifPath = defeatedGifPath;
    this.hp = hp;
    this.maxHp = 100;
    this.defeated = defeated;
  }

  public isDefeated(): boolean {
    return this.defeated || this.hp <= 0;
  }

  public setDefeated(defeat: boolean): void {
    this.defeated = defeat;
    if (defeat) {
      this.hp = 0;
    }
  }

  public resetHp(): void {
    this.hp = 100;
  }

  public decreaseHp(amount: number): void {
    this.hp -= amount;
    if (this.hp <= 0) {
      this.hp = 0;
      this.setDefeated(true);
    }
  }

  public abstract getDescription(): string;
  public abstract generateQuestion(questionIndex: number, constant: number, randomChoice: number): QuestionData;
  public abstract getDialogue(isCorrect: boolean): string;
  public abstract getWinningDialogue(isDefeated: boolean): string;
}
