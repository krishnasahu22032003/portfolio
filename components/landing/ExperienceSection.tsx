
"use client";

import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Link } from "next-view-transitions";
import { workExperience } from "@/lib/WorkExperience";

const ease = [0.16, 1, 0.3, 1] as const;

const entryVariants = {
  hidden: {
    opacity: 0,
    y: 16,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease,
    },
  },
};

const listVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.075,
    },
  },
};

const pointVariants = {
  hidden: {
    opacity: 0,
    x: -8,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.45,
      ease,
    },
  },
};

export default function Experience() {
  const reduceMotion = useReducedMotion() ?? false;

  const initialIndex = Math.max(
    0,
    workExperience.findIndex((item) => item.current)
  );

  const [openIndex, setOpenIndex] = useState<number | null>(
    initialIndex
  );

  if (!workExperience.length) return null;

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="mx-auto mt-8 w-full max-w-2xl min-w-0 pb-10 sm:mt-10 sm:pb-14"
    >
      {/* Section heading */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.35 }}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: reduceMotion ? 0 : 0.1,
            },
          },
        }}
      >
        <motion.div
          variants={entryVariants}
          className="mb-5 flex items-center gap-3"
        >
          <span className="font-mono text-[10px] tabular-nums tracking-[0.16em] text-muted-foreground">
            03
          </span>

          <span className="h-px w-7 bg-border" />

          <span className="font-mono text-[10px] tracking-[0.16em] text-muted-foreground">
            EXPERIENCE
          </span>
        </motion.div>

        <motion.h2
          id="experience-heading"
          variants={entryVariants}
          className="text-[clamp(1.8rem,3.8vw,2.25rem)] font-medium leading-[1.15] tracking-[-0.05em] text-foreground"
        >
          Where I've worked.
        </motion.h2>
      </motion.div>

      {/* Experience timeline */}
      <div className="relative mt-8">
        {workExperience.map((item, index) => {
          const isOpen = openIndex === index;
          const detailsId = `experience-details-${index}`;

          return (
            <motion.article
              key={`${item.company}-${item.duration}`}
              layout={!reduceMotion}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.12 }}
              variants={entryVariants}
              className="relative border-t border-border"
            >
              {/* Experience header */}
              <motion.button
                type="button"
                aria-expanded={isOpen}
                aria-controls={detailsId}
                onClick={() =>
                  setOpenIndex(isOpen ? null : index)
                }
                whileTap={reduceMotion ? undefined : { scale: 0.995 }}
                className="group w-full cursor-pointer py-6 text-left outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-4"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                  {/* Company and role */}
                  <div className="min-w-0">
                    <h3
                      className={`text-[16px] font-semibold tracking-[-0.025em] transition-colors duration-300 ${
                        isOpen
                          ? "text-foreground"
                          : "text-foreground/80 group-hover:text-foreground"
                      }`}
                    >
                      {item.company}
                    </h3>

                    <p className="mt-1 text-[13px] font-medium tracking-[-0.01em] text-foreground/90">
                      {item.role}
                    </p>
                  </div>

                  {/* Date and location */}
                  <div className="flex shrink-0 flex-row flex-wrap items-center gap-x-3 gap-y-1 sm:flex-col sm:items-end sm:gap-1">
                    <span className="text-[11px] tabular-nums text-muted-foreground">
                      {item.duration}
                    </span>

                    <span className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                      {item.location}

                      {item.current && (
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

                {/* Expand interaction */}
                <div className="mt-5 flex items-center justify-between">
                  <span className="text-[11px] font-medium tracking-wide text-muted-foreground transition-colors duration-300 group-hover:text-foreground">
                    {isOpen ? "Hide details" : "Explore role"}
                  </span>

                  <span
                    className={`flex h-7 w-7 items-center justify-center rounded-full border border-border transition-all duration-300 ${
                      isOpen
                        ? "rotate-180 bg-foreground text-background"
                        : "text-muted-foreground group-hover:border-foreground/40 group-hover:text-foreground"
                    }`}
                  >
                    <ArrowDown size={13} strokeWidth={1.7} />
                  </span>
                </div>
              </motion.button>

              {/* Expandable details */}
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={detailsId}
                    key="details"
                    initial={
                      reduceMotion
                        ? { opacity: 0 }
                        : { height: 0, opacity: 0 }
                    }
                    animate={{
                      height: "auto",
                      opacity: 1,
                    }}
                    exit={
                      reduceMotion
                        ? { opacity: 0 }
                        : { height: 0, opacity: 0 }
                    }
                    transition={{
                      duration: reduceMotion ? 0 : 0.45,
                      ease,
                    }}
                    className="overflow-hidden"
                  >
                    <div className="border-t border-border/70 pb-7 pt-5">
                      <motion.ul
                        variants={listVariants}
                        initial="hidden"
                        animate="visible"
                        className="flex flex-col gap-4"
                      >
                        {item.points.map((point, pointIndex) => (
                          <motion.li
                            key={`${index}-${pointIndex}`}
                            variants={pointVariants}
                            className="group/point flex gap-3 text-[13px] leading-[1.8] text-muted-foreground sm:text-[13.5px]"
                          >
                            <span className="mt-[10px] h-1 w-1 shrink-0 rounded-full bg-muted-foreground/40 transition-colors duration-300 group-hover/point:bg-foreground" />

                            <span className="min-w-0">
                              {point.map((part, partIndex) =>
                                partIndex === 1 ? (
                                  <span
                                    key={partIndex}
                                    className="font-semibold text-foreground"
                                  >
                                    {part}
                                  </span>
                                ) : (
                                  <span key={partIndex}>
                                    {part}
                                  </span>
                                )
                              )}
                            </span>
                          </motion.li>
                        ))}
                      </motion.ul>

                      {/* Technologies */}
                      <div className="mt-7 border-t border-border/60 pt-4">
                        <p className="font-mono text-[9px] tracking-[0.15em] text-muted-foreground">
                          TECHNOLOGIES
                        </p>

                        <p className="mt-2 text-[11px] leading-[1.9] text-muted-foreground">
                          {item.tags.map((tag, tagIndex) => (
                            <span key={tag}>
                              {tag}
                              {tagIndex !== item.tags.length - 1 && (
                                <span className="mx-2 text-border">
                                  /
                                </span>
                              )}
                            </span>
                          ))}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.article>
          );
        })}

        <div className="border-t border-border" />
      </div>

      {/* Full experience link */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
        variants={entryVariants}
        className="mt-8 flex justify-center"
      >
        <Link
          href="/work"
          className="group inline-flex items-center gap-2 border-b border-border pb-1.5 text-[12px] font-medium tracking-wide text-muted-foreground transition-colors duration-300 hover:border-foreground hover:text-foreground"
        >
          View full experience

          <ArrowUpRight
            size={14}
            strokeWidth={1.7}
            className="transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </Link>
      </motion.div>
    </section>
  );
}
