import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, Calendar, Clock, BookOpen } from "lucide-react"
import { createClient } from "@/utils/supabase/server"
import { marked } from "marked"
import { ReadingProgressBar } from "@/components/ReadingProgressBar"
import { BlogPost } from "../page"

// Fallback high-quality static blog posts matching design system
const defaultBlogs: BlogPost[] = [
  {
    id: "blog-1",
    title: "Mastering Next.js Server Components & Suspense",
    slug: "mastering-nextjs-server-components-suspense",
    excerpt: "A deep dive into React Server Components (RSC), Suspense streaming, and how to optimize personal platforms for sub-100ms load times.",
    content: `## Modern React Architecture

React Server Components (RSCs) represent a paradigm shift in how we build user interfaces. By moving rendering to the server, we eliminate client-side hydration overhead, reduce bundle sizes, and dramatically improve initial load speeds.

### Key Benefits of RSCs
* **Zero Client-Side JavaScript:** Only components tagged with \`"use client"\` ship JS to the client.
* **Direct Database Access:** Query databases securely directly inside your React components.
* **Automatic Code Splitting:** Code splitting is handled at the component boundaries out-of-the-box.

> RSCs do not replace client-side components; they complement them. Use Server Components by default, and introduce Client Components only when you require interactive client behaviors like \`useState\`, \`useEffect\`, or browser API integrations.

\`\`\`typescript
// src/app/page.tsx (Server Component)
import { createClient } from "@/utils/supabase/server"

export default async function Page() {
  const supabase = await createClient()
  const { data } = await supabase.from("projects").select("*")
  
  return (
    <main>
      <h1>Server rendered catalog</h1>
      {/* ... */}
    </main>
  )
}
\`\`\`

By coupling RSCs with Supabase, we achieve lightning fast page rendering that elevates personal portfolios and enterprise projects alike.`,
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
    content: `## The Era of Passwordless Security

Passwords are the single biggest point of failure in modern cyber defense. Phishing, credential stuffing, and poor user hygiene lead to massive data breaches daily. Bypassing passwords completely via cryptographic authentication is no longer optional.

### Introducing WebAuthn & FIDO2
WebAuthn (Web Authentication) is a web standard published by the W3C. It allows servers to register and authenticate users using public-key cryptography instead of passwords.

1. **Registration:** The client creates a new cryptographic keypair. The private key remains securely inside the authenticator's hardware security module (e.g., TPM, Secure Enclave), while the public key is sent to the server.
2. **Authentication:** The server issues a challenge. The client signs this challenge with the private key (triggered by biometric scan) and returns the signature, which the server validates using the public key.

> **Zero Knowledge:** The server never stores credentials or biometric data, making credential theft completely impossible.

Let's build a simple challenge verification check using a Rust server example:

\`\`\`rust
// Rust edge verification endpoint
use webauthn_rs::prelude::*;

pub async fn verify_assertion(
    webauthn: &WebAuthn,
    passkey: &Passkey,
    state: &AuthenticationState,
    response: &PublicKeyCredential
) -> Result<AuthenticationResult, WebauthnError> {
    // Perform challenge signature validation on the edge node
    webauthn.finish_authentication(response, state, |id| {
        if id == &passkey.cred_id {
            Ok(passkey.clone())
        } else {
            Err(WebauthnError::CredentialNotRegistered)
        }
    })
}
\`\`\`

By migrating auth systems to biometric WebAuthn standards, we provide both high friction resistance to malicious attackers and zero friction access to legitimate visitors.`,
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
    content: `## Geo-Distributed Edge Computing

Edge runtimes have redefined web performance. Instead of routing all requests to a single origin server in a far-away region, Edge computing evaluates code and delivers cached data as close to the user's browser as possible.

### The Challenge of Distributed Sessions
However, caching dynamic pages at the edge introduces session state synchronization challenges. How do we ensure that user dashboards show accurate authenticated profiles without making slow trips back to a central SQL database?

* **Supabase SSR Clients:** By keeping cookie sessions inside cookies that are synchronized with the request header, our middleware can verify jwt signatures instantly on edge nodes without connecting to the main Postgres server.
* **On-Demand Cache Revalidation:** Utilize tags (\`revalidateTag\`) or pathways (\`revalidatePath\`) to purge edge cache when the admin performs edits in the database.

> By combining edge routing with custom middle-tier refresh tokens, we achieve sub-15ms server responses across Vercel's global CDN locations.

Let's see how our Edge Middleware intercepts the request path:

\`\`\`typescript
// src/middleware.ts
import { NextResponse, type NextRequest } from 'next/server'
import { createServerClient } from '@supabase/ssr'

export async function middleware(request: NextRequest) {
  // Edge middleware executes within 10ms
  const response = NextResponse.next()
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { cookies: { /* cookie storage sync */ } }
  )
  
  await supabase.auth.getUser()
  return response
}
\`\`\`

Caching strategies are only as good as their validation pipelines. Proper edge middleware configuration balances speed with perfect data consistency.`,
    cover_image: null,
    published: true,
    published_at: "2023-12-05T11:15:00Z",
    tags: ["Architecture", "Supabase", "Cloudflare"],
    created_at: "2023-12-05T11:15:00Z"
  }
]

