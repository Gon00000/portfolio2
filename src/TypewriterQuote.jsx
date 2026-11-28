import { useState, useEffect, useRef } from "react";

const fallbackQuotes = [
  { text: "Talk is cheap. Show me the code.", author: "Linus Torvalds" },
  { text: "Premature optimization is the root of all evil.", author: "Donald Knuth" },
  { text: "Make it work, make it right, make it fast.", author: "Kent Beck" },
  { text: "Before software can be reusable it first has to be usable.", author: "Ralph Johnson" },
  { text: "Simplicity is the soul of efficiency.", author: "Austin Freeman" },
  { text: "First, solve the problem. Then, write the code.", author: "John Johnson" },
  { text: "Code is like humor. When you have to explain it, it's bad.", author: "Cory House" },
  { text: "The best error message is the one that never shows up.", author: "Thomas Fuchs" },
];

const QUOTE_API =
  "https://cdn.jsdelivr.net/gh/jack-kitto/based-dev-quotes@main/api/v1/random";

export default function TypewriterQuote() {
  const [text, setText] = useState("");
  const [author, setAuthor] = useState("");
  const quotesRef = useRef(fallbackQuotes);

  useEffect(() => {
    const slots = [...Array(20).keys()]
      .map((n) => n + 1)
      .sort(() => Math.random() - 0.5)
      .slice(0, 6);
    Promise.allSettled(
      slots.map((n) =>
        fetch(`${QUOTE_API}/${n}.json`).then((r) => {
          if (!r.ok) throw new Error("bad response");
          return r.json();
        })
      )
    ).then((results) => {
      const fresh = results
        .filter((r) => r.status === "fulfilled")
        .map((r) => ({ text: r.value.text || r.value.quote, author: r.value.author }))
        .filter((q) => q.text && q.text.length < 220);
      if (fresh.length) quotesRef.current = [...fresh, ...quotesRef.current];
    });
  }, []);

  useEffect(() => {
    let cancelled = false;
    let i = Math.floor(Math.random() * fallbackQuotes.length);
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));

    async function run() {
      while (!cancelled) {
        const list = quotesRef.current;
        const q = list[i % list.length];
        setAuthor("");
        for (let k = 1; k <= q.text.length; k++) {
          if (cancelled) return;
          setText(q.text.slice(0, k));
          await wait(35);
        }
        setAuthor(q.author || "Unknown");
        await wait(3500);
        i++;
      }
    }
    run();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="tw-quote">
      <p className="tw-text">
        {text}
        <span className="tw-cursor" />
      </p>
      <div className="tw-author">{author && `— ${author}`}</div>
    </div>
  );
}
