import { useEffect, useRef } from 'preact/hooks';
import type { Lang } from '../lib/i18n';
import { pretty } from '../lib/generate';

interface Kind {
  title: string;
  what: string;
  how: string;
  examples: string[];
}

interface Content {
  title: string;
  intro: string;
  close: string;
  tryIt: string;
  sections: {
    typing: { title: string; rows: [string, string][] };
    kinds: { title: string; items: Kind[] };
    steps: { title: string; rows: [string, string][] };
    camera: { title: string; rows: [string, string][] };
    examples: { title: string; rows: string[] };
    colors: { title: string; rows: [string, string, string][] };
    trouble: { title: string; rows: [string, string][] };
  };
}

const KINDS_EN: Kind[] = [
  { title: 'Linear equations', what: 'One unknown x, no powers.', how: 'Balance scale with blocks: add or take away the same thing on both sides, cancel zero pairs, split into equal groups. Then check the answer and see it as two lines crossing.', examples: ['2x + 3 = 7', '3x - 4 = x + 6', '2(x - 1) = x + 4', 'x/2 + 1 = 4'] },
  { title: 'x² = number (or x³)', what: 'Only one power of x and numbers.', how: 'Isolate x² on the balance, then take the square root (± two answers) or cube root.', examples: ['x^2 = 9', '2x^2 = 50', 'x^3 = 8'] },
  { title: 'Quadratic equations', what: 'ax² + bx + c = 0.', how: 'Blocks are arranged into a rectangle whose sides are the factors; or "find two numbers"; or the quadratic formula with the discriminant Δ. Roots are shown on the parabola.', examples: ['x^2 + 5x + 6 = 0', 'x^2 - 5x + 6 = 0', 'x^2 + x - 1 = 0', 'x^2 + 1 = 0'] },
  { title: 'Cubic and higher', what: 'x³, x⁴…', how: 'Common factor (stacked into a 3D box), trying small numbers, dividing out factors, and reading any remaining roots from the graph.', examples: ['x^3 + 3x^2 = 0', 'x^3 + 5x^2 + 6x = 0', 'x^3 - 6x^2 + 11x - 6 = 0', 'x^4 - 5x^2 + 4 = 0'] },
  { title: 'Lines y = mx + b', what: 'A function of x.', how: 'Table of values, y-intercept, gradient as rise-over-run arrows, drawing the line, and where it crosses the x-axis.', examples: ['y = x + 2', 'y = -2x + 3', 'y = (1/2)x - 1'] },
  { title: 'Parabolas and other functions', what: 'y = (anything with x).', how: 'Table of values, vertex and axis of symmetry, intercepts, roots. Also works with sqrt, sin, cos, abs…', examples: ['y = x^2 - 4x + 3', 'y = x^3 - x', 'y = sin(x)', 'x^2 - 4'] },
  { title: 'Equations with x and y', what: 'Like ax + by = c.', how: 'Isolate y with the balance, then graph it. Circles are recognised (centre and radius, completing the square); other curves are drawn point by point.', examples: ['2x + 3y = 6', 'x^2 + y^2 = 25', '(x - 1)^2 + (y + 2)^2 = 9'] },
  { title: 'Systems of equations', what: 'Up to 10 equations in x and y separated by ";".', how: 'Each one is graphed, then solved by substitution step by step (two circles are subtracted first). The final view shows every graph and all intersections; red points satisfy all the equations.', examples: ['x + 2 = y; 3x - 2y = 2', 'y = x^2 - 4; y = 2x - 1', 'x^2 + y^2 = 25; y = x + 1', 'y = x^2; y = 2 - x^2; y = x'] },
  { title: '3D surfaces', what: 'z = (something with x and y).', how: 'Slices at y = 0 and x = 0 are drawn first, then the whole surface rises out of the floor.', examples: ['z = x^2 - y^2', 'z = x^2 + y^2', 'z = sin(x) + cos(y)'] },
  { title: 'Hard equations', what: 'Mixing functions, e.g. sqrt(x) = 3 − x.', how: 'Each side is drawn as a graph; the solutions are where they meet, found numerically.', examples: ['sqrt(x) = 3 - x', 'sin(x) = x/2'] },
];

