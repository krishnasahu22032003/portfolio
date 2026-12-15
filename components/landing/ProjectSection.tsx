
"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { fullstackProjects } from "@/lib/FullstackProjects";
import { frontendProjects } from "@/lib/FrontendProjects";

const tabs = [
  { label: "Full-stack", value: "fullstack" },
  { label: "Frontend", value: "frontend" },
] as const;

type ProjectCategory = (typeof tabs)[number]["value"];

const ease = [0.16, 1, 0.3, 1] as const;

export default function Projects() {
  const [active, setActive] = useState<ProjectCategory>("fullstack");
  const reduceMotion = useReducedMotion() ?? false;

  const projects = useMemo(
    () =>
      active === "fullstack"
        ? fullstackProjects.slice(0, 4)
        : frontendProjects.slice(0, 4),
    [active]
  );

  const entrance = {
    hidden: {
      opacity: 0,
      y: reduceMotion ? 0 : 14,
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
      id="projects"
      aria-labelledby="projects-heading"
   className="mx-auto mt-7 w-full max-w-2xl min-w-0 pb-10 sm:mt-9 sm:pb-14"
    >
      {/* Section identity */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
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
          variants={entrance}
          className="mb-5 flex items-center gap-3"
        >
          <span className="font-mono text-[10px] tabular-nums tracking-[0.16em] text-muted-foreground">
            02
          </span>

          <span className="h-px w-7 bg-border" />

          <span className="font-mono text-[10px] tracking-[0.16em] text-muted-foreground">
            SELECTED WORK
          </span>
        </motion.div>

        {/* Heading and category navigation */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <motion.h2
              id="projects-heading"
              variants={entrance}
              className="text-[clamp(1.8rem,3.8vw,2.25rem)] font-medium leading-[1.15] tracking-[-0.05em] text-foreground"
            >
              Selected work<span className="text-muted-foreground">.</span>
            </motion.h2>

            <motion.p
              variants={entrance}
              className="mt-2 max-w-[340px] text-[13px] leading-relaxed text-muted-foreground sm:text-sm"
            >
              A selection of products and interfaces I've designed and built.
            </motion.p>
          </div>

          <motion.div
            variants={entrance}
            role="tablist"
            aria-label="Filter projects"
            className="flex w-fit items-center gap-5 border-b border-border"
          >
            {tabs.map((tab) => {
              const selected = active === tab.value;

              return (
                <button
                  key={tab.value}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls="project-list"
                  onClick={() => setActive(tab.value)}
                  className={`relative cursor-pointer pb-2.5 text-[12px] font-medium tracking-[0.01em] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-4 ${
                    selected
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {tab.label}

                  {selected && (
                    <motion.span
                      layoutId="project-tab-indicator"
                      className="absolute inset-x-0 -bottom-px h-[2px] bg-foreground"
                      transition={{
                        duration: reduceMotion ? 0 : 0.35,
                        ease,
                      }}
                    />
                  )}
                </button>
              );
            })}
          </motion.div>
        </div>
      </motion.div>

      {/* Project collection */}
      <div className="mt-8 sm:mt-9">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active}
            id="project-list"
            role="tabpanel"
            initial={
              reduceMotion
                ? false
                : { opacity: 0, y: 10 }
            }
            animate={{ opacity: 1, y: 0 }}
            exit={
              reduceMotion
                ? { opacity: 0 }
                : { opacity: 0, y: -6 }
            }
            transition={{
              duration: reduceMotion ? 0 : 0.4,
              ease,
            }}
            className="grid min-w-0 grid-cols-1 gap-x-5 gap-y-9 sm:grid-cols-2 sm:gap-y-10"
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

      {/* All projects */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
        variants={entrance}
        className="mt-9 flex justify-center sm:mt-11"
      >
        <Link
          href="/projects"
          className="group inline-flex items-center gap-2 border-b border-border pb-1.5 text-[12px] font-medium tracking-wide text-muted-foreground transition-colors duration-300 hover:border-foreground hover:text-foreground"
        >
          Explore all projects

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
