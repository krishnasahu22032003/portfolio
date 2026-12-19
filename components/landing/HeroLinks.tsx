
"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Mail } from "lucide-react";
import {
  FaGithub,
  FaLinkedin,
  FaMedium,
} from "react-icons/fa6";

const XIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M18.9 2h3.4l-7.5 8.6L23.5 22h-6.9l-5.4-7-6.2 7H1.6l8-9.2L1 2h7l4.9 6.4L18.9 2Zm-1.2 18h1.9L7.4 3.9H5.4L17.7 20Z" />
  </svg>
);

const links = [
  {
    label: "X",
    href: "https://x.com/krishnasahu2203",
    icon: XIcon,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/krishnasahu22/",
    icon: FaLinkedin,
  },
  {
    label: "GitHub",
    href: "https://github.com/krishnasahu22032003",
    icon: FaGithub,
  },
  {
    label: "Medium",
    href: "https://medium.com/@krishnasahu22",
    icon: FaMedium,
  },
  {
    label: "Email",
    href: "mailto:krishna.sahu.work@gmail.com",
    icon: Mail,
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.055,
      delayChildren: 0.12,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 3 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.35,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
};

const HeroLinks = () => {
  const shouldReduceMotion = useReducedMotion() ?? false;

  return (
    <motion.div
      variants={shouldReduceMotion ? undefined : container}
      initial={shouldReduceMotion ? false : "hidden"}
      animate={shouldReduceMotion ? undefined : "show"}
      className="flex items-center justify-center gap-1"
    >
      {links.map(({ label, href, icon: Icon }) => {
        const isEmail = href.startsWith("mailto:");

        return (
          <motion.div
            key={label}
            variants={shouldReduceMotion ? undefined : item}
            className="group relative"
          >
            <a
              href={href}
              target={isEmail ? undefined : "_blank"}
              rel={isEmail ? undefined : "noopener noreferrer"}
              aria-label={label}
              className="
                flex h-7 w-7 items-center justify-center
                rounded-md
                text-muted-foreground/70
                transition-colors duration-200
                hover:bg-muted/70 hover:text-foreground
                focus-visible:bg-muted/70
                focus-visible:text-foreground
                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-ring
                focus-visible:ring-offset-2
                focus-visible:ring-offset-background
              "
            >
              <Icon className="h-[15px] w-[15px] sm:h-4 sm:w-4" />
            </a>

            {/* Accessible hover and keyboard tooltip */}
            <span
              aria-hidden="true"
              className="
                pointer-events-none absolute left-1/2 top-full z-20
                mt-2 -translate-x-1/2 translate-y-1
                whitespace-nowrap rounded-md
                bg-foreground px-2 py-1
                text-[10px] font-medium tracking-wide
                text-background
                opacity-0
                transition-all duration-200
                group-hover:translate-y-0
                group-hover:opacity-100
                group-focus-within:translate-y-0
                group-focus-within:opacity-100
              "
            >
              {label}
            </span>
          </motion.div>
        );
      })}
    </motion.div>
  );
};

export default HeroLinks;
