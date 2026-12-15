
"use client"

import { useState, useEffect, isValidElement, ReactNode } from "react"
import { Check, Copy } from "lucide-react"

type PreProps = {
  children?: ReactNode
}

const extractText = (node: ReactNode): string => {
  if (typeof node === "string") return node
  if (typeof node === "number") return String(node)

  if (Array.isArray(node)) {
    return node.map(extractText).join("")
  }

  if (isValidElement(node)) {
    const props = node.props as { children?: ReactNode }
    return extractText(props.children)
  }

  return ""
}

const getLanguage = (node: ReactNode): string => {
  if (!isValidElement(node)) return ""

  const props = node.props as { className?: string }
  const match = props.className?.match(/language-([\w-]+)/)

  if (!match) return ""

  const language = match[1].toLowerCase()

  const labels: Record<string, string> = {
    ts: "TypeScript",
    tsx: "TSX",
    js: "JavaScript",
    jsx: "JSX",
    json: "JSON",
    css: "CSS",
    scss: "SCSS",
    html: "HTML",
    bash: "Shell",
    sh: "Shell",
    shell: "Shell",
    yaml: "YAML",
    yml: "YAML",
    md: "Markdown",
    mdx: "MDX",
    sql: "SQL",
    python: "Python",
    py: "Python",
    rust: "Rust",
    go: "Go",
    java: "Java",
    cpp: "C++",
    c: "C",
  }

  return labels[language] ?? language.charAt(0).toUpperCase() + language.slice(1)
}

const CodeBlock = ({ children }: PreProps) => {
  const [copied, setCopied] = useState(false)
  const [copyFailed, setCopyFailed] = useState(false)

  const codeText = extractText(children).replace(/\n$/, "")
  const language = getLanguage(children)

  useEffect(() => {
    if (!copied && !copyFailed) return

    const timeout = window.setTimeout(() => {
      setCopied(false)
      setCopyFailed(false)
    }, 1800)

    return () => window.clearTimeout(timeout)
  }, [copied, copyFailed])

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(codeText)
      setCopied(true)
      setCopyFailed(false)
    } catch {
      setCopied(false)
      setCopyFailed(true)
    }
  }

  return (
    <div className="not-prose group/code my-7 min-w-0 overflow-hidden rounded-lg border border-border bg-muted/20">
      {/* Code header */}
      <div className="flex min-h-10 items-center justify-between border-b border-border px-3.5 sm:px-4">
        <span className="font-mono text-[10px] font-medium tracking-wide text-muted-foreground">
          {language || "TEXT"}
        </span>

        <button
          type="button"
          onClick={handleCopy}
          disabled={copied}
          aria-label={
            copied
              ? "Code copied"
              : copyFailed
                ? "Copy failed, try again"
                : "Copy code"
          }
          className="inline-flex min-h-8 items-center gap-1.5 rounded-md px-2 text-[11px] font-medium text-muted-foreground transition-colors duration-200 hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-default"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-foreground" />
              <span className="text-foreground">Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>{copyFailed ? "Try again" : "Copy"}</span>
            </>
          )}
        </button>
      </div>

      {/* Code content */}
      <pre className="m-0 overflow-x-auto overscroll-x-contain px-3.5 py-4 text-[12px] leading-[1.85] text-foreground sm:px-4 sm:py-5 sm:text-[13px]">
        <code className="block min-w-0 whitespace-pre font-mono">
          {codeText}
        </code>
      </pre>
    </div>
  )
}

export default CodeBlock
