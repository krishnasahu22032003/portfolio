
"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Code2,
  Workflow,
  Database,
  BrainCircuit,
  Server,
  Cloud,
} from "lucide-react";
import * as SimpleIcons from "react-icons/si";
import type { IconType } from "react-icons";

const stack = [
  {
    index: "01",
    label: "Languages",
    items: [
      { name: "TypeScript", href: "https://www.typescriptlang.org" },
      { name: "JavaScript", href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
      { name: "SQL", href: "https://en.wikipedia.org/wiki/SQL" },
    ],
  },
  {
    index: "02",
    label: "Frontend",
    items: [
      { name: "React", href: "https://react.dev" },
      { name: "Next.js", href: "https://nextjs.org" },
      { name: "Tailwind CSS", href: "https://tailwindcss.com" },
      { name: "shadcn/ui", href: "https://ui.shadcn.com" },
      { name: "Redux Toolkit", href: "https://redux-toolkit.js.org" },
      { name: "TanStack Query", href: "https://tanstack.com/query" },
      { name: "Zustand", href: "https://zustand-demo.pmnd.rs" },
      { name: "Framer Motion", href: "https://motion.dev" },
      { name: "GSAP", href: "https://gsap.com" },
    ],
  },
  {
    index: "03",
    label: "Backend",
    items: [
      { name: "Node.js", href: "https://nodejs.org" },
      { name: "Express", href: "https://expressjs.com" },
      { name: "REST APIs", href: "https://restfulapi.net" },
      { name: "GraphQL", href: "https://graphql.org" },
      { name: "WebSockets", href: "https://socket.io" },
      { name: "WebRTC", href: "https://webrtc.org" },
      { name: "Kafka", href: "https://kafka.apache.org" },
      { name: "BullMQ", href: "https://bullmq.io" },
      { name: "Microservices", href: "https://microservices.io" },
      { name: "Authentication", href: "https://oauth.net/2/" },
      { name: "Zod", href: "https://zod.dev" },
      { name: "System Design", href: "https://martinfowler.com" },
    ],
  },
  {
    index: "04",
    label: "Databases",
    items: [
      { name: "PostgreSQL", href: "https://www.postgresql.org" },
      { name: "MongoDB", href: "https://www.mongodb.com" },
      { name: "Redis", href: "https://redis.io" },
      { name: "Prisma", href: "https://www.prisma.io" },
      { name: "Mongoose", href: "https://mongoosejs.com" },
      { name: "MySQL", href: "https://www.mysql.com" },
    ],
  },
  {
    index: "05",
    label: "Cloud & DevOps",
    items: [
      { name: "AWS", href: "https://aws.amazon.com" },
      { name: "Docker", href: "https://www.docker.com" },
      { name: "Kubernetes", href: "https://kubernetes.io" },
      { name: "Terraform", href: "https://www.terraform.io" },
      { name: "ArgoCD", href: "https://argo-cd.readthedocs.io" },
      { name: "GitOps", href: "https://opengitops.dev" },
      { name: "GitHub Actions", href: "https://github.com/features/actions" },
      { name: "CI/CD", href: "https://en.wikipedia.org/wiki/CI/CD" },
      { name: "NGINX", href: "https://nginx.org" },
      { name: "Linux", href: "https://kernel.org" },
      { name: "PM2", href: "https://pm2.keymetrics.io" },
      { name: "Prometheus", href: "https://prometheus.io" },
      { name: "Grafana", href: "https://grafana.com" },
      { name: "New Relic", href: "https://newrelic.com" },
      { name: "Git", href: "https://git-scm.com" },
      { name: "GitHub", href: "https://github.com" },
    ],
  },
  {
    index: "06",
    label: "AI Engineering",
    items: [
      { name: "OpenAI", href: "https://platform.openai.com" },
      { name: "LangChain", href: "https://www.langchain.com" },
      { name: "LangGraph", href: "https://langchain-ai.github.io/langgraph/" },
      { name: "RAG", href: "https://en.wikipedia.org/wiki/Retrieval-augmented_generation" },
      { name: "MCP", href: "https://modelcontextprotocol.io" },
      { name: "Vector Databases", href: "https://www.pinecone.io" },
      { name: "AI Agents", href: "https://langchain-ai.github.io/langgraph/" },
      { name: "Prompt Engineering", href: "https://platform.openai.com/docs/guides/prompt-engineering" },
      { name: "AI Workflows", href: "https://www.langchain.com" },
    ],
  },
] as const;

const ease = [0.16, 1, 0.3, 1] as const;

const simpleIcons = SimpleIcons as unknown as Record<string, IconType>;

const technologyIconNames: Record<string, string> = {
  TypeScript: "SiTypescript",
  JavaScript: "SiJavascript",
  React: "SiReact",
  "Next.js": "SiNextdotjs",
  "Tailwind CSS": "SiTailwindcss",
  "shadcn/ui": "SiShadcnui",
  "Redux Toolkit": "SiRedux",
  "TanStack Query": "SiTanstackquery",
  Zustand: "SiZustand",
  "Framer Motion": "SiFramer",
  GSAP: "SiGreensock",

  "Node.js": "SiNodedotjs",
  Express: "SiExpress",
  GraphQL: "SiGraphql",
  WebSockets: "SiSocketdotio",
  Kafka: "SiApachekafka",
  Zod: "SiZod",

  PostgreSQL: "SiPostgresql",
  MongoDB: "SiMongodb",
  Redis: "SiRedis",
  Prisma: "SiPrisma",
  MySQL: "SiMysql",

  AWS: "SiAmazonaws",
  Docker: "SiDocker",
  Kubernetes: "SiKubernetes",
  Terraform: "SiTerraform",
  ArgoCD: "SiArgocd",
  Git: "SiGit",
  "GitHub Actions": "SiGithubactions",
  NGINX: "SiNginx",
  Linux: "SiLinux",
  Prometheus: "SiPrometheus",
  Grafana: "SiGrafana",
  "New Relic": "SiNewrelic",
  GitHub: "SiGithub",

  OpenAI: "SiOpenai",
  LangChain: "SiLangchain",
};

const fallbackIcons = {
  Languages: Code2,
  Frontend: Workflow,
  Backend: Server,
  Databases: Database,
  "Cloud & DevOps": Cloud,
  "AI Engineering": BrainCircuit,
};

const sectionVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const rowVariants = {
  hidden: {
    opacity: 0,
    y: 10,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease,
    },
  },
};

const badgeContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.025,
    },
  },
};

const badgeVariants = {
  hidden: {
    opacity: 0,
    y: 4,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.3,
      ease,
    },
  },
};

export default function Stack() {
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <section
      id="stack"
      aria-labelledby="stack-heading"
      className="mx-auto mt-7 w-full max-w-2xl min-w-0 pb-10 sm:mt-9 sm:pb-14"
    >
      {/* Section introduction */}
      <motion.div
        initial={reduceMotion ? false : "hidden"}
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={sectionVariants}
      >
        <motion.div
          variants={rowVariants}
          className="mb-5 flex items-center gap-3"
        >
          <span className="font-mono text-[10px] tabular-nums tracking-[0.16em] text-muted-foreground">
            04
          </span>

          <span className="h-px w-7 bg-border" />

          <span className="font-mono text-[10px] tracking-[0.16em] text-muted-foreground">
            TECH STACK
          </span>
        </motion.div>

        <motion.h2
          id="stack-heading"
          variants={rowVariants}
          className="text-[clamp(1.8rem,3.8vw,2.25rem)] font-medium leading-[1.15] tracking-[-0.05em] text-foreground"
        >
          Tools behind the work.
        </motion.h2>

        <motion.p
          variants={rowVariants}
          className="mt-3 max-w-[390px] text-[13px] leading-[1.8] text-muted-foreground sm:text-sm"
        >
          A considered toolkit for building interfaces, engineering systems,
          and shipping reliable products.
        </motion.p>
      </motion.div>

      {/* Technology categories */}
      <motion.div
        initial={reduceMotion ? false : "hidden"}
        whileInView="visible"
        viewport={{ once: true, amount: 0.08 }}
        variants={sectionVariants}
        className="mt-7 border-t border-border"
      >
        {stack.map((group) => {
          const FallbackIcon =
            fallbackIcons[group.label as keyof typeof fallbackIcons] ?? Code2;

          return (
            <motion.div
              key={group.index}
              variants={rowVariants}
              className="group/row grid grid-cols-1 gap-2.5 border-b border-border/80 py-4 sm:grid-cols-[125px_minmax(0,1fr)] sm:gap-5 sm:py-[18px]"
            >
              {/* Category label */}
              <div className="flex items-center gap-3 sm:block">
                <span className="font-mono text-[10px] tabular-nums tracking-[0.08em] text-muted-foreground/50 transition-colors duration-300 group-hover/row:text-muted-foreground">
                  {group.index}
                </span>

                <h3 className="text-[12px] font-semibold tracking-[-0.01em] text-foreground sm:mt-1.5 sm:text-[13px]">
                  {group.label}
                </h3>
              </div>

              {/* Technology badges */}
              <motion.div
                initial={reduceMotion ? false : "hidden"}
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
                variants={badgeContainerVariants}
                className="flex min-w-0 flex-wrap items-center gap-1.5"
              >
                {group.items.map((tech) => {
                  const Icon = technologyIconNames[tech.name]
                    ? simpleIcons[technologyIconNames[tech.name]]
                    : undefined;

                  return (
                    <motion.a
                      key={tech.name}
                      variants={badgeVariants}
                      href={tech.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${tech.name} — opens in a new tab`}
                      className="group/tech inline-flex min-h-[27px] items-center gap-1.5 rounded-[5px] border border-border/70 bg-card/50 px-2 py-1 text-[10.5px] font-medium leading-none text-muted-foreground transition-colors duration-200 hover:border-foreground/25 hover:bg-muted/70 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2"
                    >
                      {Icon ? (
                        <Icon
                          size={11}
                          color="currentColor"
                          aria-hidden="true"
                          className="shrink-0 opacity-70 transition-opacity duration-200 group-hover/tech:opacity-100"
                        />
                      ) : (
                        <FallbackIcon
                          size={11}
                          strokeWidth={1.8}
                          aria-hidden="true"
                          className="shrink-0 opacity-65"
                        />
                      )}

                      <span>{tech.name}</span>

                      <ArrowUpRight
                        size={9}
                        strokeWidth={1.8}
                        aria-hidden="true"
                        className="ml-0.5 shrink-0 -translate-y-0.5 translate-x-0.5 opacity-0 transition-all duration-200 group-hover/tech:translate-x-0 group-hover/tech:translate-y-0 group-hover/tech:opacity-60"
                      />
                    </motion.a>
                  );
                })}
              </motion.div>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
