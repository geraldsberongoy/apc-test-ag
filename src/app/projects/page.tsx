import { createClient } from "@/utils/supabase/server"
import { ProjectsGrid, Project } from "@/components/ProjectsGrid"
import { Folder } from "lucide-react"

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

export const metadata = {
  title: "Projects Showcase | Gerald S. Berongoy",
  description: "Explore the dynamic catalog of full-stack engineering, custom cloud protocols, and open-source UI libraries.",
}

export default async function ProjectsPage() {
  let projects: Project[] = []
  
  try {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .order("created_at", { ascending: false })
      
    if (error) {
      console.warn("Supabase query error, falling back to static projects list:", error)
      projects = defaultProjects
    } else if (data && data.length > 0) {
      projects = data
    } else {
      projects = defaultProjects
    }
  } catch (error) {
    console.error("Failed to connect to database for projects, falling back:", error)
    projects = defaultProjects
  }

  return (
    <div className="w-full min-h-screen py-16 md:py-24 relative">
      {/* Ambient background glows */}
      <div className="absolute top-20 right-10 glow-accent opacity-30 dark:opacity-20" />
      <div className="absolute bottom-40 left-10 glow-accent opacity-20 dark:opacity-10" />

      <main className="max-w-5xl mx-auto px-6 relative z-10">
        {/* Page title and description */}
        <div className="flex flex-col items-start mb-16 max-w-2xl">
          <div className="flex items-center gap-2 text-zinc-900 dark:text-zinc-100 mb-3">
            <Folder className="w-5 h-5 text-emerald-500" />
            <span className="font-mono text-xs font-bold tracking-widest text-emerald-500 dark:text-emerald-400 uppercase">
              Selected Works
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50 mb-6">
            Case Studies & Solutions.
          </h1>
          <p className="text-base leading-relaxed text-zinc-500 dark:text-zinc-400">
            A curated index of production-ready web products, open-source architectures, and interactive toolkits engineered for performance, speed, and safety.
          </p>
        </div>

        {/* Dynamic Project catalog grid */}
        <ProjectsGrid initialProjects={projects} />
      </main>
    </div>
  )
}
