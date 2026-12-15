
"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "next-view-transitions";
import { blogs } from "@/lib/Blog";

const ease = [0.16, 1, 0.3, 1] as const;

const sectionVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.08,
    },
  },
};

const entryVariants = {
  hidden: {
    opacity: 0,
    y: 12,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease,
    },
  },
};

export default function BlogsPage() {
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <section
      aria-labelledby="blogs-heading"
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
          id="blogs-heading"
          className="text-[clamp(1.8rem,3.8vw,2.25rem)] font-medium leading-[1.15] tracking-[-0.05em] text-foreground"
        >
          Writing.
        </h1>

        <p className="mt-3 max-w-[390px] text-[13px] leading-[1.8] text-muted-foreground sm:text-sm">
          Thoughts on backend engineering, AI, and building things
          end to end.
        </p>
      </motion.header>

      {/* Blog collection */}
      <motion.div
        variants={sectionVariants}
        initial={reduceMotion ? false : "hidden"}
        animate="show"
        className="mt-10 border-t border-border"
      >
        {blogs.map((blog, index) => (
          <motion.article
            key={blog.slug}
            variants={reduceMotion ? undefined : entryVariants}
            className="group border-b border-border py-6 sm:py-7"
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
              {/* Blog information */}
              <div className="min-w-0">
                <h2 className="text-[15px] font-semibold leading-snug tracking-[-0.025em] text-foreground transition-colors duration-200 group-hover:text-foreground/75">
                  {blog.title}
                </h2>

                <p className="mt-1.5 max-w-[470px] text-[13px] leading-[1.8] text-muted-foreground">
                  {blog.description}
                </p>
              </div>

              {/* Read link */}
              <Link
                href={`/blogs/${blog.slug}`}
                aria-label={`Read ${blog.title}`}
                className="group/link inline-flex w-fit shrink-0 items-center gap-1.5 text-[11px] font-medium tracking-wide text-muted-foreground transition-colors duration-200 hover:text-foreground"
              >
                Read post

                <ArrowUpRight
                  size={13}
                  strokeWidth={1.7}
                  className="transition-transform duration-200 ease-out group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                />
              </Link>
            </div>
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
        Writing about what I learn, build, and discover along the way.
      </motion.p>
    </section>
  );
}