const KINDS_ES: Kind[] = [
  { title: 'Linear equations', what: 'One unknown x, no powers.', how: 'Balance scale with blocks: add or take away the same thing on both sides, cancel zero pairs, split into equal groups. Then check the answer and see it as two lines crossing.', examples: ['2x + 3 = 7', '3x - 4 = x + 6', '2(x - 1) = x + 4', 'x/2 + 1 = 4'] },
  { title: 'x² = number (or x³)', what: 'Only one power of x and numbers.', how: 'Isolate x² on the balance, then take the square root (± two answers) or cube root.', examples: ['x^2 = 9', '2x^2 = 50', 'x^3 = 8'] },
  { title: 'Quadratic equations', what: 'ax² + bx + c = 0.', how: 'Blocks are arranged into a rectangle whose sides are the factors; or "find two numbers"; or the quadratic formula with the discriminant Δ. Roots are shown on the parabola.', examples: ['x^2 + 5x + 6 = 0', 'x^2 - 5x + 6 = 0', 'x^2 + x - 1 = 0', 'x^2 + 1 = 0'] },
  { title: 'Cubic and higher', what: 'x³, x⁴…', how: 'Common factor (stacked into a 3D box), trying small numbers, dividing out factors, and reading any remaining roots from the graph.', examples: ['x^3 + 3x^2 = 0', 'x^3 + 5x^2 + 6x = 0', 'x^3 - 6x^2 + 11x - 6 = 0', 'x^4 - 5x^2 + 4 = 0'] },
  { title: 'Lines y = mx + b', what: 'A function of x.', how: 'Table of values, y-intercept, gradient as rise-over-run arrows, drawing the line, and where it crosses the x-axis.', examples: ['y = x + 2', 'y = -2x + 3', 'y = (1/2)x - 1'] },
  { title: 'Parabolas and other functions', what: 'y = (anything with x).', how: 'Table of values, vertex and axis of symmetry, intercepts, roots. Also works with sqrt, sin, cos, abs…', examples: ['y = x^2 - 4x + 3', 'y = x^3 - x', 'y = sin(x)', 'x^2 - 4'] },
  { title: 'Equations with x and y', what: 'Like ax + by = c.', how: 'Isolate y with the balance, then graph it. Circles are recognised (centre and radius, completing the square); other curves are drawn point by point.', examples: ['2x + 3y = 6', 'x^2 + y^2 = 25', '(x - 1)^2 + (y + 2)^2 = 9'] },
  { title: 'Systems of equations', what: 'Up to 10 equations in x and y separated by ";".', how: 'Each one is graphed, then solved by substitution step by step (two circles are subtracted first). The final view shows every graph and all intersections; red points satisfy all the equations.', examples: ['x + 2 = y; 3x - 2y = 2', 'y = x^2 - 4; y = 2x - 1', 'x^2 + y^2 = 25; y = x + 1', 'y = x^2; y = 2 - x^2; y = x'] },
  { title: '3D surfaces', what: 'z = (something with x and y).', how: 'Slices at y = 0 and x = 0 are drawn first, then the whole surface rises out of the floor.', examples: ['z = x^2 - y^2', 'z = x^2 + y^2', 'z = sin(x) + cos(y)'] },
  { title: 'Hard equations', what: 'Mixing functions, e.g. sqrt(x) = 3 − x.', how: 'Each side is drawn as a graph; the solutions are where they meet, found numerically.', examples: ['sqrt(x) = 3 - x', 'sin(x) = x/2'] },
];

