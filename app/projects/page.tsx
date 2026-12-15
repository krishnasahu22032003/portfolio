
"use client";

import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { fullstackProjects } from "@/lib/FullstackProjects";
import { frontendProjects } from "@/lib/FrontendProjects";

const tabs = [
  { label: "Full Stack", value: "fullstack" },
  { label: "Frontend", value: "frontend" },
] as const;

type ProjectCategory = (typeof tabs)[number]["value"];

const ease = [0.16, 1, 0.3, 1] as const;

export default function ProjectsPage() {
  const [active, setActive] = useState<ProjectCategory>("fullstack");
  const reduceMotion = useReducedMotion() ?? false;

  const projects =
    active === "fullstack" ? fullstackProjects : frontendProjects;

  return (
    <section
      aria-labelledby="projects-heading"
      className="mx-auto w-full max-w-2xl min-w-0 pb-16 pt-6 sm:pb-20 sm:pt-8"
    >
      {/* Page introduction */}
      <motion.header
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: reduceMotion ? 0 : 0.7,
          ease,
        }}
      >
        <h1
          id="projects-heading"
          className="text-[clamp(1.8rem,3.8vw,2.25rem)] font-medium leading-[1.15] tracking-[-0.05em] text-foreground"
        >
          Things I've built.
        </h1>

        <p className="mt-3 max-w-[390px] text-[13px] leading-[1.8] text-muted-foreground sm:text-sm">
          A collection of products, interfaces and experiments shaped by
          curiosity, engineering and attention to detail.
        </p>
      </motion.header>

      {/* Category navigation */}
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: reduceMotion ? 0 : 0.6,
          delay: reduceMotion ? 0 : 0.12,
          ease,
        }}
        className="mt-10 flex flex-wrap items-end justify-between gap-x-6 gap-y-4 border-b border-border"
      >
        <div
          role="tablist"
          aria-label="Project categories"
          className="flex items-center gap-6 sm:gap-7"
        >
          {tabs.map((tab) => {
            const selected = active === tab.value;

            return (
              <button
                key={tab.value}
                id={`projects-tab-${tab.value}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls="projects-panel"
                onClick={() => setActive(tab.value)}
                className={`
                  relative cursor-pointer pb-3 text-[12px] font-medium
                  tracking-[0.01em] transition-colors duration-200
                  focus-visible:outline-none focus-visible:ring-2
                  focus-visible:ring-foreground/50 focus-visible:ring-offset-4
                  focus-visible:ring-offset-background
                  ${
                    selected
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground/80"
                  }
                `}
              >
                {tab.label}

                {selected && (
                  <motion.span
                    layoutId="projects-archive-indicator"
                    className="absolute inset-x-0 -bottom-px h-px bg-foreground"
                    transition={{
                      duration: reduceMotion ? 0 : 0.3,
                      ease,
                    }}
                  />
                )}
              </button>
            );
          })}
        </div>

        <span
          className="pb-3 font-mono text-[10px] tabular-nums tracking-[0.08em] text-muted-foreground"
          aria-live="polite"
        >
          {String(projects.length).padStart(2, "0")} PROJECTS
        </span>
      </motion.div>

      {/* Project collection */}
      <div className="mt-7 sm:mt-9">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active}
            id="projects-panel"
            role="tabpanel"
            aria-labelledby={`projects-tab-${active}`}
            initial={
              reduceMotion ? false : { opacity: 0, y: 8 }
            }
            animate={{ opacity: 1, y: 0 }}
            exit={
              reduceMotion
                ? { opacity: 0 }
                : { opacity: 0, y: -5 }
            }
            transition={{
              duration: reduceMotion ? 0 : 0.35,
              ease,
            }}
            className="grid min-w-0 grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 sm:gap-y-11"
          >
            {projects.map((project, index) => (
              <ProjectCard
                key={`${active}-${project.title}`}
                {...project}
                index={index}
              />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Closing note */}
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 6 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{
          duration: reduceMotion ? 0 : 0.5,
          ease,
        }}
        className="mt-14 border-t border-border pt-5 sm:mt-16"
      >
        <p className="text-[11px] leading-relaxed text-muted-foreground">
          More than just finished products — each project is an opportunity
          to explore, learn and make something better.
        </p>
      </motion.div>
    </section>
  );
}
