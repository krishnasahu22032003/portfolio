
"use client";

import { Link } from "next-view-transitions";
import { Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { SiNotion } from "react-icons/si";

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

const primaryLinks = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "Projects", href: "/projects" },
  { label: "Resume", href: "/resume" },
  { label: "Writing", href: "/blogs" },
  { label: "Certificates", href: "/certificate" },
];

const personalLinks = [
  {
    label: "Project archive",
    href: "https://ripple-society-389.notion.site/Krishna-Sahu-3aa5b8b49ee980ce96d3f3e1c7d47bc7",
    external: true,
  },
  { label: "Books", href: "/books" },
  { label: "Movies", href: "/movies" },
  { label: "Gears", href: "/gears" },
];

const socialLinks = [
  {
    label: "X",
    href: "https://x.com/krishnasahu2203",
    icon: XIcon,
  },
  {
    label: "Notion",
    href: "https://ripple-society-389.notion.site/Krishna-Sahu-3aa5b8b49ee980ce96d3f3e1c7d47bc7",
    icon: SiNotion,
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
    icon: MediumIcon,
  },
  {
    label: "Email",
    href: "mailto:krishna.sahu.work@gmail.com",
    icon: Mail,
  },
];

const linkClassName =
  "inline-flex w-fit text-[12px] leading-7 text-muted-foreground transition-colors duration-200 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/50 focus-visible:ring-offset-4";

function FooterLink({
  label,
  href,
  external = false,
}: {
  label: string;
  href: string;
  external?: boolean;
}) {
  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={linkClassName}
      >
        {label}
      </a>
    );
  }

  return (
    <Link href={href} className={linkClassName}>
      {label}
    </Link>
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto w-full max-w-[704px] px-4 py-9 sm:py-11">
        {/* Identity */}
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
          <Link
            href="/"
            aria-label="Home"
            className="w-fit text-[11px] font-medium tracking-[0.14em] text-foreground transition-colors duration-200 hover:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/50 focus-visible:ring-offset-4"
          >
            MONOGRAPH
          </Link>

          <span className="font-mono text-[9px] tracking-[0.1em] text-muted-foreground">
            ENGINEERING · CRAFT · CURIOSITY
          </span>
        </div>

        {/* Navigation */}
        <div className="mt-9 grid grid-cols-1 gap-8 border-t border-border/70 pt-7 sm:mt-10 sm:grid-cols-[1fr_auto] sm:gap-12">
          <div>
            <p className="mb-3 font-mono text-[9px] tracking-[0.14em] text-muted-foreground/70">
              EXPLORE
            </p>

            <nav aria-label="Footer navigation">
              <ul className="flex flex-wrap gap-x-6 gap-y-1">
                {primaryLinks.map((link) => (
                  <li key={link.label}>
                    <FooterLink {...link} />
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="sm:min-w-[145px]">
            <p className="mb-3 font-mono text-[9px] tracking-[0.14em] text-muted-foreground/70">
              BEYOND THE CODE
            </p>

            <ul className="flex flex-wrap gap-x-6 gap-y-1 sm:flex-col sm:gap-0">
              {personalLinks.map((link) => (
                <li key={link.label}>
                  <FooterLink {...link} />
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Social links */}
        <div className="mt-8 flex flex-col gap-3 border-t border-border/70 pt-6 sm:mt-9 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[9px] tracking-[0.14em] text-muted-foreground/70">
            FIND ME ELSEWHERE
          </p>

          <ul className="flex items-center gap-3.5">
            {socialLinks.map(({ label, href, icon: Icon }) => {
              const isEmail = href.startsWith("mailto:");

              return (
                <li key={label}>
                  <a
                    href={href}
                    target={isEmail ? undefined : "_blank"}
                    rel={isEmail ? undefined : "noopener noreferrer"}
                    aria-label={label}
                    title={label}
                    className="flex h-8 w-8 items-center justify-center text-muted-foreground/70 transition-colors duration-200 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/50 focus-visible:ring-offset-4"
                  >
                    <Icon
                      aria-hidden="true"
                      className="h-[15px] w-[15px]"
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Closing line */}
        <div className="mt-8 flex flex-col gap-2.5 border-t border-border/70 pt-5 text-[10px] text-muted-foreground sm:mt-9 sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {new Date().getFullYear()} All rights reserved.
          </span>

          <span className="tracking-wide">
            Built with intention, one iteration at a time.
          </span>
        </div>
      </div>
    </footer>
  );
}
