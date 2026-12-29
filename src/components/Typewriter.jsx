import { useEffect, useMemo, useState } from "react";

function splitGraphemes(value) {
  if (typeof Intl !== "undefined" && Intl.Segmenter) {
    return [...new Intl.Segmenter("th", { granularity: "grapheme" }).segment(value)].map(
      (part) => part.segment
    );
  }
  return Array.from(value);
}

export default function Typewriter({ words, typingMs = 90, pauseMs = 1400 }) {
  const [index, setIndex] = useState(0);
  const [count, setCount] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const current = words[index % words.length];
  const glyphs = useMemo(() => splitGraphemes(current), [current]);
  const text = glyphs.slice(0, count).join("");

  useEffect(() => {
    const doneTyping = !deleting && count === glyphs.length;
    const doneDeleting = deleting && count === 0;
    const delay = doneTyping ? pauseMs : deleting ? typingMs / 1.6 : typingMs;

    const timer = window.setTimeout(() => {
      if (doneTyping) {
        setDeleting(true);
        return;
      }
      if (doneDeleting) {
        setDeleting(false);
        setIndex((value) => (value + 1) % words.length);
        setCount(0);
        return;
      }
      setCount((value) => (deleting ? value - 1 : value + 1));
    }, delay);

    return () => window.clearTimeout(timer);
  }, [count, deleting, glyphs.length, pauseMs, typingMs, words.length]);

  return (
    <span className="typewriter">
      {text}
      <span className="caret" aria-hidden="true" />
    </span>
  );
}
