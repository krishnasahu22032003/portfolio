
"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { FaGithub } from "react-icons/fa6";
import { ArrowUpRight } from "lucide-react";

const GITHUB_USERNAME = "krishnasahu22032003";

type Contribution = {
  date: string;
  count: number;
  weekday: number;
};

type GithubResponse = {
  success: boolean;
  total?: {
    lastYear: number;
  };
  contributions?: Contribution[];
  error?: string;
};

const calendarColors = {
  light: [
    "#ebedf0",
    "#9be9a8",
    "#40c463",
    "#30a14e",
    "#216e39",
  ],
  dark: [
    "#161b22",
    "#0e4429",
    "#006d32",
    "#26a641",
    "#39d353",
  ],
};

const ease = [0.16, 1, 0.3, 1] as const;

const sectionVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 12,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease,
    },
  },
};

function useColorScheme() {
  const [scheme, setScheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const root = document.documentElement;

    const update = () => {
      setScheme(root.classList.contains("dark") ? "dark" : "light");
    };

    update();

    const observer = new MutationObserver(update);

    observer.observe(root, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => observer.disconnect();
  }, []);

  return scheme;
}

function getLevel(count: number) {
  if (count === 0) return 0;
  if (count <= 3) return 1;
  if (count <= 6) return 2;
  if (count <= 10) return 3;
  return 4;
}

function getMonthLabels(contributions: Contribution[]) {
  const labels: { label: string; weekIndex: number }[] = [];

  contributions.forEach((day, index) => {
    const date = new Date(`${day.date}T12:00:00`);

    if (date.getDate() <= 7) {
      const previous = labels[labels.length - 1];

      if (
        !previous ||
        previous.label !== date.toLocaleDateString("en", {
          month: "short",
        })
      ) {
        labels.push({
          label: date.toLocaleDateString("en", {
            month: "short",
          }),
          weekIndex: Math.floor(index / 7),
        });
      }
    }
  });

  return labels;
}

function ContributionSkeleton() {
  return (
    <div
      aria-label="Loading GitHub contributions"
      className="flex min-w-max gap-[3px]"
    >
      {Array.from({ length: 53 }).map((_, weekIndex) => (
        <div key={weekIndex} className="flex flex-col gap-[3px]">
          {Array.from({ length: 7 }).map((_, dayIndex) => (
            <div
              key={dayIndex}
              className="h-[9px] w-[9px] animate-pulse rounded-[2px] bg-muted"
            />
          ))}
        </div>
      ))}
    </div>
  );
}

