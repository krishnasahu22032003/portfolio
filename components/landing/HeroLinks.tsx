
"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";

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

const MediumIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M13.5 12c0 5-3.6 9-8 9s-8-4-8-9 3.6-9 8-9 8 4 8 9Zm9.5 0c0 4.7-1.8 8.5-4 8.5s-4-3.8-4-8.5 1.8-8.5 4-8.5 4 3.8 4 8.5Zm3 0c0 4.2-.6 7.6-1.5 7.6S22 16.2 22 12s.6-7.6 1.5-7.6S25 7.8 25 12Z" transform="translate(-1.5)" />
  </svg>
);

const links = [
  { label: "X", href: "https://x.com/krishnasahu2203", icon: XIcon },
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
    icon: MediumIcon,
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
      staggerChildren: 0.06,
      delayChildren: 0.15,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 4 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
};

const HeroLinks = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      variants={container}
      initial={shouldReduceMotion ? false : "hidden"}
      animate="show"
      className="flex items-center justify-center gap-1.5 sm:gap-2"
    >
      {links.map(({ label, href, icon: Icon }) => (
        <motion.div
          key={label}
          variants={shouldReduceMotion ? undefined : item}
          className="group relative"
        >
          <a
            href={href}
            target={href.startsWith("mailto:") ? undefined : "_blank"}
            rel={
              href.startsWith("mailto:")
                ? undefined
                : "noopener noreferrer"
            }
            aria-label={label}
            className="flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground/70 transition-colors duration-200 hover:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          >
            <Icon className="h-[15px] w-[15px] sm:h-4 sm:w-4" />
          </a>

          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-full z-10 mt-1.5 -translate-x-1/2 whitespace-nowrap rounded-sm bg-foreground px-1.5 py-0.5 text-[10px] font-medium text-background opacity-0 transition-opacity duration-200 group-hover:opacity-100"
          >
            {label}
          </span>
        </motion.div>
      ))}
    </motion.div>
  );
};

export default HeroLinks;
