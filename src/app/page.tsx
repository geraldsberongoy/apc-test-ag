import Link from "next/link"
import { 
  ArrowRight, 
  Briefcase, 
  Code, 
  Award, 
  Send, 
  Terminal, 
  Cpu, 
  Layers, 
  Wrench, 
  Users 
} from "lucide-react"

export default function Home() {
  // Static Career Milestones for Timeline
  const careerTimeline = [
    {
      year: "2024 - Present",
      role: "Lead Full-Stack Engineer",
      company: "InnovateTech Solutions",
      description: "Directing architecture and software development for cloud-native web applications. Led migration from legacy systems to Next.js App Router, resulting in a 40% performance gain and 30% reduction in hosting overhead."
    },
    {
      year: "2022 - 2024",
      role: "Senior Software Developer",
      company: "Nexus Digital Platform",
      description: "Developed and optimized scalable web services, API integrations, and database schemas using Node.js, React, and PostgreSQL. Orchestrated CI/CD automation workflows, reducing deployment cycles by half."
    },
    {
      year: "2020 - 2022",
      role: "Full-Stack Engineer",
      company: "CoreSystem Labs",
      description: "Engineered web client modules, custom interactive dashboards, and database models. Collaborated closely with UI/UX designers to translate Figma design tokens into clean, performant React styles."
    }
  ]

  // Categorized Technical Skills
  const skillsCategories = [
    {
      title: "Languages",
      icon: <Code className="w-4 h-4 text-emerald-500" />,
      items: ["TypeScript", "JavaScript", "SQL (PostgreSQL)", "HTML5 / CSS3", "Python"]
    },
    {
      title: "Frameworks & UI",
      icon: <Cpu className="w-4 h-4 text-emerald-500" />,
      items: ["Next.js (App Router)", "React 19", "Node.js (Express)", "Tailwind CSS", "Redux Toolkit"]
    },
    {
      title: "Cloud & Databases",
      icon: <Layers className="w-4 h-4 text-emerald-500" />,
      items: ["Supabase", "PostgreSQL", "Google Cloud / Vercel", "Prisma ORM", "Docker"]
    },
    {
      title: "Tools & Testing",
      icon: <Wrench className="w-4 h-4 text-emerald-500" />,
      items: ["Git / GitHub Actions", "ESLint / Prettier", "Postman", "Jest / Vitest", "Chrome DevTools"]
    }
  ]

  // Leadership & Community items
  const leadershipItems = [
    {
      title: "Technical Mentorship",
      organization: "Community Dev Circle",
      description: "Mentoring junior engineers and students, running weekly code reviews, and hosting workshops on React architecture and modern design systems."
    },
    {
      title: "Open Source Advocate",
      organization: "Global Tech Initiative",
      description: "Active contributor to open-source libraries, focusing on performance optimizations, accessibility compliance, and developer documentation."
    },
    {
      title: "Tech Lead & Scrum Facilitator",
      organization: "InnovateTech Labs",
      description: "Leading daily standups, aligning cross-functional teams on product goals, and ensuring smooth sprint executions."
    }
  ]

  return (
    <div className="w-full flex flex-col items-center">
      {/* Background Ambient Glows */}
      <div className="absolute top-20 left-10 glow-accent opacity-50 dark:opacity-30" />
      <div className="absolute top-96 right-10 glow-accent opacity-30 dark:opacity-20" />

      {/* ========================================================================= */}
      {/* 1. HERO SECTION */}
      {/* ========================================================================= */}
      <section className="w-full max-w-4xl px-6 pt-20 pb-16 md:pt-32 md:pb-28 flex flex-col items-start justify-center relative z-10 animate-fade-in">
        <span className="font-mono text-xs font-bold tracking-widest text-emerald-500 dark:text-emerald-400 mb-4 uppercase">
          Available for new opportunities
        </span>
        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-tight text-zinc-900 dark:text-zinc-50 mb-6">
          Crafting premium, <br className="hidden sm:inline" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-400 dark:from-emerald-400 dark:to-teal-300">
            minimalist full-stack
          </span> <br className="hidden sm:inline" />
          digital experiences.
        </h1>
        <p className="text-lg max-w-2xl leading-relaxed text-zinc-600 dark:text-zinc-400 mb-10">
          Hi, I am <strong className="text-zinc-900 dark:text-zinc-100 font-semibold">Gerald S. Berongoy</strong>. 
          I engineer clean, high-performance web products utilizing modern architectures. 
          Focusing on intuitive design, secure database integrations, and optimal code quality.
        </p>
        
        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <Link
            href="/projects"
            className="flex h-12 items-center justify-center gap-2 rounded-lg bg-zinc-900 text-zinc-50 dark:bg-zinc-50 dark:text-zinc-900 hover:opacity-90 transition-all font-medium px-6 cursor-pointer"
          >
            Explore Projects
            <ArrowRight className="w-4 h-4" />
          </Link>
          <a
            href="#contact"
            className="flex h-12 items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white/50 dark:bg-zinc-900/50 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors font-medium px-6 cursor-pointer text-zinc-800 dark:text-zinc-200"
          >
            Get in touch
          </a>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. ABOUT & PROFESSIONAL BACKGROUND (TIMELINE) */}
      {/* ========================================================================= */}
      <section id="about" className="w-full max-w-4xl px-6 py-16 md:py-24 border-t border-zinc-200/40 dark:border-zinc-800/40 relative z-10 animate-fade-in-up">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Section title */}
          <div className="flex flex-col items-start md:col-span-1">
            <div className="flex items-center gap-2 text-zinc-900 dark:text-zinc-100 mb-3">
              <Briefcase className="w-5 h-5 text-emerald-500" />
              <h2 className="text-xl font-bold tracking-tight">Experience</h2>
            </div>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              A brief chronicle of my professional background and engineering career.
            </p>
          </div>

          {/* Experience timeline */}
          <div className="md:col-span-2 relative pl-6 border-l border-zinc-200 dark:border-zinc-800 flex flex-col gap-10">
            {careerTimeline.map((item, idx) => (
              <div key={idx} className="relative group">
                {/* Timeline node */}
                <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full border-2 border-zinc-100 bg-zinc-900 dark:border-zinc-950 dark:bg-zinc-100 group-hover:border-emerald-500 dark:group-hover:border-emerald-400 transition-colors duration-300" />
                
                <span className="font-mono text-xs font-bold text-zinc-400 dark:text-zinc-500 mb-1 block">
                  {item.year}
                </span>
                <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-50">
                  {item.role}
                </h3>
                <span className="text-sm font-semibold text-emerald-600 dark:text-emerald-400 mb-3 block">
                  {item.company}
                </span>
                <p className="text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. TECHNICAL SKILLS */}
      {/* ========================================================================= */}
      <section id="skills" className="w-full max-w-4xl px-6 py-16 md:py-24 border-t border-zinc-200/40 dark:border-zinc-800/40 relative z-10">
        <div className="flex flex-col items-start mb-12">
          <div className="flex items-center gap-2 text-zinc-900 dark:text-zinc-100 mb-3">
            <Terminal className="w-5 h-5 text-emerald-500" />
            <h2 className="text-xl font-bold tracking-tight">Technical Skills</h2>
          </div>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            A categorized look at my technical capabilities and coding toolkit.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillsCategories.map((category, idx) => (
            <div key={idx} className="p-5 rounded-xl card-glass flex flex-col items-start gap-4">
              <div className="flex items-center gap-2 font-semibold text-sm text-zinc-900 dark:text-zinc-100">
                {category.icon}
                {category.title}
              </div>
              <ul className="flex flex-wrap sm:flex-col gap-2 w-full">
                {category.items.map((skill) => (
                  <li 
                    key={skill} 
                    className="text-xs font-medium font-mono px-2.5 py-1 rounded bg-zinc-200/40 dark:bg-zinc-800/40 text-zinc-800 dark:text-zinc-300 w-fit"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. LEADERSHIP */}
      {/* ========================================================================= */}
      <section id="leadership" className="w-full max-w-4xl px-6 py-16 md:py-24 border-t border-zinc-200/40 dark:border-zinc-800/40 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Section title */}
          <div className="flex flex-col items-start md:col-span-1">
            <div className="flex items-center gap-2 text-zinc-900 dark:text-zinc-100 mb-3">
              <Users className="w-5 h-5 text-emerald-500" />
              <h2 className="text-xl font-bold tracking-tight">Leadership</h2>
            </div>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              Community initiatives, professional mentorship, and organization roles.
            </p>
          </div>

          {/* Content cards */}
          <div className="md:col-span-2 flex flex-col gap-6">
            {leadershipItems.map((item, idx) => (
              <div key={idx} className="p-6 rounded-xl border border-zinc-200/50 dark:border-zinc-800/50 bg-white/30 dark:bg-zinc-900/30 hover:border-emerald-500/50 dark:hover:border-emerald-400/50 transition-colors duration-300 flex flex-col items-start">
                <div className="flex items-center gap-2 mb-1">
                  <Award className="w-4 h-4 text-emerald-500" />
                  <h3 className="font-bold text-zinc-900 dark:text-zinc-50 text-base">
                    {item.title}
                  </h3>
                </div>
                <span className="text-xs font-mono font-semibold text-emerald-600 dark:text-emerald-400 mb-3 block">
                  {item.organization}
                </span>
                <p className="text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. CONTACT CTA */}
      {/* ========================================================================= */}
      <section id="contact" className="w-full max-w-4xl px-6 py-16 md:py-24 border-t border-zinc-200/40 dark:border-zinc-800/40 relative z-10 mb-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Section title */}
          <div className="flex flex-col items-start md:col-span-1">
            <div className="flex items-center gap-2 text-zinc-900 dark:text-zinc-100 mb-3">
              <Send className="w-5 h-5 text-emerald-500" />
              <h2 className="text-xl font-bold tracking-tight">Contact</h2>
            </div>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              Have an opportunity or project? Reach out to collaborate!
            </p>
          </div>

          {/* Form */}
          <div className="md:col-span-2">
            <form className="flex flex-col gap-5 w-full">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="name" className="text-xs font-mono font-medium text-zinc-500 dark:text-zinc-400">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    autoComplete="name"
                    placeholder="Enter your name"
                    className="border border-zinc-200 dark:border-zinc-800 bg-white/50 dark:bg-zinc-900/50 rounded-lg p-3 text-sm outline-none focus:border-emerald-500 dark:focus:border-emerald-400 transition-colors"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="email" className="text-xs font-mono font-medium text-zinc-500 dark:text-zinc-400">
                    Your Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    autoComplete="email"
                    placeholder="name@example.com"
                    className="border border-zinc-200 dark:border-zinc-800 bg-white/50 dark:bg-zinc-900/50 rounded-lg p-3 text-sm outline-none focus:border-emerald-500 dark:focus:border-emerald-400 transition-colors"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="subject" className="text-xs font-mono font-medium text-zinc-500 dark:text-zinc-400">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  required
                  placeholder="Collaboration request, hiring..."
                  className="border border-zinc-200 dark:border-zinc-800 bg-white/50 dark:bg-zinc-900/50 rounded-lg p-3 text-sm outline-none focus:border-emerald-500 dark:focus:border-emerald-400 transition-colors"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="message" className="text-xs font-mono font-medium text-zinc-500 dark:text-zinc-400">
                  Message
                  <span className="text-zinc-300 dark:text-zinc-600"> (0/1000)</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  placeholder="Hi, I would like to get in touch regarding..."
                  className="border border-zinc-200 dark:border-zinc-800 bg-white/50 dark:bg-zinc-900/50 rounded-lg p-3 text-sm outline-none focus:border-emerald-500 dark:focus:border-emerald-400 transition-colors resize-none"
                />
              </div>
              <button
                type="button"
                className="w-full h-12 flex items-center justify-center gap-2 rounded-lg bg-zinc-900 text-zinc-50 dark:bg-zinc-50 dark:text-zinc-900 hover:opacity-90 transition-opacity font-semibold cursor-pointer"
              >
                Send Message
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  )
}
