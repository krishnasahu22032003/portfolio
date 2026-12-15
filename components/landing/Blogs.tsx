
"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "next-view-transitions";
import { blogs } from "@/lib/Blog";

const ease = [0.16, 1, 0.3, 1] as const;

const sectionVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.09,
    },
  },
};

const fadeUp = {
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

export default function Blog() {
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <section
      id="writing"
      aria-labelledby="writing-heading"
      className="mx-auto mt-7 w-full max-w-2xl min-w-0 pb-10 sm:mt-9 sm:pb-14"
    >
      {/* Section introduction */}
      <motion.div
        initial={reduceMotion ? false : "hidden"}
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        variants={sectionVariants}
      >
        <motion.div
          variants={fadeUp}
          className="mb-5 flex items-center gap-3"
        >
          <span className="font-mono text-[10px] tabular-nums tracking-[0.16em] text-muted-foreground">
            06
          </span>

          <span className="h-px w-7 bg-border" />

          <span className="font-mono text-[10px] tracking-[0.16em] text-muted-foreground">
            WRITING
          </span>
        </motion.div>

        <motion.h2
          id="writing-heading"
          variants={fadeUp}
          className="text-[clamp(1.8rem,3.8vw,2.25rem)] font-medium leading-[1.15] tracking-[-0.05em] text-foreground"
        >
          Thoughts in progress.
        </motion.h2>

        <motion.p
          variants={fadeUp}
          className="mt-3 max-w-[390px] text-[13px] leading-[1.8] text-muted-foreground sm:text-sm"
        >
          Notes on engineering, things I've learned, and ideas worth sharing.
        </motion.p>
      </motion.div>

      {/* Articles */}
      <motion.div
        initial={reduceMotion ? false : "hidden"}
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        variants={sectionVariants}
        className="mt-7 border-t border-border"
      >
        {blogs.map((blog) => (
          <motion.article
            key={blog.slug}
            variants={fadeUp}
            className="group border-b border-border/80 py-5 sm:py-[22px]"
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
              <div className="min-w-0 flex-1">
                <h3 className="text-[14px] font-semibold leading-snug tracking-[-0.02em] text-foreground transition-opacity duration-200 group-hover:opacity-70 sm:text-[15px]">
                  <Link
                    href={`/blogs/${blog.slug}`}
                    className="outline-none focus-visible:underline focus-visible:underline-offset-4"
                  >
                    {blog.title}
                  </Link>
                </h3>

                <p className="mt-1.5 max-w-[490px] text-[12px] leading-[1.8] text-muted-foreground sm:text-[13px]">
                  {blog.description}
                </p>
              </div>

              <Link
                href={`/blogs/${blog.slug}`}
                aria-label={`Read ${blog.title}`}
                className="group/link inline-flex w-fit shrink-0 items-center gap-1.5 text-[11px] font-medium text-muted-foreground transition-colors duration-200 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-4"
              >
                Read article

                <ArrowUpRight
                  size={12}
                  strokeWidth={1.8}
                  className="transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                />
              </Link>
            </div>
          </motion.article>
        ))}

        {/* All articles */}
        <motion.div
          variants={fadeUp}
          className="flex justify-center pt-7"
        >
          <Link
            href="/blogs"
            className="group inline-flex items-center gap-2 border-b border-border pb-1.5 text-[11px] font-medium tracking-wide text-muted-foreground transition-colors duration-200 hover:border-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-4"
          >
            Explore all writing

            <ArrowUpRight
              size={12}
              strokeWidth={1.8}
              className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}
