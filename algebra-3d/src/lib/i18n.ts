// English only. Solver text is written inline as T('english', 'english') for historical
// reasons; both arguments are English and T always returns the first. UI text lives in UI below.

export type Lang = 'es' | 'en';

export const LANGS: { id: Lang; label: string; locale: string }[] = [
  { id: 'es', label: 'English', locale: 'en-AU' },
  { id: 'en', label: 'English', locale: 'en-AU' },
];

export const DEFAULT_LANG: Lang = 'en';

let current: Lang = DEFAULT_LANG;

export function setLang(l: Lang) {
  current = l;
}
export function getLang(): Lang {
  return current;
}

/** Pick the English string. */
export function T(en: string, es: string): string {
  return en;
}

const KEY = 'algebra3d.lang';

export function loadLang(): Lang {
  // English only: ignore any ?lang= parameter or previously saved language.
  return 'en';
}

export function saveLang(l: Lang) {
  try {
    localStorage.setItem(KEY, l);
  } catch {
    /* ignore */
  }
}

const en = {
  tagline: 'Type an equation. Watch it get solved, step by step.',
  placeholder: 'e.g. y = x + 2   ·   x^3 + 3x^2 = 0   ·   x + 2 = y; 3x - 2y = 2',
  equation: 'Equation',
  solve: 'Solve ▶',
  camStep: 'Camera for this step',
  front: 'Front',
  top: 'Top',
  side: 'Side',
  frontTitle: 'Front view',
  topTitle: 'Top view',
  sideTitle: 'Side view',
  spin: 'Spin around',
  helpTitle: 'Controls help',
  helpHead: 'Move around like in a game',
  helpMouse: ['drag', 'rotate', 'right-drag', 'pan', 'wheel', 'zoom'],
  helpWalk: 'walk',
  helpTurn: 'turn',
  helpUpDown: 'up/down',
  helpZoom: 'zoom',
  helpSteps: 'previous / next step',
  helpPlay: 'play',
  helpFinal: 'final view',
  negative: 'negative',
  errTitle: "Hmm, I couldn't read that",
  errHint: 'Try something like',
  or: 'or',
  step: 'Step',
  prev: 'Previous step',
  next: 'Next step',
  start: '⏮ Start',
  play: '⏵ Play',
  pause: '⏸ Pause',
  final: 'Final view ⏭',
  answer: 'Answer:',
  language: 'Language',
  favorites: 'Favourites',
  examples: 'Examples',
  emptyFavs: 'Tap ☆ on any formula to pin it here.',
  generating: 'Generating more…',
  star: 'Pin to favourites',
  unstar: 'Remove from favourites',
  mine: 'Mine',
  showExamples: 'Examples',
  helpGuide: 'Help',
  learnMode: 'Learn',
  expandInput: 'Expand formula and examples',
  expandStage: 'Expand 3D view',
  expandSteps: 'Expand steps',
  closeExpanded: 'Close',
  skipToSteps: 'Skip to the step explanation',
  skipToEquation: 'Skip to the equation box',
  stepsRegion: 'Solution step',
  stepsNav: 'Steps of the solution',
  cameraGroup: '3D camera controls',
  viewLabel: '3D view',
  viewHint: 'With focus here, use W A S D to walk, Q and E to turn, R and F to go up or down, plus and minus to zoom. The same scene is described in text below.',
  sceneDescription: 'What the 3D scene shows',
  equationHint: 'Use x and y, ^ for powers, and ; to separate equations in a system.',
  legend: 'Block colors',
  favorite: 'Favourite',
  examplesRegion: 'Example formulas',
  solverTitle: '3D solver',
  spokenAnswer: 'Final answer',
  helpFocus: 'Focus the 3D view first (click it or press Tab) for these keys.',
  mathLabel: 'Maths',
  closeHelp: 'Close help',
  striped: 'striped',
  levels: {
    Line: 'Line',
    Balance: 'Balance',
    Brackets: 'Brackets',
    'Square root': 'Square root',
    Rectangle: 'Rectangle',
    Factor: 'Factor',
    Formula: 'Quadratic formula',
    Box: 'Box',
    Parabola: 'Parabola',
    'Isolate y': 'Isolate y',
    Circle: 'Circle',
    '3D': '3D',
    System: 'System',
  } as Record<string, string>,
};

const es: typeof en = {
  tagline: 'Type an equation. Watch it get solved, step by step.',
  placeholder: 'e.g. y = x + 2   ·   x^3 + 3x^2 = 0   ·   x + 2 = y; 3x - 2y = 2',
  equation: 'Equation',
  solve: 'Solve ▶',
  camStep: 'Camera for this step',
  front: 'Front',
  top: 'Top',
  side: 'Side',
  frontTitle: 'Front view',
  topTitle: 'Top view',
  sideTitle: 'Side view',
  spin: 'Spin around',
  helpTitle: 'Controls help',
  helpHead: 'Move around like in a game',
  helpMouse: ['drag', 'rotate', 'right-drag', 'pan', 'wheel', 'zoom'],
  helpWalk: 'walk',
  helpTurn: 'turn',
  helpUpDown: 'up/down',
  helpZoom: 'zoom',
  helpSteps: 'previous / next step',
  helpPlay: 'play',
  helpFinal: 'final view',
  negative: 'negative',
  errTitle: "Hmm, I couldn't read that",
  errHint: 'Try something like',
  or: 'or',
  step: 'Step',
  prev: 'Previous step',
  next: 'Next step',
  start: '⏮ Start',
  play: '⏵ Play',
  pause: '⏸ Pause',
  final: 'Final view ⏭',
  answer: 'Answer:',
  language: 'Language',
  favorites: 'Favourites',
  examples: 'Examples',
  emptyFavs: 'Tap ☆ on any formula to pin it here.',
  generating: 'Generating more…',
  star: 'Pin to favourites',
  unstar: 'Remove from favourites',
  mine: 'Mine',
  showExamples: 'Examples',
  helpGuide: 'Help',
  learnMode: 'Learn',
  expandInput: 'Expand formula and examples',
  expandStage: 'Expand 3D view',
  expandSteps: 'Expand steps',
  closeExpanded: 'Close',
  skipToSteps: 'Skip to the step explanation',
  skipToEquation: 'Skip to the equation box',
  stepsRegion: 'Solution step',
  stepsNav: 'Steps of the solution',
  cameraGroup: '3D camera controls',
  viewLabel: '3D view',
  viewHint: 'With focus here, use W A S D to walk, Q and E to turn, R and F to go up or down, plus and minus to zoom. The same scene is described in text below.',
  sceneDescription: 'What the 3D scene shows',
  equationHint: 'Use x and y, ^ for powers, and ; to separate equations in a system.',
  legend: 'Block colors',
  favorite: 'Favourite',
  examplesRegion: 'Example formulas',
  solverTitle: '3D solver',
  spokenAnswer: 'Final answer',
  helpFocus: 'Focus the 3D view first (click it or press Tab) for these keys.',
  mathLabel: 'Maths',
  closeHelp: 'Close help',
  striped: 'striped',
  levels: {
    Line: 'Line',
    Balance: 'Balance',
    Brackets: 'Brackets',
    'Square root': 'Square root',
    Rectangle: 'Rectangle',
    Factor: 'Factor',
    Formula: 'Quadratic formula',
    Box: 'Box',
    Parabola: 'Parabola',
    'Isolate y': 'Isolate y',
    Circle: 'Circle',
    '3D': '3D',
    System: 'System',
  },
};

export const UI: Record<Lang, typeof en> = { en, es };
