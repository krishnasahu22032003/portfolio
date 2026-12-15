
"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

const ease = [0.16, 1, 0.3, 1] as const;

function Highlight({ children }: { children: ReactNode }) {
  return (
    <span
      className="
        inline-block whitespace-nowrap font-medium text-foreground
        transition-[transform,opacity] duration-300
        ease-[cubic-bezier(0.16,1,0.3,1)]
        hover:-translate-y-px hover:opacity-75
        motion-reduce:transform-none motion-reduce:transition-none
      "
    >
      {children}
    </span>
  );
}

export default function AboutSection() {
  const reduceMotion = useReducedMotion() ?? false;

  const reveal = {
    hidden: {
      opacity: 0,
      y: reduceMotion ? 0 : 12,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduceMotion ? 0 : 0.7,
        ease,
      },
    },
  };

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="mx-auto mt-10 w-full max-w-2xl min-w-0 pb-3 sm:pb-4"
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: reduceMotion ? 0 : 0.12,
            },
          },
        }}
      >
        {/* Section identifier */}
        <motion.div
          variants={reveal}
          className="mb-6 flex items-center gap-3"
        >
          <span className="font-mono text-[10px] tabular-nums tracking-[0.16em] text-muted-foreground">
            01
          </span>

          <span className="h-px w-7 bg-border" />

          <span className="font-mono text-[10px] tracking-[0.16em] text-muted-foreground">
            ABOUT
          </span>
        </motion.div>

        {/* Main heading */}
        <motion.h2
          id="about-heading"
          variants={reveal}
          className="max-w-full text-[clamp(1.8rem,3.8vw,2.25rem)] font-medium leading-[1.15] tracking-[-0.05em] text-foreground"
        >
          I build thoughtful software.
        </motion.h2>

        {/* Description */}
        <motion.p
          variants={reveal}
          className="mt-5 max-w-[672px] text-[15px] leading-[1.85] text-muted-foreground sm:text-base sm:leading-[1.9]"
        >
          From interfaces to backend systems and infrastructure, I care about
          building software that works beautifully and scales reliably.
          I've shipped{" "}
          <Highlight>12+ products</Highlight>, built{" "}
          <Highlight>15+ frontend projects</Highlight>, and bring{" "}
          <Highlight>2+ years of experience</Highlight> turning ideas into
          production-ready products.
        </motion.p>
      </motion.div>
    </section>
  );
}
