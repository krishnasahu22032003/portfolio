
"use client";

import { motion, useReducedMotion } from "framer-motion";
import { workExperience } from "@/lib/WorkExperience";

const ease = [0.16, 1, 0.3, 1] as const;

const sectionVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.08,
    },
  },
};

const entryVariants = {
  hidden: {
    opacity: 0,
    y: 14,
    filter: "blur(5px)",
  },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.7,
      ease,
    },
  },
};

const listVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.055,
      delayChildren: 0.08,
    },
  },
};

const pointVariants = {
  hidden: {
    opacity: 0,
    y: 7,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease,
    },
  },
};

const tagVariants = {
  hidden: {
    opacity: 0,
    y: 5,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.35,
      ease,
    },
  },
};

export default function WorkPage() {
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <section
      aria-labelledby="work-heading"
      className="mx-auto w-full max-w-2xl min-w-0 pb-16 pt-6 sm:pb-20 sm:pt-8"
    >
      {/* Introduction */}
      <motion.header
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: reduceMotion ? 0 : 0.7,
          ease,
        }}
      >
        <h1
          id="work-heading"
          className="text-[clamp(1.8rem,3.8vw,2.25rem)] font-medium leading-[1.15] tracking-[-0.05em] text-foreground"
        >
         Where I've worked.
        </h1>

        <p className="mt-3 max-w-[390px] text-[13px] leading-[1.8] text-muted-foreground sm:text-sm">
          The teams I've worked with, systems I've built, and
          problems I've had the opportunity to solve.
        </p>
      </motion.header>

      {/* Experience collection */}
      <motion.div
        variants={sectionVariants}
        initial={reduceMotion ? false : "hidden"}
        whileInView="show"
        viewport={{
          once: true,
          amount: 0.08,
        }}
        className="mt-10 border-t border-border"
      >
        {workExperience.map((exp) => (
          <motion.article
            key={exp.company}
            variants={reduceMotion ? undefined : entryVariants}
            className="border-b border-border py-7 sm:py-8"
          >
            {/* Company and employment details */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
              <div className="min-w-0">
                <h2 className="text-[16px] font-semibold leading-snug tracking-[-0.035em] text-foreground">
                  {exp.company}
                </h2>
{/* No company subtitle */}
              </div>

              <div className="flex shrink-0 flex-row flex-wrap items-center gap-x-3 gap-y-1 sm:flex-col sm:items-end sm:gap-1">
                <span className="text-[11px] tabular-nums tracking-[0.015em] text-muted-foreground">
                  {exp.duration}
                </span>

                <span className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                  {exp.location}

                  {exp.current && (
                    <span
                      aria-label="Currently working here"
                      className="relative flex h-1.5 w-1.5"
                    >
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500/50 motion-reduce:animate-none" />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    </span>
                  )}
                </span>
              </div>
            </div>

            {/* Role */}
            <div className="mt-1">
              <p className="text-[13px] font-medium tracking-[-0.01em] text-foreground">
                {exp.role}
              </p>
            </div>

            {/* Contributions */}
            <motion.ul
              variants={reduceMotion ? undefined : listVariants}
              className="mt-4 flex flex-col gap-3"
            >
              {exp.points.map((point, pointIndex) => (
                <motion.li
                  key={`${exp.company}-point-${pointIndex}`}
                  variants={reduceMotion ? undefined : pointVariants}
                  className="flex items-start gap-3 text-[13px] leading-[1.85] text-muted-foreground sm:text-[13.5px]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-[10px] h-1 w-1 shrink-0 rounded-full bg-muted-foreground/50"
                  />

                  <span className="min-w-0">
                    {point.map((part, partIndex) =>
                      partIndex === 1 ? (
                        <strong
                          key={partIndex}
                          className="font-semibold text-foreground"
                        >
                          {part}
                        </strong>
                      ) : (
                        <span key={partIndex}>{part}</span>
                      )
                    )}
                  </span>
                </motion.li>
              ))}
            </motion.ul>

            {/* Technologies */}
            <motion.div
              variants={reduceMotion ? undefined : listVariants}
              className="mt-5 flex flex-wrap gap-2"
              aria-label={`${exp.company} technologies`}
            >
              {exp.tags.map((tag) => (
                <motion.span
                  key={tag}
                  variants={reduceMotion ? undefined : tagVariants}
                  className="tag-inner-shadow rounded-full border border-border bg-card px-2.5 py-1 text-[11px] font-medium tracking-[0.01em] text-muted-foreground transition-colors duration-200 hover:border-foreground/30 hover:text-foreground sm:px-3"
                >
                  {tag}
                </motion.span>
              ))}
            </motion.div>
          </motion.article>
        ))}
      </motion.div>

      {/* Closing detail */}
      <motion.p
        initial={reduceMotion ? false : { opacity: 0, y: 6 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{
          duration: reduceMotion ? 0 : 0.5,
          ease,
        }}
        className="mt-6 text-[11px] leading-[1.8] text-muted-foreground"
      >
        Focused on building reliable systems, thoughtful interfaces,
        and products that solve real problems.
      </motion.p>
    </section>
  );
}