const CONTENT: Record<Lang, Content> = {
  en: {
    title: 'How to use Algebra 3D',
    intro: 'Type an equation or a function, press Solve, and walk through the solution step by step. Every step has its own 3D scene you can move around in.',
    close: 'Close',
    tryIt: 'Try:',
    sections: {
      typing: {
        title: 'Typing maths',
        rows: [
          ['2x, 3(x+1), x(x−2)', 'Multiplication can be written without ×'],
          ['x^2  or  x²', 'Powers: ^ or the ² ³ keys'],
          ['x/2, (1/3)x', 'Fractions; use brackets for fractional gradients'],
          ['sqrt(x), abs(x), sin, cos, tan, ln, log, exp, pi', 'Functions and constants'],
          ['x + 2 = y; 3x − 2y = 2', 'Several equations (a system): separate with ";" (up to 10)'],
          ['x^2 − 4', 'No "=" means y = that expression'],
          ['z = x^2 − y^2', 'z only for 3D surfaces'],
        ],
      },
      kinds: { title: 'Problems it can solve', items: KINDS_EN },
      steps: {
        title: 'Moving through the steps',
        rows: [
          ['◀ ▶ or ← →', 'Previous / next step'],
          ['Dots', 'Jump to any step'],
          ['⏵ Play or Space', 'Play the steps automatically'],
          ['Final view or End', 'Go straight to the answer'],
          ['⏮ Start or Home', 'Back to the beginning'],
        ],
      },
      camera: {
        title: 'Moving the camera (like a game)',
        rows: [
          ['Drag', 'Rotate around'],
          ['Right-drag', 'Pan'],
          ['Mouse wheel / pinch', 'Zoom'],
          ['W A S D', 'Walk forward / left / back / right'],
          ['Q E', 'Turn left / right'],
          ['R F', 'Up / down'],
          ['+ −', 'Zoom in / out'],
          ['🎯 Front Top Side', 'Camera presets (🎯 = the best view for this step)'],
          ['⟳', 'Spin around automatically'],
        ],
      },
      examples: {
        title: 'Examples and favourites',
        rows: [
          'The list on the left never ends: scroll down and new practice formulas are created for you.',
          'Click a formula to solve it.',
          'Click ☆ to pin it: it turns gold ★ and moves to Favourites at the top. Favourites are saved in this browser and appear first every time you come back.',
          'The ☆ next to the input box pins whatever you typed.',
          'On a phone, open the list with ☰ Examples.',
        ],
      },
      colors: {
        title: 'What the colours mean',
        rows: [
          ['#E69F00', 'Orange cube', 'x³'],
          ['#56B4E9', 'Blue flat', 'x²'],
          ['#009E73', 'Green rod', 'x'],
          ['#785EF0', 'Purple rod', 'y'],
          ['#F0E442', 'Small yellow cube', '1'],
          ['#D55E00', 'Red striped block', 'negative (a striped block and a matching plain block cancel)'],
          ['#D55E00', 'Red point (larger, with its coordinates)', 'a solution / root'],
          ['#F0E442', 'Yellow point', 'table value, or a crossing of only some equations'],
        ],
      },
      trouble: {
        title: 'If something goes wrong',
        rows: [
          ['"Unknown letter"', 'Only x, y (and z for surfaces) are allowed. Write functions in full: sqrt(x), not √ with nothing after it.'],
          ['"Use only one = sign"', 'For several equations separate them with ";" instead of writing two "=" on one line.'],
          ['"Too many )" / "Expected )"', 'Count your brackets: every "(" needs a ")".'],
          ['"no real solution"', 'Not an error: the graph never touches the x-axis (for example x² + 1 = 0).'],
          ['"no solution" in a system', 'The graphs never cross (for example parallel lines). "Infinitely many" means both equations are the same line.'],
          ['Answer shown as ≈', 'The exact answer is not a simple number, so it is rounded to 3 decimals.'],
          ['I lost the picture', 'Press 🎯 to bring the camera back to the best view for the step.'],
          ['Slow or blank 3D', 'The 3D needs WebGL. Close other tabs, or try another browser. On slow computers, wait a moment after the page loads before clicking.'],
          ['Favourites disappeared', 'They are saved in this browser only. Private windows or clearing site data removes them.'],
          ['Share an exercise', 'The address bar keeps your equation (?q=…). Copy the address to share the exercise.'],
        ],
      },
    },
  },
  es: {
    title: 'How to use Algebra 3D',
    intro: 'Type an equation or a function, press Solve, and walk through the solution step by step. Every step has its own 3D scene you can move around in.',
    close: 'Close',
    tryIt: 'Try:',
    sections: {
      typing: {
        title: 'Typing maths',
        rows: [
          ['2x, 3(x+1), x(x−2)', 'Multiplication can be written without ×'],
          ['x^2  or  x²', 'Powers: ^ or the ² ³ keys'],
          ['x/2, (1/3)x', 'Fractions; use brackets for fractional gradients'],
          ['sqrt(x), abs(x), sin, cos, tan, ln, log, exp, pi', 'Functions and constants'],
          ['x + 2 = y; 3x − 2y = 2', 'Several equations (a system): separate with ";" (up to 10)'],
          ['x^2 − 4', 'No "=" means y = that expression'],
          ['z = x^2 − y^2', 'z only for 3D surfaces'],
        ],
      },
      kinds: { title: 'Problems it can solve', items: KINDS_ES },
      steps: {
        title: 'Moving through the steps',
        rows: [
          ['◀ ▶ or ← →', 'Previous / next step'],
          ['Dots', 'Jump to any step'],
          ['⏵ Play or Space', 'Play the steps automatically'],
          ['Final view or End', 'Go straight to the answer'],
          ['⏮ Start or Home', 'Back to the beginning'],
        ],
      },
      camera: {
        title: 'Moving the camera (like a game)',
        rows: [
          ['Drag', 'Rotate around'],
          ['Right-drag', 'Pan'],
          ['Mouse wheel / pinch', 'Zoom'],
          ['W A S D', 'Walk forward / left / back / right'],
          ['Q E', 'Turn left / right'],
          ['R F', 'Up / down'],
          ['+ −', 'Zoom in / out'],
          ['🎯 Front Top Side', 'Camera presets (🎯 = the best view for this step)'],
          ['⟳', 'Spin around automatically'],
        ],
      },
      examples: {
        title: 'Examples and favourites',
        rows: [
          'The list on the left never ends: scroll down and new practice formulas are created for you.',
          'Click a formula to solve it.',
          'Click ☆ to pin it: it turns gold ★ and moves to Favourites at the top. Favourites are saved in this browser and appear first every time you come back.',
          'The ☆ next to the input box pins whatever you typed.',
          'On a phone, open the list with ☰ Examples.',
        ],
      },
      colors: {
        title: 'What the colours mean',
        rows: [
          ['#E69F00', 'Orange cube', 'x³'],
          ['#56B4E9', 'Blue flat', 'x²'],
          ['#009E73', 'Green rod', 'x'],
          ['#785EF0', 'Purple rod', 'y'],
          ['#F0E442', 'Small yellow cube', '1'],
          ['#D55E00', 'Red striped block', 'negative (a striped block and a matching plain block cancel)'],
          ['#D55E00', 'Red point (larger, with its coordinates)', 'a solution / root'],
          ['#F0E442', 'Yellow point', 'table value, or a crossing of only some equations'],
        ],
      },
      trouble: {
        title: 'If something goes wrong',
        rows: [
          ['"Unknown letter"', 'Only x, y (and z for surfaces) are allowed. Write functions in full: sqrt(x), not √ with nothing after it.'],
          ['"Use only one = sign"', 'For several equations separate them with ";" instead of writing two "=" on one line.'],
          ['"Too many )" / "Expected )"', 'Count your brackets: every "(" needs a ")".'],
          ['"no real solution"', 'Not an error: the graph never touches the x-axis (for example x² + 1 = 0).'],
          ['"no solution" in a system', 'The graphs never cross (for example parallel lines). "Infinitely many" means both equations are the same line.'],
          ['Answer shown as ≈', 'The exact answer is not a simple number, so it is rounded to 3 decimals.'],
          ['I lost the picture', 'Press 🎯 to bring the camera back to the best view for the step.'],
          ['Slow or blank 3D', 'The 3D needs WebGL. Close other tabs, or try another browser. On slow computers, wait a moment after the page loads before clicking.'],
          ['Favourites disappeared', 'They are saved in this browser only. Private windows or clearing site data removes them.'],
          ['Share an exercise', 'The address bar keeps your equation (?q=…). Copy the address to share the exercise.'],
        ],
      },
    },
  },
};

