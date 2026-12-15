
"use client"

import { motion, useReducedMotion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import { certificates } from "@/lib/Certificate"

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

const CertificatesPage = () => {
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
          Certificates.
        </h1>

        <p className="mt-3 max-w-[390px] text-[13px] leading-[1.8] text-muted-foreground sm:text-sm">
          A collection of certifications and courses reflecting what I’ve
          learned along the way.
        </p>
      </motion.header>

      {/* Certificate list */}
      <motion.div
        variants={containerVariants}
        initial={shouldReduceMotion ? false : "hidden"}
        animate="show"
        className="mt-10 sm:mt-12"
      >
        {certificates.map((certificate, index) => (
          <motion.article
            key={certificate.title}
            variants={itemVariants}
            className="group border-t border-border py-5 sm:py-6"
          >
            <div className="flex items-start gap-4 sm:gap-5">
              {/* Index */}
              <span className="mt-[3px] shrink-0 font-mono text-[10px] tabular-nums tracking-wide text-muted-foreground/55">
                {String(index + 1).padStart(2, "0")}
              </span>

              {/* Details */}
              <div className="min-w-0 flex-1">
                <h2 className="text-[15px] font-medium leading-[1.45] tracking-[-0.025em] text-foreground transition-opacity duration-300 group-hover:opacity-75 sm:text-base">
                  {certificate.title}
                </h2>

                <p className="mt-1.5 max-w-[480px] text-[13px] leading-[1.8] text-muted-foreground">
                  {certificate.description}
                </p>

                {/* Certificate link */}
                <a
                  href={certificate.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${certificate.title} certificate (opens in a new tab)`}
                  className="
                    mt-3 inline-flex min-h-8 items-center gap-1.5
                    text-[11px] font-medium tracking-[0.01em]
                    text-muted-foreground
                    transition-colors duration-200
                    hover:text-foreground
                    focus-visible:outline-none
                    focus-visible:ring-2
                    focus-visible:ring-ring
                    focus-visible:ring-offset-4
                    focus-visible:ring-offset-background
                  "
                >
                  View credential
                  <ArrowUpRight
                    size={13}
                    strokeWidth={1.7}
                    className="transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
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
        Learning doesn’t stop at the certificate.
      </motion.p>
    </section>
  )
}

export default CertificatesPage
