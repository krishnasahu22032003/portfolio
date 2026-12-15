
"use client"

import * as React from "react"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { Music2 } from "lucide-react"

const TRACK_SRC = "/audio/ambient.mp3"
const ease = [0.16, 1, 0.3, 1] as const

const MusicToggle = () => {
  const audioRef = React.useRef<HTMLAudioElement | null>(null)
  const [isPlaying, setIsPlaying] = React.useState(false)
  const [mounted, setMounted] = React.useState(false)
  const [playFailed, setPlayFailed] = React.useState(false)

  const shouldReduceMotion = useReducedMotion()

  React.useEffect(() => {
    const audio = new Audio(TRACK_SRC)

    audio.loop = true
    audio.volume = 0.35
    audio.preload = "none"

    audioRef.current = audio
    setMounted(true)

    const handlePause = () => setIsPlaying(false)
    const handleError = () => {
      setIsPlaying(false)
      setPlayFailed(true)
    }

    audio.addEventListener("pause", handlePause)
    audio.addEventListener("error", handleError)

    return () => {
      audio.pause()
      audio.removeEventListener("pause", handlePause)
      audio.removeEventListener("error", handleError)
      audioRef.current = null
    }
  }, [])

  const toggleMusic = async () => {
    const audio = audioRef.current

    if (!audio) return

    if (!audio.paused) {
      audio.pause()
      setIsPlaying(false)
      setPlayFailed(false)
      return
    }

    try {
      setPlayFailed(false)
      await audio.play()
      setIsPlaying(true)
    } catch {
      setIsPlaying(false)
      setPlayFailed(true)
    }
  }

  if (!mounted) {
    return (
      <div
        className="h-9 w-9 shrink-0 rounded-full"
        aria-hidden="true"
      />
    )
  }

  const label = playFailed
    ? "Music unavailable. Try again"
    : isPlaying
      ? "Pause background music"
      : "Play background music"

  const barHeights = [9, 15, 11]

  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={isPlaying}
      onClick={toggleMusic}
      className="
      cursor-pointer
        group relative inline-flex h-9 w-9 shrink-0
        items-center justify-center rounded-full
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
        {!isPlaying ? (
          <motion.span
            key="music"
            initial={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 0, scale: 0.65, rotate: -35 }
            }
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.65, rotate: 35 }
            }
            transition={{ duration: 0.35, ease }}
            className="flex items-center justify-center"
          >
            <Music2
              size={16}
              strokeWidth={1.6}
              aria-hidden="true"
            />
          </motion.span>
        ) : (
          <motion.span
            key="equalizer"
            initial={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 0, scale: 0.7 }
            }
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.7 }}
            transition={{ duration: 0.3, ease }}
            className="flex h-4 items-center justify-center gap-[3px]"
            aria-hidden="true"
          >
            {barHeights.map((height, index) => (
              <motion.span
                key={index}
                className="w-[2.5px] rounded-full bg-foreground"
                animate={
                  shouldReduceMotion
                    ? { height: 5 }
                    : {
                        height: [4, height, 5, height * 0.7, 4],
                      }
                }
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : {
                        duration: 0.9 + index * 0.12,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: index * 0.13,
                      }
                }
              />
            ))}
          </motion.span>
        )}
      </AnimatePresence>

      {/* Tooltip */}
      <span
        role="tooltip"
        className="
          pointer-events-none absolute right-0 top-full z-50 mt-2
          translate-y-1 whitespace-nowrap rounded-md
          border border-border bg-background
          px-2.5 py-1.5 text-[11px] font-medium
          text-foreground opacity-0 shadow-sm
          transition-[opacity,transform]
          duration-200
          ease-[cubic-bezier(0.16,1,0.3,1)]
          group-hover:translate-y-0
          group-hover:opacity-100
          group-focus-visible:translate-y-0
          group-focus-visible:opacity-100
        "
      >
        {playFailed
          ? "Audio unavailable"
          : isPlaying
            ? "Pause music"
            : "Play music"}
      </span>
    </button>
  )
}

export { MusicToggle }