export const dynamic = "force-dynamic"

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params
  
  let post: BlogPost | undefined
  try {
    const supabase = await createClient()
    const { data } = await supabase
      .from("blogs")
      .select("*")
      .eq("slug", slug)
      .single()
      
    if (data) {
      post = data
    } else {
      post = defaultBlogs.find((b) => b.slug === slug)
    }
  } catch {
    post = defaultBlogs.find((b) => b.slug === slug)
  }

  return {
    title: post ? `${post.title} | Technical Blog` : "Technical Blog",
    description: post ? post.excerpt : "Gerald S. Berongoy's Professional Blog Showcase."
  }
}

// Quick helper to estimate read time
function getReadTime(content: string = ""): string {
  const wordsPerMinute = 200
  const words = content.trim().split(/\s+/).length
  const minutes = Math.ceil(words / wordsPerMinute)
  return `${minutes < 1 ? 1 : minutes} min read`
}

export default async function BlogPostDetailPage({ params }: PageProps) {
  const { slug } = await params

  let post: BlogPost | null = null

  try {
    const supabase = await createClient()
    const { data } = await supabase
      .from("blogs")
      .select("*")
      .eq("slug", slug)
      .maybeSingle()
      
    if (data) {
      post = data
    } else {
      post = defaultBlogs.find((b) => b.slug === slug) || null
    }
  } catch (error) {
    console.error("Failed to query blog post by slug, using fallbacks:", error)
    post = defaultBlogs.find((b) => b.slug === slug) || null
  }

  if (!post) {
    notFound()
  }

  // Parse markdown content safely
  const parsedContent = await marked.parse(post.content || "")

  return (
    <div className="w-full min-h-screen py-12 md:py-20 relative">
      {/* Immersive Scroll Progress Indicator */}
      <ReadingProgressBar />

      {/* Decorative Glows */}
      <div className="absolute top-20 right-10 glow-accent opacity-20 dark:opacity-10" />

      <main className="max-w-2xl mx-auto px-6 relative z-10">
        {/* Back Link */}
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors mb-10 group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Blog
        </Link>

        {/* Article Meta Header */}
        <header className="mb-10 pb-6 border-b border-zinc-200/50 dark:border-zinc-800/50">
          <div className="flex items-center gap-2 text-xs font-mono text-zinc-400 dark:text-zinc-500 mb-4">
            <BookOpen className="w-3.5 h-3.5 text-emerald-500" />
            <span>
              {new Date(post.published_at || post.created_at).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </span>
            <span>•</span>
            <div className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              <span>{getReadTime(post.content || post.excerpt)}</span>
            </div>
          </div>

          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight leading-tight text-zinc-900 dark:text-zinc-50 mb-4">
            {post.title}
          </h1>

          <p className="text-sm font-medium leading-relaxed text-zinc-500 dark:text-zinc-400 italic">
            &ldquo;{post.excerpt}&rdquo;
          </p>

          <div className="flex flex-wrap gap-1.5 mt-6">
            {post.tags?.map((tag) => (
              <span
                key={tag}
                className="text-[10px] font-mono font-medium px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400"
              >
                {tag}
              </span>
            ))}
          </div>
        </header>

        {/* Cover image if available */}
        {post.cover_image && (
          <div className="w-full overflow-hidden rounded-2xl border border-zinc-200/50 dark:border-zinc-800/80 bg-zinc-100 dark:bg-zinc-900 mb-10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={post.cover_image}
              alt={post.title}
              className="w-full h-auto object-cover max-h-[300px]"
            />
          </div>
        )}

        {/* Markdown Rendered Content */}
        <article 
          className="prose dark:prose-invert text-zinc-700 dark:text-zinc-300 leading-relaxed font-sans"
          dangerouslySetInnerHTML={{ __html: parsedContent }}
        />
      </main>
    </div>
  )
}
