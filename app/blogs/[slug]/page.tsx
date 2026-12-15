
import fs from "fs"
import path from "path"
import { notFound } from "next/navigation"
import { MDXRemote } from "next-mdx-remote/rsc"
import { Link } from "next-view-transitions"
import { ArrowLeft } from "lucide-react"
import { blogs } from "@/lib/Blog"
import CodeBlock from "@/components/ui/CodeBlock"

const BLOGS_DIRECTORY = path.join(process.cwd(), "content/blogs")

type Props = {
  params: Promise<{ slug: string }>
}

export const generateStaticParams = () => {
  return blogs.map((blog) => ({ slug: blog.slug }))
}

export const generateMetadata = async ({ params }: Props) => {
  const { slug } = await params
  const blog = blogs.find((b) => b.slug === slug)

  if (!blog) return {}

  return {
    title: blog.title,
    description: blog.description,
  }
}

const getBlogContent = (slug: string): string | null => {
  const fullPath = path.join(BLOGS_DIRECTORY, `${slug}.mdx`)

  if (!fs.existsSync(fullPath)) return null

  return fs.readFileSync(fullPath, "utf8")
}

const BlogPostPage = async ({ params }: Props) => {
  const { slug } = await params
  const blog = blogs.find((b) => b.slug === slug)

  if (!blog) notFound()

  const content = getBlogContent(blog.slug)

  if (!content) notFound()

  return (
    <section className="mx-auto w-full max-w-2xl min-w-0 pb-20 pt-6 sm:pb-24 sm:pt-8">
      {/* Article header */}
      <header>
        <h1 className="text-[clamp(1.8rem,3.8vw,2.25rem)] font-medium leading-[1.15] tracking-[-0.05em] text-foreground">
          {blog.title}
        </h1>

        <p className="mt-3 max-w-[520px] text-[13px] leading-[1.8] text-muted-foreground sm:text-sm">
          {blog.description}
        </p>
      </header>

      {/* Article content */}
      <article
        className="
          prose prose-neutral dark:prose-invert
          mt-10 max-w-none
          prose-headings:font-medium
          prose-headings:leading-[1.3]
          prose-headings:tracking-[-0.035em]
          prose-headings:text-foreground
          prose-h2:mb-4
          prose-h2:mt-12
          prose-h2:text-[21px]
          prose-h3:mb-3
          prose-h3:mt-9
          prose-h3:text-[17px]
          prose-p:text-[14px]
          prose-p:leading-[1.9]
          prose-p:text-muted-foreground
          prose-a:text-foreground
          prose-a:underline-offset-4
          prose-strong:font-semibold
          prose-strong:text-foreground
          prose-li:text-[14px]
          prose-li:leading-[1.85]
          prose-li:text-muted-foreground
          prose-blockquote:border-border
          prose-blockquote:text-muted-foreground
          prose-hr:border-border
          prose-code:text-foreground
          prose-pre:rounded-xl
          prose-pre:border
          prose-pre:border-border
          prose-pre:bg-muted/40
        "
      >
        <MDXRemote
          source={content}
          components={{ pre: CodeBlock }}
        />
      </article>

      {/* Back navigation */}
      <div className="mt-14 border-t border-border pt-6">
        <Link
          href="/blogs"
          className="group inline-flex items-center gap-2 text-[12px] font-medium text-muted-foreground transition-colors duration-200 hover:text-foreground"
        >
          <ArrowLeft
            size={13}
            className="transition-transform duration-300 group-hover:-translate-x-1"
          />
          All writing
        </Link>
      </div>
    </section>
  )
}

export default BlogPostPage
