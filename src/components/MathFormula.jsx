import katex from 'katex';
import 'katex/dist/katex.min.css';

export default function MathFormula({ latex, displayMode = true }) {
  const html = katex.renderToString(latex, {
    displayMode,
    throwOnError: false,
    strict: false,
  });

  if (!displayMode) {
    return (
      <span
        className="inline-block align-middle"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }

  return (
    <div className="my-3 rounded-xl bg-surface/75 border border-hairline px-4 py-3.5 overflow-x-auto">
      <div
        className="text-navy text-sm sm:text-base overflow-x-auto py-0.5"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  );
}
