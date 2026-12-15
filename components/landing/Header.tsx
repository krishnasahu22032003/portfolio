
"use client"

import { Link } from "next-view-transitions"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { Menu, X } from "lucide-react"
import { ThemeToggle } from "../ui/theme-toggle"
import { MusicToggle } from "../ui/MusicToggle"

const links = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/work", label: "Work" },
  { href: "/blogs", label: "Writing" },
]

const easing = [0.16, 1, 0.3, 1] as const

const Header = () => {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!open) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [open])

  useEffect(() => {
    const updateScroll = () => {
      setScrolled(window.scrollY > 12)
    }

    updateScroll()

    window.addEventListener("scroll", updateScroll, {
      passive: true,
    })

    return () => window.removeEventListener("scroll", updateScroll)
  }, [])

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false)
    }

    window.addEventListener("keydown", handleEscape)

    return () => window.removeEventListener("keydown", handleEscape)
  }, [])

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/"
    return pathname === href || pathname.startsWith(`${href}/`)
  }

  const containerClass =
    "mx-auto w-full max-w-[704px] px-4"

  return (
    <header
      className={`
        sticky top-0 z-50 border-b
        transition-[background-color,border-color] duration-500
        ${
          scrolled
            ? "border-border/70 bg-background/85 backdrop-blur-xl"
            : "border-transparent bg-background/70 backdrop-blur-md"
        }
      `}
    >
      <nav
        aria-label="Main navigation"
        className={`${containerClass} flex h-[60px] items-center justify-between`}
      >
        {/* Desktop navigation */}
        <ul className="hidden items-center gap-7 sm:flex">
          {links.map((link) => {
            const active = isActive(link.href)

            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`
                    flex items-center py-2
                    text-[12px] font-medium tracking-[0.01em]
                    transition-colors duration-200
                    ${
                      active
                        ? "text-foreground"
                        : "text-muted-foreground hover:text-foreground/75"
                    }
                  `}
                >
                  {link.label}
                </Link>
              </li>
            )
          })}
        </ul>

        {/* Mobile menu trigger */}
        <button
          type="button"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((current) => !current)}
          className="
            relative inline-flex h-9 w-9 shrink-0
            items-center justify-center rounded-full
            text-foreground transition-colors duration-200
            hover:bg-secondary/70
            active:bg-secondary
            focus-visible:outline-none focus-visible:ring-2
            focus-visible:ring-ring
            sm:hidden
          "
        >
          <Menu
            className={`absolute h-[17px] w-[17px] transition-all duration-300 ${
              open
                ? "rotate-45 scale-75 opacity-0"
                : "rotate-0 scale-100 opacity-100"
            }`}
            strokeWidth={1.5}
          />

          <X
            className={`absolute h-[17px] w-[17px] transition-all duration-300 ${
              open
                ? "rotate-0 scale-100 opacity-100"
                : "-rotate-45 scale-75 opacity-0"
            }`}
            strokeWidth={1.5}
          />
        </button>

        {/* Utilities */}
        <div className="ml-auto flex items-center gap-1 sm:ml-0">
          <MusicToggle />
          <ThemeToggle />
        </div>
      </nav>

      {/* Mobile navigation */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id="mobile-navigation"
            initial={reduceMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{
              duration: reduceMotion ? 0 : 0.4,
              ease: easing,
            }}
            className="overflow-hidden border-t border-border/70 sm:hidden"
          >
            <ul
              className={`${containerClass} flex flex-col py-3`}
            >
              {links.map((link, index) => {
                const active = isActive(link.href)

                return (
                  <motion.li
                    key={link.href}
                    initial={reduceMotion ? false : { opacity: 0, y: 7 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: reduceMotion ? 0 : 0.3,
                      delay: reduceMotion ? 0 : index * 0.045,
                      ease: easing,
                    }}
                  >
                    <Link
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      className={`
                        flex min-h-11 items-center gap-3
                        text-[13px] font-medium
                        transition-colors duration-200
                        ${
                          active
                            ? "text-foreground"
                            : "text-muted-foreground hover:text-foreground"
                        }
                      `}
                    >
                      <span
                        className={`
                          h-1 w-1 rounded-full bg-foreground
                          transition-opacity duration-200
                          ${active ? "opacity-100" : "opacity-0"}
                        `}
                      />
                      {link.label}
                    </Link>
                  </motion.li>
                )
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

export default Header
