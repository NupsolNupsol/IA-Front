import { useEffect, useState } from "react";

type Props = {
  text: string;
  speed?: number;
  chunkSize?: number;
};

export default function StreamingText({
  text,
  speed = 22,
  chunkSize = 3,
}: Props) {
  const [displayed, setDisplayed] = useState("");
  const [prevText, setPrevText] = useState(text);

  if (text !== prevText) {
    setPrevText(text);
    setDisplayed("");
  }

  useEffect(() => {
    let index = 0;

    const interval = window.setInterval(() => {
      index += chunkSize;
      setDisplayed(text.slice(0, index));

      if (index >= text.length) {
        window.clearInterval(interval);
      }
    }, speed);

    return () => window.clearInterval(interval);
  }, [text, speed, chunkSize]);

  return (
    <p className="whitespace-pre-wrap text-[15px] leading-7">
      {displayed}
      {displayed.length < text.length && (
        <span className="ml-1 inline-block animate-pulse text-violet-300">
          |
        </span>
      )}
    </p>
  );
}
