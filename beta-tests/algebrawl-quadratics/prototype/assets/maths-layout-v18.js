// Only top-level prose can reflow. Keep the KaTeX boxes inside fractions,
// matrices and other compound maths intact.
function allowProseToWrap(root) {
  for (const prose of root.querySelectorAll('.katex-html > :is(.katex-base, .base) > .text')) {
    prose.classList.add('ab-prose');
    prose.parentElement.classList.add('ab-prose-line');
    const walker = document.createTreeWalker(prose, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      node.data = node.data.replace(/\u00a0/g, ' ');
    }
  }
}

export function createMaths(React, jsxRuntime, katex) {
  return function Maths({ as = 'div', latex, text, displayMode = false, ...props }) {
    const ref = React.useRef(null);

    React.useLayoutEffect(() => {
      const element = ref.current;
      if (latex) {
        katex.render(latex, element, { displayMode, throwOnError: false });
        allowProseToWrap(element);
      } else {
        element.textContent = text || '';
      }
      element.scrollLeft = 0;
    }, [latex, text, displayMode]);

    return jsxRuntime.jsx(as, { ...props, ref });
  };
}
