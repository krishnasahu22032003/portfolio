
"use client"

import { motion, useReducedMotion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import { gears } from "@/lib/Gears"

const ease = [0.16, 1, 0.3, 1] as const

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.075,
      delayChildren: 0.12,
    },
  },
}

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 14,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease,
    },
  },
}

const GearsPage = () => {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section className="mx-auto w-full max-w-2xl min-w-0 pb-16 pt-6 sm:pb-20 sm:pt-8">
      {/* Introduction */}
      <motion.header
        initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: shouldReduceMotion ? 0 : 0.65,
          ease,
        }}
      >
        <h1 className="text-[clamp(1.8rem,3.8vw,2.25rem)] font-medium leading-[1.15] tracking-[-0.05em] text-foreground">
          Gear.
        </h1>

        <p className="mt-3 max-w-[390px] text-[13px] leading-[1.8] text-muted-foreground sm:text-sm">
          The tools and hardware I use to build, experiment, and get things
          done.
        </p>
      </motion.header>

      {/* Gear list */}
      <motion.div
        variants={containerVariants}
        initial={shouldReduceMotion ? false : "hidden"}
        animate="show"
        className="mt-10 sm:mt-12"
      >
        {gears.map((gear, index) => (
          <motion.article
            key={gear.name}
            variants={itemVariants}
            className="group border-t border-border py-5 sm:py-6"
          >
            <div className="flex items-start justify-between gap-4 sm:gap-6">
              <div className="min-w-0 flex-1">
                {/* Metadata */}
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span className="text-[11px] font-medium text-muted-foreground">
                    {gear.category}
                  </span>

                  {gear.spec && (
                    <>
                      <span className="text-[10px] text-muted-foreground/40">
                        /
                      </span>
                      <span className="text-[11px] text-muted-foreground/65">
                        {gear.spec}
                      </span>
                    </>
                  )}
                </div>

                {/* Gear name */}
                <h2 className="mt-2 text-[16px] font-medium leading-snug tracking-[-0.025em] text-foreground transition-opacity duration-300 group-hover:opacity-75 sm:text-[17px]">
                  {gear.name}
                </h2>

                {/* Description */}
                <p className="mt-2 max-w-[480px] text-[13px] leading-[1.8] text-muted-foreground">
                  {gear.description}
                </p>
              </div>

              {/* External link */}
              <a
                href={gear.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${gear.name} (opens in a new tab)`}
                className="
                  mt-0.5 inline-flex h-8 w-8 shrink-0
                  items-center justify-center rounded-full
                  text-muted-foreground
                  transition-[background-color,color]
                  duration-200
                  hover:bg-secondary/70
                  hover:text-foreground
                  focus-visible:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-ring
                  focus-visible:ring-offset-2
                  focus-visible:ring-offset-background
                "
              >
                <ArrowUpRight
                  size={15}
                  strokeWidth={1.6}
                  className="transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </motion.article>
        ))}
      </motion.div>

      {/* Closing detail */}
      <motion.p
        initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: shouldReduceMotion ? 0 : 0.55,
          delay: shouldReduceMotion ? 0 : 0.25,
          ease,
        }}
        className="mt-7 border-t border-border pt-5 text-[12px] leading-[1.8] text-muted-foreground"
      >
        Good tools stay out of the way and let you focus on the work.
      </motion.p>
    </section>
  )
}

export default GearsPage
