/* Giant outline word drifting behind a section as you scroll.
   Movement is driven from App.jsx via the --bg-x custom property. */
export default function BgWord({ word, side = "left" }) {
  return (
    <span className={`bg-word bg-word-${side}`} data-bg-word aria-hidden="true">
      {word}
    </span>
  );
}