export default function GithubActivity() {
  const colorScheme = useColorScheme();
  const reduceMotion = useReducedMotion() ?? false;

  const [contributions, setContributions] = useState<Contribution[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadContributions = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch("/api/github/contributions");

        const data: GithubResponse = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(
            data.error || "Failed to load GitHub contributions"
          );
        }

        setContributions(data.contributions ?? []);
        setTotal(data.total?.lastYear ?? 0);
      } catch (error) {
        console.error("GitHub contributions error:", error);
        setError("GitHub activity is temporarily unavailable.");
      } finally {
        setLoading(false);
      }
    };

    loadContributions();
  }, []);

  const colors =
    colorScheme === "dark"
      ? calendarColors.dark
      : calendarColors.light;

  const weeks: Contribution[][] = [];
  let currentWeek: Contribution[] = [];

  contributions.forEach((day, index) => {
    if (index > 0 && day.weekday === 0 && currentWeek.length > 0) {
      weeks.push(currentWeek);
      currentWeek = [];
    }

    currentWeek.push(day);
  });

  if (currentWeek.length > 0) {
    weeks.push(currentWeek);
  }

  const monthLabels = getMonthLabels(contributions);

  return (
    <section
      id="github"
      aria-labelledby="github-heading"
      className="mx-auto mt-7 w-full max-w-2xl min-w-0 pb-10 sm:mt-9 sm:pb-14"
    >
      <motion.div
        initial={reduceMotion ? false : "hidden"}
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={sectionVariants}
      >
        {/* Section label */}
        <motion.div
          variants={fadeUp}
          className="mb-5 flex items-center gap-3"
        >
          <span className="font-mono text-[10px] tabular-nums tracking-[0.16em] text-muted-foreground">
            05
          </span>

          <span className="h-px w-7 bg-border" />

          <span className="font-mono text-[10px] tracking-[0.16em] text-muted-foreground">
            GITHUB ACTIVITY
          </span>
        </motion.div>

        {/* Heading */}
        <motion.h2
          id="github-heading"
          variants={fadeUp}
          className="text-[clamp(1.8rem,3.8vw,2.25rem)] font-medium leading-[1.15] tracking-[-0.05em] text-foreground"
        >
          Proof of work.
        </motion.h2>

        <motion.p
          variants={fadeUp}
          className="mt-3 max-w-[390px] text-[13px] leading-[1.8] text-muted-foreground sm:text-sm"
        >
          An ongoing record of experiments, open-source work, and things
          I'm building.
        </motion.p>
      </motion.div>

      {/* GitHub activity */}
      <motion.div
        initial={reduceMotion ? false : "hidden"}
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={sectionVariants}
        className="mt-7 border-y border-border"
      >
        {/* Profile header */}
        <motion.div
          variants={fadeUp}
          className="flex items-center justify-between gap-4 py-4"
        >
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border bg-muted/50">
              <FaGithub className="h-[15px] w-[15px] text-foreground" />
            </div>

            <div className="min-w-0">
              <p className="text-[12px] font-semibold text-foreground">
                GitHub contributions
              </p>

              <p className="mt-0.5 truncate font-mono text-[10px] text-muted-foreground">
                @{GITHUB_USERNAME}
              </p>
            </div>
          </div>

          <a
            href={`https://github.com/${GITHUB_USERNAME}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex shrink-0 items-center gap-1.5 text-[11px] font-medium text-muted-foreground transition-colors duration-200 hover:text-foreground"
          >
            View profile

            <ArrowUpRight
              size={12}
              strokeWidth={1.8}
              className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </motion.div>

        {/* Contribution graph */}
        <motion.div variants={fadeUp} className="pb-4">
          {loading && (
            <div className="overflow-x-auto pb-1">
              <ContributionSkeleton />
            </div>
          )}

          {!loading && error && (
            <div className="flex min-h-[110px] flex-col items-center justify-center gap-2 text-center">
              <p className="text-[12px] text-muted-foreground">{error}</p>

              <a
                href={`https://github.com/${GITHUB_USERNAME}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] font-medium text-foreground underline underline-offset-4"
              >
                View activity on GitHub
              </a>
            </div>
          )}

          {!loading && !error && contributions.length > 0 && (
            <>
              {/* Month labels */}
              <div className="mb-2 overflow-hidden">
                <div className="relative flex h-3 min-w-max">
                  {monthLabels.map((month, index) => (
                    <span
                      key={`${month.label}-${index}`}
                      className="absolute font-mono text-[9px] text-muted-foreground"
                      style={{
                        left: `${month.weekIndex * 12}px`,
                      }}
                    >
                      {month.label}
                    </span>
                  ))}
                </div>
              </div>

              <div className="overflow-x-auto pb-1">
                <div
                  role="img"
                  aria-label={`${total.toLocaleString()} GitHub contributions in the last year`}
                  className="flex min-w-max gap-[3px]"
                >
                  {/* Weekday labels */}
                  <div className="mr-1 flex flex-col gap-[3px]">
                    {["", "Mon", "", "Wed", "", "Fri", ""].map(
                      (label, index) => (
                        <span
                          key={index}
                          className="flex h-[9px] w-[17px] items-center font-mono text-[8px] leading-none text-muted-foreground"
                        >
                          {label}
                        </span>
                      )
                    )}
                  </div>

                  {/* Contribution weeks */}
                  {weeks.map((week, weekIndex) => (
                    <div
                      key={weekIndex}
                      className="flex flex-col gap-[3px]"
                    >
                      {week.map((day) => {
                        const level = getLevel(day.count);

                        return (
                          <div
                            key={day.date}
                            title={`${day.count} contributions on ${day.date}`}
                            className="h-[9px] w-[9px] rounded-[2px] transition-transform duration-150 hover:scale-125"
                            style={{
                              backgroundColor: colors[level],
                            }}
                          />
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>

              {/* Contribution summary */}
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                <p className="text-[10px] text-muted-foreground">
                  <span className="font-semibold tabular-nums text-foreground">
                    {total.toLocaleString()}
                  </span>{" "}
                  contributions in the last year
                </p>

                {/* Legend */}
                <div className="flex items-center gap-1.5">
                  <span className="font-mono text-[9px] text-muted-foreground">
                    Less
                  </span>

                  {colors.map((color, index) => (
                    <span
                      key={index}
                      className="h-[8px] w-[8px] rounded-[2px]"
                      style={{ backgroundColor: color }}
                    />
                  ))}

                  <span className="font-mono text-[9px] text-muted-foreground">
                    More
                  </span>
                </div>
              </div>
            </>
          )}

          {!loading && !error && contributions.length === 0 && (
            <p className="py-8 text-center text-[12px] text-muted-foreground">
              No contribution data is available right now.
            </p>
          )}
        </motion.div>
      </motion.div>
    </section>
  );
}
