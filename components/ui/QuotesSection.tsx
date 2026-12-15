
"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";

export const animeQuotes = [
  {
    quote: "Hard work is worthless for those that don't believe in themselves.",
    author: "Naruto Uzumaki",
    anime: "Naruto",
  },
  {
    quote: "The moment people come to know love, they run the risk of carrying hate.",
    author: "Obito Uchiha",
    anime: "Naruto Shippuden",
  },
  {
    quote: "Those who forgive themselves, and are able to accept their true nature... they are the strong ones.",
    author: "Itachi Uchiha",
    anime: "Naruto Shippuden",
  },
  {
    quote: "Power isn't determined by your size, but by the size of your heart and dreams.",
    author: "Monkey D. Luffy",
    anime: "One Piece",
  },
  {
    quote: "When do you think people die? When they are forgotten.",
    author: "Dr. Hiluluk",
    anime: "One Piece",
  },
  {
    quote: "A man's dream will never die.",
    author: "Marshall D. Teach",
    anime: "One Piece",
  },
  {
    quote: "Fear is not evil. It tells you what your weakness is.",
    author: "Gildarts Clive",
    anime: "Fairy Tail",
  },
  {
    quote: "Move forward. If you stop, you'll never reach the place you want to be.",
    author: "Edward Elric",
    anime: "Fullmetal Alchemist: Brotherhood",
  },
  {
    quote: "The world isn't perfect. But it's there for us, doing the best it can.",
    author: "Roy Mustang",
    anime: "Fullmetal Alchemist: Brotherhood",
  },
  {
    quote: "Whatever you lose, you'll find it again. But what you throw away you'll never get back.",
    author: "Kenshin Himura",
    anime: "Rurouni Kenshin",
  },
  {
    quote: "The only ones who should kill are those prepared to be killed.",
    author: "Lelouch Lamperouge",
    anime: "Code Geass",
  },
  {
    quote: "A lesson without pain is meaningless.",
    author: "Edward Elric",
    anime: "Fullmetal Alchemist: Brotherhood",
  },
  {
    quote: "No matter how deep the night, it always turns to day.",
    author: "Brook",
    anime: "One Piece",
  },
  {
    quote: "If you don't like your destiny, don't accept it. Have the courage to change it.",
    author: "Naruto Uzumaki",
    anime: "Naruto Shippuden",
  },
  {
    quote: "The future belongs to those who never stop believing.",
    author: "Monkey D. Luffy",
    anime: "One Piece",
  },
];

const DURATION = 5800;
const ease = [0.22, 1, 0.36, 1] as const;

export default function Quotes() {
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const reduceMotion = useReducedMotion() ?? false;

  const progressRef = useRef<HTMLSpanElement>(null);
  const elapsedRef = useRef(0);
  const startTimeRef = useRef<number | null>(null);
  const animationFrameRef = useRef<number | null>(null);

  const current = animeQuotes[index];

  useEffect(() => {
    if (reduceMotion) return;

    if (isPaused) {
      if (startTimeRef.current !== null) {
        elapsedRef.current +=
          performance.now() - startTimeRef.current;

        startTimeRef.current = null;
      }

      if (animationFrameRef.current !== null) {
        cancelAnimationFrame(animationFrameRef.current);
        animationFrameRef.current = null;
      }

      return;
    }

    startTimeRef.current = performance.now();

    const animate = (now: number) => {
      if (startTimeRef.current === null) return;

      const elapsed =
        elapsedRef.current + (now - startTimeRef.current);

      const nextProgress = Math.min(elapsed / DURATION, 1);

      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${nextProgress})`;
      }

      if (nextProgress >= 1) {
        elapsedRef.current = 0;
        startTimeRef.current = null;
        setIndex((currentIndex) => (currentIndex + 1) % animeQuotes.length);
        return;
      }

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animationFrameRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationFrameRef.current !== null) {
        cancelAnimationFrame(animationFrameRef.current);
        animationFrameRef.current = null;
      }

      if (startTimeRef.current !== null) {
        elapsedRef.current +=
          performance.now() - startTimeRef.current;

        startTimeRef.current = null;
      }
    };
  }, [index, isPaused, reduceMotion]);

  const changeQuote = (nextIndex: number) => {
    if (nextIndex === index) return;

    elapsedRef.current = 0;
    startTimeRef.current = null;

    if (progressRef.current) {
      progressRef.current.style.transform = "scaleX(0)";
    }

    setIndex(nextIndex);
  };

  const handlePause = () => {
    setIsPaused(true);
  };

  const handleResume = () => {
    setIsPaused(false);
  };

  return (
    <aside
      aria-label="A thought worth keeping"
      className="mx-auto w-full max-w-2xl py-8 sm:py-10"
      onMouseEnter={handlePause}
      onMouseLeave={handleResume}
      onFocusCapture={handlePause}
      onBlurCapture={(event) => {
        if (
          !event.currentTarget.contains(
            event.relatedTarget as Node | null
          )
        ) {
          handleResume();
        }
      }}
    >
      <div className="border-y border-border/80 py-7 sm:py-9">
        {/* Quote */}
        <div className="flex min-h-[166px] items-center justify-center px-2 sm:min-h-[146px] sm:px-8">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={index}
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, y: 5 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={
                reduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: -5 }
              }
              transition={{
                opacity: {
                  duration: 0.35,
                  ease: "easeOut",
                },
                y: {
                  duration: 0.45,
                  ease,
                },
              }}
              className="w-full"
            >
              <blockquote className="mx-auto max-w-[560px] text-center">
                <p className="font-serif text-[15px] italic leading-[1.8] tracking-[-0.015em] text-foreground sm:text-[17px] sm:leading-[1.75]">
                  &ldquo;{current.quote}&rdquo;
                </p>

                <footer className="mt-5 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[11px]">
                  <span className="font-medium text-foreground">
                    {current.author}
                  </span>

                  <span
                    aria-hidden="true"
                    className="text-muted-foreground/50"
                  >
                    /
                  </span>

                  <cite className="not-italic text-muted-foreground">
                    {current.anime}
                  </cite>
                </footer>
              </blockquote>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Progress navigation */}
        <div
          role="group"
          aria-label="Choose a quote"
          className="mt-7 flex min-h-6 items-center justify-center gap-2"
        >
          {animeQuotes.map((quote, i) => {
            const active = index === i;
            const completed = i < index;

            return (
              <button
                key={`${quote.author}-${i}`}
                type="button"
                aria-label={`Show quote ${i + 1} by ${quote.author}`}
                aria-pressed={active}
                onClick={() => changeQuote(i)}
                className="group flex h-6 w-3 items-center justify-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-foreground/50 focus-visible:ring-offset-2"
              >
                <span className="relative block h-[3px] w-3 overflow-hidden rounded-full bg-muted-foreground/20 transition-colors duration-300 group-hover:bg-muted-foreground/35">
                  {completed && (
                    <span className="absolute inset-0 rounded-full bg-foreground/45" />
                  )}

                  {active && (
                    <span
                      ref={progressRef}
                      className="absolute inset-0 origin-left rounded-full bg-foreground/70"
                      style={{
                        transform: "scaleX(0)",
                        willChange: "transform",
                      }}
                    />
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