interface Props {
  lang: Lang;
  onClose: () => void;
  onTry: (q: string) => void;
}

export default function HelpModal({ lang, onClose, onTry }: Props) {
  const c = CONTENT[lang];
  const s = c.sections;
  const closeBtn = useRef<HTMLButtonElement>(null);
  const backdrop = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        e.stopPropagation();
        return;
      }
      // Trap Tab inside the dialog.
      if (e.key === 'Tab' && backdrop.current) {
        const f = [...backdrop.current.querySelectorAll<HTMLElement>('button, a[href], input, select, [tabindex]:not([tabindex="-1"])')].filter((n) => !n.hasAttribute('disabled'));
        if (f.length) {
          const first = f[0];
          const lastEl = f[f.length - 1];
          const a = document.activeElement;
          if (e.shiftKey && (a === first || !backdrop.current.contains(a))) {
            e.preventDefault();
            lastEl.focus();
          } else if (!e.shiftKey && (a === lastEl || !backdrop.current.contains(a))) {
            e.preventDefault();
            first.focus();
          }
        }
      }
      // Keep step/camera keys from acting behind the modal.
      e.stopPropagation();
    };
    window.addEventListener('keydown', onKey, true);
    // Keep the page behind the dialog out of the accessibility tree and the tab order.
    const host = backdrop.current?.parentElement;
    const siblings = host ? [...host.children].filter((n) => n !== backdrop.current) : [];
    siblings.forEach((n) => n.setAttribute('inert', ''));
    return () => {
      window.removeEventListener('keydown', onKey, true);
      siblings.forEach((n) => n.removeAttribute('inert'));
      prev?.focus?.();
    };
  }, []);

  const table = (rows: [string, string][]) => (
    <dl class="help-table">
      {rows.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );

  return (
    <div class="modal-backdrop" ref={backdrop} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div class="modal" role="dialog" aria-modal="true" aria-labelledby="help-title">
        <header class="modal-head">
          <h2 id="help-title"><span aria-hidden="true">❔</span> {c.title}</h2>
          <button type="button" ref={closeBtn} class="modal-close" onClick={onClose} aria-label={c.close} title={c.close}>
            <span aria-hidden="true">✕</span>
          </button>
        </header>
        <div class="modal-body">
          <p class="lead">{c.intro}</p>

          <section>
            <h3><span aria-hidden="true">⌨️</span> {s.typing.title}</h3>
            {table(s.typing.rows)}
          </section>

          <section>
            <h3><span aria-hidden="true">🧮</span> {s.kinds.title}</h3>
            <div class="kinds">
              {s.kinds.items.map((k) => (
                <article class="kind-card" key={k.title}>
                  <h4>{k.title}</h4>
                  <p class="what">{k.what}</p>
                  <p>{k.how}</p>
                  <div class="tries">
                    <span>{c.tryIt}</span>
                    {k.examples.map((q) => (
                      <button key={q} type="button" class="try" onClick={() => onTry(q)}>
                        {pretty(q)}
                      </button>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <div class="two-col">
            <section>
              <h3><span aria-hidden="true">👣</span> {s.steps.title}</h3>
              {table(s.steps.rows)}
            </section>
            <section>
              <h3><span aria-hidden="true">🎮</span> {s.camera.title}</h3>
              {table(s.camera.rows)}
            </section>
          </div>

          <div class="two-col">
            <section>
              <h3><span aria-hidden="true">⭐</span> {s.examples.title}</h3>
              <ul class="help-list">
                {s.examples.rows.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </section>
            <section>
              <h3><span aria-hidden="true">🎨</span> {s.colors.title}</h3>
              <ul class="swatches">
                {s.colors.rows.map(([col, name, mean]) => (
                  <li key={name}>
                    <i style={`--c:${col}`} aria-hidden="true" />
                    <b>{name}</b> {mean}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <section>
            <h3><span aria-hidden="true">🛠️</span> {s.trouble.title}</h3>
            {table(s.trouble.rows)}
          </section>
        </div>
      </div>
    </div>
  );
}
