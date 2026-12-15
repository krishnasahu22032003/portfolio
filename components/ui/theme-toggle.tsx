
"use client"

import * as React from "react"
import { useTheme } from "next-themes"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { Moon, Sun } from "lucide-react"

const ease = [0.16, 1, 0.3, 1] as const

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = React.useState(false)
  const shouldReduceMotion = useReducedMotion()

  React.useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div
        className="h-9 w-9 shrink-0 rounded-full border border-transparent"
        aria-hidden="true"
      />
    )
  }

  const isDark = resolvedTheme === "dark"
  const nextTheme = isDark ? "light" : "dark"

  const iconTransition = shouldReduceMotion
    ? { duration: 0 }
    : { duration: 0.45, ease }

  return (
    <button
      type="button"
      aria-label={`Switch to ${nextTheme} theme`}
      aria-pressed={isDark}
      onClick={() => setTheme(nextTheme)}
      className="
        group relative inline-flex h-9 w-9 shrink-0
        cursor-pointer items-center justify-center rounded-full
        border border-transparent
        text-muted-foreground
        transition-[background-color,border-color,color]
        duration-300
        ease-[cubic-bezier(0.16,1,0.3,1)]
        hover:border-border
        hover:bg-secondary/70
        hover:text-foreground
        active:bg-secondary
        focus-visible:outline-none
        focus-visible:ring-2
        focus-visible:ring-ring
        focus-visible:ring-offset-2
        focus-visible:ring-offset-background
        motion-reduce:transition-none
      "
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={isDark ? "moon" : "sun"}
          initial={
            shouldReduceMotion
              ? { opacity: 1 }
              : {
                  opacity: 0,
                  rotate: isDark ? -70 : 70,
                  scale: 0.65,
                }
          }
          animate={{
            opacity: 1,
            rotate: 0,
            scale: 1,
          }}
          exit={
            shouldReduceMotion
              ? { opacity: 0 }
              : {
                  opacity: 0,
                  rotate: isDark ? 70 : -70,
                  scale: 0.65,
                }
          }
          transition={iconTransition}
          className="flex items-center justify-center"
        >
          {isDark ? (
            <Moon size={16} strokeWidth={1.6} aria-hidden="true" />
          ) : (
            <Sun size={16} strokeWidth={1.6} aria-hidden="true" />
          )}
        </motion.span>
      </AnimatePresence>

      <span
        role="tooltip"
        className="
          pointer-events-none absolute right-0 top-full z-50 mt-2
          whitespace-nowrap rounded-md border border-border
          bg-background px-2.5 py-1.5
          text-[11px] font-medium text-foreground
          opacity-0 shadow-sm
          translate-y-1
          transition-[opacity,transform] duration-200
          group-hover:translate-y-0
          group-hover:opacity-100
          group-focus-visible:translate-y-0
          group-focus-visible:opacity-100
        "
      >
        Switch to {nextTheme} mode
      </span>
    </button>
  )
}
