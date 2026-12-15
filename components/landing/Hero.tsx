
"use client";

import { motion, useReducedMotion } from "framer-motion";
import { TextReveal } from "@/components/ui/text-reveal";
import HeroLinks from "./HeroLinks";

const name = "Krishna Sahu";
const keywords = ["Build", "Scale", "Optimize"];

const Hero = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="mx-auto w-full max-w-2xl min-w-0 pb-2 pt-8 sm:pt-10">
      <motion.div
        initial={
          shouldReduceMotion
            ? false
            : { opacity: 0, y: 12 }
        }
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: shouldReduceMotion ? 0 : 0.8,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="flex items-center gap-5 sm:gap-6"
      >
        {/* Profile image and social links */}
        <div className="flex shrink-0 flex-col items-center gap-3">
          <div className="group relative h-20 w-20 overflow-hidden rounded-full bg-muted ring-1 ring-border sm:h-[88px] sm:w-[88px]">
            <img
              src="/avatar.png"
              alt={name}
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />

            <div className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-white/10" />
          </div>

          <HeroLinks />
        </div>

        {/* Introduction */}
        <div className="min-w-0">
          <h1 className="font-body text-[27px] font-semibold leading-[1.12] tracking-[-0.05em] text-foreground sm:text-[31px]">
            <TextReveal
              text={name}
              delay={350}
            />
          </h1>

          <p className="mt-2 text-[13px] font-medium tracking-[-0.01em] text-muted-foreground sm:text-sm">
            Software Engineer
          </p>

          <ul className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1">
            {keywords.map((word, index) => (
              <li key={word} className="flex items-center gap-2.5">
                {index > 0 && (
                  <span
                    aria-hidden="true"
                    className="h-[3px] w-[3px] shrink-0 rounded-full bg-muted-foreground/50"
                  />
                )}

                <span className="text-[12px] font-medium tracking-[0.01em] text-muted-foreground transition-colors duration-300 hover:text-foreground">
                  <TextReveal
                    text={word}
                    delay={shouldReduceMotion ? 0 : 650 + index * 100}
                  />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
