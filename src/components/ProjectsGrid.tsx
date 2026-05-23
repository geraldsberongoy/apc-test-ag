"use client"

import { useState } from "react"
import Link from "next/link"
import { ExternalLink, Github, Folder, ArrowRight } from "lucide-react"

export interface Project {
  id: string
  title: string
  slug: string
  description: string
  problem_statement?: string | null
  solution_details?: string | null
  cover_image?: string | null
  live_url?: string | null
  github_url?: string | null
  tags: string[]
  is_featured: boolean
  created_at: string
}

interface ProjectsGridProps {
  initialProjects: Project[]
}

export function ProjectsGrid({ initialProjects }: ProjectsGridProps) {
  const [selectedTag, setSelectedTag] = useState<string | null>(null)

  // Extract all unique tags
  const allTags = Array.from(
    new Set(initialProjects.flatMap((project) => project.tags || []))
  ).sort()

  // Filter projects based on selected tag
  const filteredProjects = selectedTag
    ? initialProjects.filter((project) => project.tags?.includes(selectedTag))
    : initialProjects

  return (
    <div className="w-full flex flex-col items-center">
      {/* Filtering Navigation */}
      <div className="w-full flex flex-wrap gap-2 mb-10 pb-4 border-b border-zinc-200/40 dark:border-zinc-800/40">
        <button
          onClick={() => setSelectedTag(null)}
          className={`px-4 py-1.5 rounded-full text-xs font-mono transition-all cursor-pointer ${
            selectedTag === null
              ? "bg-emerald-600 text-zinc-50 dark:bg-emerald-500 dark:text-zinc-950 font-bold"
              : "bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-800"
          }`}
        >
          All Projects ({initialProjects.length})
        </button>
        {allTags.map((tag) => {
          const count = initialProjects.filter((p) => p.tags?.includes(tag)).length
          return (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag)}
              className={`px-4 py-1.5 rounded-full text-xs font-mono transition-all cursor-pointer ${
                selectedTag === tag
                  ? "bg-emerald-600 text-zinc-50 dark:bg-emerald-500 dark:text-zinc-950 font-bold"
                  : "bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-800"
              }`}
            >
              {tag} ({count})
            </button>
          )
        })}
      </div>

      {/* Projects Catalog Grid */}
      {filteredProjects.length === 0 ? (
        <div className="w-full text-center py-20 border border-dashed border-zinc-200 dark:border-zinc-800 rounded-2xl">
          <Folder className="w-12 h-12 text-zinc-300 dark:text-zinc-700 mx-auto mb-4" />
          <p className="text-zinc-500 dark:text-zinc-400 font-medium">No projects found for the selected tag.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group rounded-2xl overflow-hidden border border-zinc-200/60 dark:border-zinc-800/80 bg-white dark:bg-zinc-900 flex flex-col justify-between hover:shadow-lg transition-all duration-300"
            >
              <div>
                {/* Visual Project Cover */}
                <div className="aspect-video w-full overflow-hidden bg-zinc-100 dark:bg-zinc-900 border-b border-zinc-200/50 dark:border-zinc-800/50 relative">
                  {project.cover_image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={project.cover_image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center text-zinc-400 dark:text-zinc-600 relative overflow-hidden">
                      <Folder className="w-10 h-10 mb-2 z-10" />
                      <span className="text-xs font-mono tracking-widest uppercase z-10">Showcase</span>
                      <div className="absolute inset-0 bg-gradient-to-tr from-zinc-100/50 to-emerald-500/5 dark:from-zinc-900/50 dark:to-emerald-500/5 opacity-80" />
                    </div>
                  )}
                  {project.is_featured && (
                    <span className="absolute top-4 right-4 bg-emerald-600 text-zinc-50 dark:bg-emerald-500 dark:text-zinc-950 font-bold font-mono text-[10px] tracking-wider uppercase px-2.5 py-1 rounded-md shadow-sm">
                      Featured
                    </span>
                  )}
                </div>

                {/* Info and Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-50 mb-2 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                    <Link href={`/projects/${project.slug}`} className="hover:underline">
                      {project.title}
                    </Link>
                  </h3>
                  <p className="text-sm leading-relaxed text-zinc-500 dark:text-zinc-400 mb-6 line-clamp-3">
                    {project.description}
                  </p>
                </div>
              </div>

              {/* Tag Footer and Links */}
              <div className="px-6 pb-6 pt-2 border-t border-zinc-100 dark:border-zinc-800/40">
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.tags?.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-mono font-medium px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="text-xs font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5 group-hover:gap-2.5 transition-all"
                  >
                    View Details
                    <ArrowRight className="w-3 h-3" />
                  </Link>

                  <div className="flex items-center gap-3">
                    {project.github_url && (
                      <a
                        href={project.github_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
                        aria-label={`${project.title} GitHub repository`}
                      >
                        <Github className="w-4 h-4" />
                      </a>
                    )}
                    {project.live_url && (
                      <a
                        href={project.live_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
                        aria-label={`${project.title} Live preview`}
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
