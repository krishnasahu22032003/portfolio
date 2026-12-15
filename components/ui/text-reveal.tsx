
"use client";

import * as React from "react";

interface TextRevealProps {
  text: string;
  className?: string;
  delay?: number;
}

export function TextReveal({
  text,
  className = "",
  delay = 0,
}: TextRevealProps) {
  const words = text.split(" ");

  return (
    <span
      className={className}
      aria-label={text}
    >
      {words.map((word, index) => (
        <React.Fragment key={`${word}-${index}`}>
          <span
            aria-hidden="true"
            className="word-reveal"
            style={{
              animationDelay: `${delay + index * 85}ms`,
            }}
          >
            {word}
          </span>

          {index < words.length - 1 ? " " : ""}
        </React.Fragment>
      ))}
    </span>
  );
}
