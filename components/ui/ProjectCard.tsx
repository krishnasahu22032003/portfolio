
"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa6";

interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
  github?: string;
  live?: string;
  stack: string[];
  index?: number;
}

const ease = [0.16, 1, 0.3, 1] as const;

export function ProjectCard({
  title,
  description,
  image,
  github,
  live,
  stack,
  index = 0,
}: ProjectCardProps) {
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: reduceMotion ? 0 : 0.7,
        delay: reduceMotion ? 0 : index * 0.09,
        ease,
      }}
      className="group flex min-w-0 flex-col"
    >
      {/* Product preview */}
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-border bg-muted">
        <Image
          src={image}
          alt={`${title} project preview`}
          fill
          sizes="(max-width: 639px) 100vw, (max-width: 767px) 50vw, 320px"
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]"
        />

        <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-black/[0.03]" />
      </div>

      {/* Project information */}
      <div className="flex flex-1 flex-col pt-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="min-w-0 text-[15px] font-medium tracking-[-0.025em] text-foreground transition-colors duration-300 sm:text-base">
            {title.trim()}
          </h3>

          <div className="flex shrink-0 items-center gap-3 pt-0.5">
            {github && (
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${title} source code on GitHub`}
                className="text-muted-foreground transition-colors duration-200 hover:text-foreground focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground"
              >
                <FaGithub size={16} />
              </a>
            )}

            {live && (
              <a
                href={live}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${title} live project`}
                className="text-muted-foreground transition-colors duration-200 hover:text-foreground focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground"
              >
                <ArrowUpRight size={16} strokeWidth={1.7} />
              </a>
            )}
          </div>
        </div>

        <p className="mt-2 line-clamp-3 text-[12.5px] leading-[1.75] text-muted-foreground sm:text-[13px]">
          {description}
        </p>

        {/* Technology metadata */}
        <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1.5">
          {stack.slice(0, 4).map((tech, index) => (
            <span
              key={tech}
              className="inline-flex items-center gap-2 font-mono text-[9px] tracking-[0.015em] text-muted-foreground/80 sm:text-[10px]"
            >
              {index > 0 && (
                <span className="h-[3px] w-[3px] rounded-full bg-border" />
              )}
              {tech.trim()}
            </span>
          ))}

          {stack.length > 4 && (
            <span className="font-mono text-[9px] text-muted-foreground/60 sm:text-[10px]">
              +{stack.length - 4}
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}
