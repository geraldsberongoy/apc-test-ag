import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, Github, ExternalLink, Cpu, Info } from "lucide-react"
import { createClient } from "@/utils/supabase/server"
import { marked } from "marked"
import { Project } from "@/components/ProjectsGrid"

// Fallback high-quality static projects matching premium design themes
const defaultProjects: Project[] = [
  {
    id: "f1b1b1b1-1111-1111-1111-111111111111",
    title: "EcoAnalytics Platform",
    slug: "ecoanalytics-platform",
    description: "A real-time environmental monitoring dashboard tracking carbon footprints and emissions across global cloud infrastructure.",
    problem_statement: "Enterprises struggle to monitor and quantify the environmental impact of their distributed cloud infrastructure, leading to inefficient resource usage and missing carbon offset goals.",
    solution_details: "EcoAnalytics hooks into AWS, GCP, and Azure telemetry APIs to calculate real-time server power draw, converting it into carbon equivalent metrics using local grid emissions data. It provides an intuitive glassmorphic dashboard with actionable insights.",
    cover_image: null,
    live_url: "https://ecoanalytics.example.com",
    github_url: "https://github.com/geraldberongoy/ecoanalytics",
    tags: ["Next.js", "Supabase", "Tailwind CSS", "GCP API", "Chart.js"],
    is_featured: true,
    created_at: "2024-03-01T00:00:00Z"
  },
  {
    id: "f2b2b2b2-2222-2222-2222-222222222222",
    title: "SecureAuth Protocol",
    slug: "secureauth-protocol",
    description: "An open-source, passwordless biometric authentication engine designed for ultra-secure enterprise login systems.",
    problem_statement: "Traditional multi-factor authentication systems are prone to phishing attacks, credential stuffing, and high friction for users.",
    solution_details: "SecureAuth implements WebAuthn and FIDO2 standards to deliver seamless, zero-knowledge biometric logins (Touch ID/Face ID). Built with Rust and optimized for edge rendering to minimize latency.",
    cover_image: null,
    live_url: "https://secureauth.example.com",
    github_url: "https://github.com/geraldberongoy/secureauth",
    tags: ["Rust", "TypeScript", "WebAuthn", "Cloudflare Workers", "WebRTC"],
    is_featured: false,
    created_at: "2024-01-15T00:00:00Z"
  },
  {
    id: "f3b3b3b3-3333-3333-3333-333333333333",
    title: "Aura UI Design System",
    slug: "aura-ui-design-system",
    description: "A highly customizable, accessible, and premium glassmorphic React component library optimized for Next.js App Router.",
    problem_statement: "Most UI libraries are heavy, difficult to style for dark mode, or lack consistent smooth transitions, which impacts the premium aesthetic and feel of modern apps.",
    solution_details: "Aura UI leverages Tailwind CSS variables, Framer Motion, and Radix Primitives to offer an ultra-performance component set. Completely compatible with React Server Components, boasting perfect contrast ratios and keyboard navigability.",
    cover_image: null,
    live_url: "https://aura-ui.example.com",
    github_url: "https://github.com/geraldberongoy/aura-ui",
    tags: ["React 19", "Tailwind CSS", "Framer Motion", "Radix UI", "ESLint"],
    is_featured: true,
    created_at: "2023-11-10T00:00:00Z"
  }
]

