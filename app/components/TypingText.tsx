"use client";

import { useEffect, useState } from "react";

interface TypingTextProps {
  text: string;
  speed?: number;
}

export default function TypingText({
  text,
  speed = 180,
}: TypingTextProps) {
  const [displayed, setDisplayed] = useState("");
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    let index = 0;
    setDisplayed("");
    setFinished(false);

    const timer = setInterval(() => {
      setDisplayed(text.slice(0, index + 1));
      index++;

      if (index >= text.length) {
        clearInterval(timer);
        setFinished(true);
      }
    }, speed);

    return () => clearInterval(timer);
  }, [text, speed]);

  return (
    <>
      {displayed}
      {!finished && <span className="typing-caret"></span>}
    </>
  );
}