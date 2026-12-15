
"use client"

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type WheelEvent,
} from "react"
import { motion, useReducedMotion } from "framer-motion"
import { Document, Page, pdfjs } from "react-pdf"
import { Download, Minus, Plus } from "lucide-react"

import "react-pdf/dist/Page/TextLayer.css"
import "react-pdf/dist/Page/AnnotationLayer.css"

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString()

const MIN_SCALE = 0.6
const MAX_SCALE = 2
const SCALE_STEP = 0.2

const ease = [0.16, 1, 0.3, 1] as const

export default function ResumeViewer() {
  const shouldReduceMotion = useReducedMotion()

  const [numPages, setNumPages] = useState(0)
  const [scale, setScale] = useState(1)
  const [pageWidth, setPageWidth] = useState(0)

  const scrollRef = useRef<HTMLDivElement>(null)

  // Keep the PDF responsive to the available viewer width.
  useEffect(() => {
    const container = scrollRef.current
    if (!container) return

    const updateWidth = () => {
      const availableWidth = container.clientWidth - 32

      setPageWidth(
        Math.max(280, Math.min(availableWidth, 760))
      )
    }

    updateWidth()

    const observer = new ResizeObserver(updateWidth)
    observer.observe(container)

    return () => observer.disconnect()
  }, [])

  const onLoadSuccess = useCallback(
    ({ numPages }: { numPages: number }) => {
      setNumPages(numPages)
    },
    []
  )

  const zoomIn = () => {
    setScale((current) =>
      Math.min(
        Number((current + SCALE_STEP).toFixed(2)),
        MAX_SCALE
      )
    )
  }

  const zoomOut = () => {
    setScale((current) =>
      Math.max(
        Number((current - SCALE_STEP).toFixed(2)),
        MIN_SCALE
      )
    )
  }

  const handleWheel = (event: WheelEvent<HTMLDivElement>) => {
    event.stopPropagation()
  }

  const fadeUp = {
    hidden: {
      opacity: 0,
      y: 12,
    },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.65,
        ease,
      },
    },
  }

  return (
    <section className="mx-auto w-full max-w-2xl min-w-0 pb-16 pt-6 sm:pb-20 sm:pt-8">
      {/* Introduction */}
      <motion.header
        initial={shouldReduceMotion ? false : "hidden"}
        animate="show"
        variants={fadeUp}
      >
        <h1 className="text-[clamp(1.8rem,3.8vw,2.25rem)] font-medium leading-[1.15] tracking-[-0.05em] text-foreground">
          Resume.
        </h1>

        <p className="mt-3 max-w-[390px] text-[13px] leading-[1.8] text-muted-foreground sm:text-sm">
          A closer look at my experience, projects, and the work
          I’ve been building.
        </p>
      </motion.header>

      {/* Document viewer */}
      <motion.div
        initial={shouldReduceMotion ? false : "hidden"}
        animate="show"
        variants={{
          hidden: { opacity: 0, y: 16 },
          show: {
            opacity: 1,
            y: 0,
            transition: {
              duration: shouldReduceMotion ? 0 : 0.75,
              delay: shouldReduceMotion ? 0 : 0.12,
              ease,
            },
          },
        }}
        className="mt-9 overflow-hidden rounded-xl border border-border sm:mt-11"
      >
        {/* Viewer header */}
        <div className="flex items-center justify-between border-b border-border px-4 py-3 sm:px-5">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-foreground/50" />
            <span className="font-mono text-[10px] font-medium tracking-[0.08em] text-muted-foreground">
              RESUME
            </span>
          </div>

          <span className="text-[10px] tabular-nums text-muted-foreground">
            {numPages > 0 ? `${numPages} PAGES` : "PDF DOCUMENT"}
          </span>
        </div>

        {/* PDF scroll area */}
        <div
          ref={scrollRef}
          data-lenis-prevent
          data-scroll
          data-scroll-independent
          onWheel={handleWheel}
          className="
            scrollbar-hide
            h-[68svh] min-h-[420px] max-h-[850px]
            overflow-auto overscroll-contain
            bg-muted/30
            dark:bg-white/[0.025]
          "
          style={{
            WebkitOverflowScrolling: "touch",
            touchAction: "pan-x pan-y",
          }}
        >
          <div className="flex min-h-full min-w-0 flex-col items-center gap-5 px-4 py-5 sm:gap-6 sm:px-6 sm:py-7">
            <Document
              file="/resume.pdf"
              onLoadSuccess={onLoadSuccess}
              loading={
                <div className="flex min-h-[400px] w-full items-center justify-center">
                  <span className="text-[12px] text-muted-foreground">
                    Loading document...
                  </span>
                </div>
              }
              error={
                <div className="flex min-h-[400px] w-full flex-col items-center justify-center gap-2 text-center">
                  <p className="text-[13px] font-medium text-foreground">
                    Unable to load the resume.
                  </p>
                  <p className="text-[12px] text-muted-foreground">
                    Please try downloading the PDF instead.
                  </p>
                </div>
              }
              className="flex flex-col items-center gap-5 sm:gap-6"
            >
              {pageWidth > 0 &&
                Array.from({ length: numPages }, (_, index) => (
                  <Page
                    key={`page-${index + 1}`}
                    pageNumber={index + 1}
                    width={pageWidth}
                    scale={scale}
                    className="
                      max-w-none
                      overflow-hidden
                      bg-white
                      shadow-[0_2px_12px_rgba(0,0,0,0.08)]
                      ring-1 ring-black/[0.06]
                    "
                  />
                ))}
            </Document>
          </div>
        </div>

        {/* Viewer controls */}
        <div className="flex items-center justify-between gap-3 border-t border-border bg-background px-3 py-3 sm:px-5">
          {/* Zoom controls */}
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={zoomOut}
              disabled={scale <= MIN_SCALE}
              aria-label="Zoom out"
              className="
                inline-flex h-8 w-8 items-center justify-center
                rounded-md text-muted-foreground
                transition-colors duration-200
                hover:bg-secondary hover:text-foreground
                active:bg-secondary
                disabled:cursor-not-allowed disabled:opacity-30
                focus-visible:outline-none focus-visible:ring-2
                focus-visible:ring-ring
              "
            >
              <Minus size={15} strokeWidth={1.7} />
            </button>

            <span
              className="w-11 text-center font-mono text-[11px] tabular-nums text-muted-foreground"
              aria-live="polite"
            >
              {Math.round(scale * 100)}%
            </span>

            <button
              type="button"
              onClick={zoomIn}
              disabled={scale >= MAX_SCALE}
              aria-label="Zoom in"
              className="
                inline-flex h-8 w-8 items-center justify-center
                rounded-md text-muted-foreground
                transition-colors duration-200
                hover:bg-secondary hover:text-foreground
                active:bg-secondary
                disabled:cursor-not-allowed disabled:opacity-30
                focus-visible:outline-none focus-visible:ring-2
                focus-visible:ring-ring
              "
            >
              <Plus size={15} strokeWidth={1.7} />
            </button>
          </div>

          {/* Download */}
          <a
            href="/resume.pdf"
            download
            className="
              inline-flex min-h-8 items-center gap-2
              rounded-md px-2.5
              text-[11px] font-medium text-muted-foreground
              transition-colors duration-200
              hover:bg-secondary hover:text-foreground
              focus-visible:outline-none focus-visible:ring-2
              focus-visible:ring-ring
              focus-visible:ring-offset-2
              focus-visible:ring-offset-background
            "
          >
            <Download size={14} strokeWidth={1.7} />
            <span>Download PDF</span>
          </a>
        </div>
      </motion.div>

      {/* Supporting note */}
      <motion.p
        initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: shouldReduceMotion ? 0 : 0.55,
          delay: shouldReduceMotion ? 0 : 0.3,
          ease,
        }}
        className="mt-5 text-[11px] leading-[1.8] text-muted-foreground"
      >
        Best viewed at 100%. You can zoom in for a closer look or
        download a copy.
      </motion.p>
    </section>
  )
}