export const dynamic = "force-dynamic"

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params
  
  // Find project
  let project: Project | undefined
  try {
    const supabase = await createClient()
    const { data } = await supabase
      .from("projects")
      .select("*")
      .eq("slug", slug)
      .single()
      
    if (data) {
      project = data
    } else {
      project = defaultProjects.find((p) => p.slug === slug)
    }
  } catch {
    project = defaultProjects.find((p) => p.slug === slug)
  }

  return {
    title: project ? `${project.title} | Case Study` : "Case Study",
    description: project ? project.description : "Personal Portfolio Case Study detail view."
  }
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params

  let project: Project | null = null

  try {
    const supabase = await createClient()
    const { data } = await supabase
      .from("projects")
      .select("*")
      .eq("slug", slug)
      .maybeSingle()
      
    if (data) {
      project = data
    } else {
      project = defaultProjects.find((p) => p.slug === slug) || null
    }
  } catch (error) {
    console.error("Failed to query project by slug, using fallbacks:", error)
    project = defaultProjects.find((p) => p.slug === slug) || null
  }

  if (!project) {
    notFound()
  }

  // Parse Markdown Content
  const parsedSolution = await marked.parse(project.solution_details || "")

  return (
    <div className="w-full min-h-screen py-12 md:py-20 relative">
      <div className="absolute top-20 left-10 glow-accent opacity-20 dark:opacity-10" />

      <main className="max-w-4xl mx-auto px-6 relative z-10">
        {/* Back navigation */}
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors mb-10 group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Projects
        </Link>

        {/* Header section */}
        <header className="mb-10">
          <div className="flex items-center gap-2 mb-3">
            <span className="font-mono text-xs font-bold tracking-widest text-emerald-500 dark:text-emerald-400 uppercase">
              Case Study Showcase
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50 mb-6">
            {project.title}
          </h1>
          <p className="text-lg leading-relaxed text-zinc-600 dark:text-zinc-300">
            {project.description}
          </p>
        </header>

        {/* Cover Image / Sleek Placeholder */}
        <div className="aspect-video w-full overflow-hidden rounded-2xl border border-zinc-200/50 dark:border-zinc-800/80 bg-zinc-100 dark:bg-zinc-900 mb-12 relative">
          {project.cover_image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={project.cover_image}
              alt={project.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center text-zinc-400 dark:text-zinc-600 relative overflow-hidden">
              <Cpu className="w-16 h-16 mb-4 text-emerald-500/80 dark:text-emerald-400/80" />
              <span className="text-sm font-mono tracking-widest uppercase z-10">Technical Architecture</span>
              <div className="absolute inset-0 bg-gradient-to-tr from-zinc-200/50 to-emerald-500/5 dark:from-zinc-950/50 dark:to-emerald-500/5 opacity-80" />
            </div>
          )}
        </div>

        {/* Project Meta Information Panel */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6 rounded-2xl border border-zinc-200/60 dark:border-zinc-800/80 bg-zinc-50/50 dark:bg-zinc-900/30 mb-12">
          <div>
            <span className="text-[10px] font-mono font-bold text-zinc-400 dark:text-zinc-500 uppercase block mb-1">
              Tech Stack
            </span>
            <div className="flex flex-wrap gap-1">
              {project.tags?.map((tag) => (
                <span
                  key={tag}
                  className="text-xs font-mono font-medium px-2.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div>
            <span className="text-[10px] font-mono font-bold text-zinc-400 dark:text-zinc-500 uppercase block mb-1">
              Published On
            </span>
            <span className="text-sm font-semibold text-zinc-800 dark:text-zinc-200">
              {new Date(project.created_at).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </span>
          </div>
          <div>
            <span className="text-[10px] font-mono font-bold text-zinc-400 dark:text-zinc-500 uppercase block mb-1">
              Project Access
            </span>
            <div className="flex items-center gap-3">
              {project.github_url && (
                <a
                  href={project.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-xs font-bold text-zinc-600 dark:text-zinc-400 hover:text-emerald-500 dark:hover:text-emerald-400 transition-colors"
                >
                  <Github className="w-4 h-4" />
                  Repository
                </a>
              )}
              {project.live_url && (
                <a
                  href={project.live_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-xs font-bold text-zinc-600 dark:text-zinc-400 hover:text-emerald-500 dark:hover:text-emerald-400 transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  Live Preview
                </a>
              )}
              {!project.github_url && !project.live_url && (
                <span className="text-xs font-medium text-zinc-400 dark:text-zinc-600 italic">
                  Private Client Repository
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Problem statement block */}
        {project.problem_statement && (
          <section className="mb-12">
            <div className="flex items-center gap-2 mb-4">
              <Info className="w-5 h-5 text-emerald-500" />
              <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">
                The Problem Statement
              </h2>
            </div>
            <div className="border-l-4 border-emerald-500/60 bg-zinc-50 dark:bg-zinc-900/30 pl-5 py-4 rounded-r-xl leading-relaxed text-zinc-600 dark:text-zinc-300 italic text-base">
              &ldquo;{project.problem_statement}&rdquo;
            </div>
          </section>
        )}

        {/* Detailed Solutions Section */}
        {project.solution_details && (
          <section className="mb-12">
            <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mb-6 pb-2 border-b border-zinc-200/40 dark:border-zinc-800/40">
              Architectural Approach & Details
            </h2>
            <article 
              className="prose dark:prose-invert max-w-none text-zinc-600 dark:text-zinc-300 leading-relaxed space-y-4"
              dangerouslySetInnerHTML={{ __html: parsedSolution }}
            />
          </section>
        )}
      </main>
    </div>
  )
}
