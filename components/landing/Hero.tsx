
"use client";

import { motion, useReducedMotion } from "framer-motion";
import { TextReveal } from "@/components/ui/text-reveal";
import HeroLinks from "./HeroLinks";

const name = "Krishna Sahu";
const keywords = ["Envision", "Engineer", "Scale"];

const Hero = () => {
  const shouldReduceMotion = useReducedMotion() ?? false;

  return (
    <section className="mx-auto w-full max-w-2xl min-w-0 pb-2 pt-8 sm:pt-10">
      <motion.div
        initial={
          shouldReduceMotion
            ? false
            : { opacity: 0, y: 10 }
        }
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: shouldReduceMotion ? 0 : 0.7,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="flex items-center gap-4 sm:gap-5"
      >
        {/* Profile image and social links */}
        <div className="flex shrink-0 flex-col items-center gap-3">
          <div className="group relative h-[76px] w-[76px] overflow-hidden rounded-full bg-muted ring-1 ring-border sm:h-[84px] sm:w-[84px]">
            <img
              src="/avatar.png"
              alt={name}
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />

            <div className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-white/10" />
          </div>

          <HeroLinks />
        </div>

        {/* Introduction */}
        <div className="min-w-0 -translate-y-1.5">
          <h1 className="font-body text-[27px] font-semibold leading-[1.08] tracking-[-0.04em] text-foreground sm:text-[32px]">
            <TextReveal
              text={name}
              delay={shouldReduceMotion ? 0 : 250}
            />
          </h1>

          <p className="mt-2 text-[14px] font-medium leading-5 tracking-[-0.015em] text-muted-foreground">
            Software Engineer
          </p>

          <ul className="mt-2.5 flex flex-wrap items-center gap-x-2.5 gap-y-1">
            {keywords.map((word, index) => (
              <li
                key={word}
                className="flex items-center gap-2.5"
              >
                {index > 0 && (
                  <span
                    aria-hidden="true"
                    className="h-[3px] w-[3px] shrink-0 rounded-full bg-muted-foreground/50"
                  />
                )}

                <span className="text-[12px] font-medium leading-5 tracking-[0.005em] text-muted-foreground transition-colors duration-300 hover:text-foreground">
                  <TextReveal
                    text={word}
                    delay={
                      shouldReduceMotion
                        ? 0
                        : 450 + index * 90
                    }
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
