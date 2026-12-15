
"use client"

import { motion, useReducedMotion } from "framer-motion"
import { books } from "@/lib/Books"

const ease = [0.16, 1, 0.3, 1] as const

const BooksPage = () => {
  const shouldReduceMotion = useReducedMotion()

  const containerVariants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.045,
        delayChildren: shouldReduceMotion ? 0 : 0.12,
      },
    },
  }

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 12,
    },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.55,
        ease,
      },
    },
  }

  return (
    <section className="mx-auto w-full max-w-2xl min-w-0 pb-16 pt-6 sm:pb-20 sm:pt-8">
      <motion.header
        initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: shouldReduceMotion ? 0 : 0.65,
          ease,
        }}
      >
        <h1 className="text-[clamp(1.8rem,3.8vw,2.25rem)] font-medium leading-[1.15] tracking-[-0.05em] text-foreground">
          Books.
        </h1>

        <p className="mt-3 max-w-[390px] text-[13px] leading-[1.8] text-muted-foreground sm:text-sm">
          A running list of books that shaped how I think, build, and work.
        </p>
      </motion.header>

      <motion.div
        variants={containerVariants}
        initial={shouldReduceMotion ? false : "hidden"}
        animate="show"
        className="mt-10 flex flex-col sm:mt-12"
      >
        {books.map((book, index) => (
          <motion.article
            key={book.title}
            variants={itemVariants}
            className="group border-t border-border py-5 sm:py-6"
          >
            <div className="flex items-start gap-4 sm:gap-5">
              <span className="mt-[3px] shrink-0 font-mono text-[10px] tabular-nums tracking-wide text-muted-foreground/60">
                {String(index + 1).padStart(2, "0")}
              </span>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span className="text-[11px] font-medium text-muted-foreground">
                    {book.genre}
                  </span>

                  <span className="text-[10px] text-muted-foreground/40">
                    /
                  </span>

                  <span className="text-[11px] text-muted-foreground/70">
                    {book.author}
                  </span>
                </div>

                <h2 className="mt-2 text-[16px] font-medium leading-snug tracking-[-0.025em] text-foreground transition-opacity duration-300 ease-out group-hover:opacity-75 sm:text-[17px]">
                  {book.title}
                </h2>

                <p className="mt-2 max-w-[520px] text-[13px] leading-[1.8] text-muted-foreground">
                  {book.description}
                </p>
              </div>
            </div>
          </motion.article>
        ))}
      </motion.div>

      {/* Closing thought */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: shouldReduceMotion ? 0 : 0.6,
          delay: shouldReduceMotion ? 0 : 0.3,
          ease,
        }}
        className="mt-8 border-t border-border pt-5"
      >
        <p className="text-[12px] leading-[1.8] text-muted-foreground">
          Some books teach you how to build. Others teach you how to think.
        </p>
      </motion.div>
    </section>
  )
}

export default BooksPage
