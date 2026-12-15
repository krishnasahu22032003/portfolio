
"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, CalendarDays } from "lucide-react";

const ease = [0.16, 1, 0.3, 1] as const;

const reveal = {
  hidden: {
    opacity: 0,
    y: 10,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease,
    },
  },
};

export default function LetsConnect() {
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="mx-auto mt-7 w-full max-w-2xl min-w-0 pb-14 sm:mt-9 sm:pb-20"
    >
      <motion.div
        initial={reduceMotion ? false : "hidden"}
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: reduceMotion ? 0 : 0.09,
            },
          },
        }}
        className="border-t border-border pt-7 sm:pt-9"
      >
        {/* Section identity */}
        <motion.div
          variants={reveal}
          className="mb-5 flex items-center gap-3"
        >
          <span className="font-mono text-[10px] tabular-nums tracking-[0.16em] text-muted-foreground">
            07
          </span>

          <span className="h-px w-7 bg-border" />

          <span className="font-mono text-[10px] tracking-[0.16em] text-muted-foreground">
            GET IN TOUCH
          </span>
        </motion.div>

        {/* Heading */}
        <motion.h2
          id="contact-heading"
          variants={reveal}
          className="text-[clamp(1.8rem,3.8vw,2.25rem)] font-medium leading-[1.15] tracking-[-0.05em] text-foreground"
        >
          Let's make something meaningful.
        </motion.h2>

        {/* Description and action */}
        <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:gap-8">
          <motion.p
            variants={reveal}
            className="max-w-[390px] text-[13px] leading-[1.85] text-muted-foreground sm:text-sm"
          >
            Have a project in mind, an interesting opportunity, or an idea
            worth exploring? I'd be glad to hear about it.
          </motion.p>

          <motion.div
            variants={reveal}
            className="flex flex-col items-start gap-2.5 sm:items-end"
          >
            <a
              href="https://cal.com/krishnasahu/intro-call"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-10 items-center gap-2.5 border border-border px-3.5 py-2 text-[12px] font-medium text-foreground transition-[border-color,color] duration-300 hover:border-foreground/50 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/50 focus-visible:ring-offset-4"
            >
              <CalendarDays size={13} strokeWidth={1.7} />

              <span>Book a 30-minute call</span>

              <ArrowUpRight
                size={13}
                strokeWidth={1.7}
                className="text-muted-foreground transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>

            <span className="font-mono text-[9px] tracking-[0.08em] text-muted-foreground">
              OPEN TO INTERESTING OPPORTUNITIES
            </span>
          </motion.div>
        </div>

        {/* Closing detail */}
        <motion.div
          variants={reveal}
          className="mt-10 flex items-center justify-between gap-4 border-t border-border/70 pt-4 sm:mt-12"
        >
          <span className="font-mono text-[9px] tracking-[0.12em] text-muted-foreground">
            KRISHNA SAHU
          </span>

          <span className="font-mono text-[9px] tracking-[0.08em] text-muted-foreground">
            THANKS FOR STOPPING BY.
          </span>
        </motion.div>
      </motion.div>
    </section>
  );
}
