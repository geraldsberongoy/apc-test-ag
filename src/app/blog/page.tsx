import Link from "next/link"
import { BookOpen, Calendar, Clock, ArrowRight } from "lucide-react"
import { createClient } from "@/utils/supabase/server"

export interface BlogPost {
  id: string
  title: string
  slug: string
  content: string
  excerpt: string
  cover_image?: string | null
  published: boolean
  published_at?: string | null
  tags: string[]
  created_at: string
}

// Fallback high-quality static blog posts matching design system
const defaultBlogs: BlogPost[] = [
  {
    id: "blog-1",
    title: "Mastering Next.js Server Components & Suspense",
    slug: "mastering-nextjs-server-components-suspense",
    excerpt: "A deep dive into React Server Components (RSC), Suspense streaming, and how to optimize personal platforms for sub-100ms load times.",
    content: "Content placeholder",
    cover_image: null,
    published: true,
    published_at: "2024-04-10T14:30:00Z",
    tags: ["Next.js", "React 19", "Web Performance"],
    created_at: "2024-04-10T14:30:00Z"
  },
  {
    id: "blog-2",
    title: "Bypassing Password Vulnerabilities with Passwordless WebAuthn",
    slug: "passwordless-webauthn-guide",
    excerpt: "An architectural review of FIDO2 protocols, public-key cryptography, and building secure biometric login systems with Rust.",
    content: "Content placeholder",
    cover_image: null,
    published: true,
    published_at: "2024-02-18T09:00:00Z",
    tags: ["Security", "WebAuthn", "Rust"],
    created_at: "2024-02-18T09:00:00Z"
  },
  {
    id: "blog-3",
    title: "Designing for the Edge: Speed, Caching, and Global Middleware",
    slug: "designing-for-the-edge-caching",
    excerpt: "Understanding Next.js Edge Middleware, Supabase SSR session validation, and how to maintain user sessions across globally distributed edge nodes.",
    content: "Content placeholder",
    cover_image: null,
    published: true,
    published_at: "2023-12-05T11:15:00Z",
    tags: ["Architecture", "Supabase", "Cloudflare"],
    created_at: "2023-12-05T11:15:00Z"
  }
]

export const dynamic = "force-dynamic"

export const metadata = {
  title: "Blog & Technical Writing | Gerald S. Berongoy",
  description: "Insights on full-stack architecture, next.js server components, database security and minimalist engineering.",
}

// Quick helper to estimate read time
function getReadTime(content: string = ""): string {
  const wordsPerMinute = 200
  const words = content.trim().split(/\s+/).length
  const minutes = Math.ceil(words / wordsPerMinute)
  return `${minutes < 1 ? 1 : minutes} min read`
}

export default async function BlogPage() {
  let posts: BlogPost[] = []

  try {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from("blogs")
      .select("*")
      .eq("published", true)
      .order("published_at", { ascending: false })

    if (error) {
      console.warn("Supabase query error, falling back to static blogs:", error)
      posts = defaultBlogs
    } else if (data && data.length > 0) {
      posts = data
    } else {
      posts = defaultBlogs
    }
  } catch (error) {
    console.error("Failed to fetch blog posts from database, using fallbacks:", error)
    posts = defaultBlogs
  }

  return (
    <div className="w-full min-h-screen py-16 md:py-24 relative">
      {/* Background ambient decorative glows */}
      <div className="absolute top-10 left-1/4 glow-accent opacity-20 dark:opacity-10" />
      <div className="absolute bottom-20 right-1/4 glow-accent opacity-30 dark:opacity-15" />

      <main className="max-w-4xl mx-auto px-6 relative z-10">
        {/* Header Title */}
        <div className="flex flex-col items-start mb-16 max-w-2xl">
          <div className="flex items-center gap-2 text-zinc-900 dark:text-zinc-100 mb-3">
            <BookOpen className="w-5 h-5 text-emerald-500" />
            <span className="font-mono text-xs font-bold tracking-widest text-emerald-500 dark:text-emerald-400 uppercase">
              Technical Writing
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50 mb-6">
            Insights & Architecture.
          </h1>
          <p className="text-base leading-relaxed text-zinc-500 dark:text-zinc-400">
            Deep dives into frontend engineering, server-side development, database paradigms, and security protocols.
          </p>
        </div>

        {/* Blog Posts Grid/List */}
        <div className="flex flex-col gap-10">
          {posts.map((post) => (
            <article
              key={post.id}
              className="group p-6 md:p-8 rounded-2xl border border-zinc-200/60 dark:border-zinc-800/80 bg-white/50 dark:bg-zinc-900/30 hover:border-emerald-500/50 dark:hover:border-emerald-400/50 hover:shadow-md transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Meta details */}
                <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-zinc-400 dark:text-zinc-500 mb-4">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>
                      {new Date(post.published_at || post.created_at).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </span>
                  </div>
                  <span className="text-zinc-200 dark:text-zinc-800">•</span>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{getReadTime(post.content || post.excerpt)}</span>
                  </div>
                </div>

                {/* Post Title */}
                <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50 mb-3 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                  <Link href={`/blog/${post.slug}`}>
                    {post.title}
                  </Link>
                </h2>

                {/* Excerpt */}
                <p className="text-sm leading-relaxed text-zinc-500 dark:text-zinc-400 mb-6">
                  {post.excerpt}
                </p>
              </div>

              {/* Tags & Action Link */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-zinc-100 dark:border-zinc-800/30">
                <div className="flex flex-wrap gap-1.5">
                  {post.tags?.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-mono font-medium px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <Link
                  href={`/blog/${post.slug}`}
                  className="text-xs font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5 group-hover:gap-2.5 transition-all cursor-pointer"
                >
                  Read Article
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </main>
    </div>
  )
}
