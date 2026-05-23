'use client'

import { useState, useTransition, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/utils/supabase/client'
import {
  createProject,
  updateProject,
  deleteProject,
} from '@/app/actions/projects'
import {
  createBlog,
  updateBlog,
  deleteBlog,
  toggleBlogPublishStatus,
} from '@/app/actions/blogs'
import {
  toggleMessageReadStatus,
  deleteContactMessage,
} from '@/app/actions/contact'
import {
  Briefcase,
  BookOpen,
  MessageSquare,
  Plus,
  Edit2,
  Trash2,
  Eye,
  EyeOff,
  LogOut,
  Sparkles,
  ExternalLink,
  Github,
  Upload,
  Check,
  X,
  Search,
  CheckCircle,
  FileText,
  Mail,
  Calendar,
} from 'lucide-react'
import { marked } from 'marked'

interface AdminDashboardProps {
  initialProjects: any[]
  initialBlogs: any[]
  initialMessages: any[]
}

export default function AdminDashboard({
  initialProjects,
  initialBlogs,
  initialMessages,
}: AdminDashboardProps) {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<'projects' | 'blogs' | 'messages'>('projects')
  const [isPending, startTransition] = useTransition()

  // Data states
  const [projects, setProjects] = useState(initialProjects)
  const [blogs, setBlogs] = useState(initialBlogs)
  const [messages, setMessages] = useState(initialMessages)

  // Sync state when props change
  useEffect(() => {
    setProjects(initialProjects)
    setBlogs(initialBlogs)
    setMessages(initialMessages)
  }, [initialProjects, initialBlogs, initialMessages])

  // Form states
  const [editingProject, setEditingProject] = useState<any | null>(null)
  const [isCreatingProject, setIsCreatingProject] = useState(false)
  const [editingBlog, setEditingBlog] = useState<any | null>(null)
  const [isCreatingBlog, setIsCreatingBlog] = useState(false)

  // Notification states
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null)

  const showNotification = (type: 'success' | 'error', message: string) => {
    setNotification({ type, message })
    setTimeout(() => setNotification(null), 4000)
  }

  const handleLogout = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push('/admin/login')
    router.refresh()
  }

  // --- Image Upload Helper ---
  const [uploading, setUploading] = useState(false)
  const uploadImage = async (file: File, folder: 'projects' | 'blogs'): Promise<string> => {
    setUploading(true)
    try {
      const supabase = createClient()
      const fileExt = file.name.split('.').pop()
      const fileName = `${Math.random().toString(36).substring(2, 15)}.${fileExt}`
      const filePath = `${folder}/${fileName}`

      // Attempt upload to 'portfolio-assets'
      const { error: uploadError } = await supabase.storage
        .from('portfolio-assets')
        .upload(filePath, file)

      if (uploadError) {
        throw new Error(uploadError.message)
      }

      const { data } = supabase.storage.from('portfolio-assets').getPublicUrl(filePath)
      showNotification('success', 'Image uploaded successfully!')
      return data.publicUrl
    } catch (err: any) {
      console.error('Upload error:', err)
      showNotification('error', `Upload failed: ${err.message || 'Check storage bucket constraints.'}`)
      throw err
    } finally {
      setUploading(false)
    }
  }

  // =========================================================================
  // PROJECTS OPERATIONS
  // =========================================================================
  const [projectForm, setProjectForm] = useState({
    title: '',
    slug: '',
    description: '',
    problem_statement: '',
    solution_details: '',
    cover_image: '',
    live_url: '',
    github_url: '',
    tagsString: '',
    is_featured: false,
  })

  const openNewProjectForm = () => {
    setProjectForm({
      title: '',
      slug: '',
      description: '',
      problem_statement: '',
      solution_details: '',
      cover_image: '',
      live_url: '',
      github_url: '',
      tagsString: '',
      is_featured: false,
    })
    setIsCreatingProject(true)
    setEditingProject(null)
  }

  const openEditProjectForm = (project: any) => {
    setProjectForm({
      title: project.title || '',
      slug: project.slug || '',
      description: project.description || '',
      problem_statement: project.problem_statement || '',
      solution_details: project.solution_details || '',
      cover_image: project.cover_image || '',
      live_url: project.live_url || '',
      github_url: project.github_url || '',
      tagsString: (project.tags || []).join(', '),
      is_featured: project.is_featured || false,
    })
    setEditingProject(project)
    setIsCreatingProject(false)
  }

  const handleProjectSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    startTransition(async () => {
      const tags = projectForm.tagsString
        .split(',')
        .map((t) => t.trim())
        .filter((t) => t !== '')

      const payload = {
        title: projectForm.title,
        slug: projectForm.slug,
        description: projectForm.description,
        problem_statement: projectForm.problem_statement || null,
        solution_details: projectForm.solution_details || null,
        cover_image: projectForm.cover_image || null,
        live_url: projectForm.live_url || null,
        github_url: projectForm.github_url || null,
        tags,
        is_featured: projectForm.is_featured,
      }

      let res
      if (editingProject) {
        res = await updateProject(editingProject.id, payload)
      } else {
        res = await createProject(payload)
      }

      if (res.success) {
        showNotification('success', `Project ${editingProject ? 'updated' : 'created'} successfully!`)
        setIsCreatingProject(false)
        setEditingProject(null)
        router.refresh()
      } else {
        const errorMsg = res.error
          ? Object.entries(res.error)
              .map(([key, val]) => `${key}: ${Array.isArray(val) ? val.join(', ') : val}`)
              .join(' | ')
          : 'Database insertion failed.'
        showNotification('error', errorMsg)
      }
    })
  }

  const handleDeleteProject = async (id: string) => {
    if (!confirm('Are you sure you want to delete this project?')) return
    startTransition(async () => {
      try {
        await deleteProject(id)
        showNotification('success', 'Project deleted successfully!')
        router.refresh()
      } catch (err: any) {
        showNotification('error', err.message || 'Failed to delete project.')
      }
    })
  }

  // =========================================================================
  // BLOGS OPERATIONS
  // =========================================================================
  const [blogForm, setBlogForm] = useState({
    title: '',
    slug: '',
    excerpt: '',
    content: '',
    cover_image: '',
    published: false,
    tagsString: '',
  })

  const openNewBlogForm = () => {
    setBlogForm({
      title: '',
      slug: '',
      excerpt: '',
      content: '',
      cover_image: '',
      published: false,
      tagsString: '',
    })
    setIsCreatingBlog(true)
    setEditingBlog(null)
  }

  const openEditBlogForm = (blog: any) => {
    setBlogForm({
      title: blog.title || '',
      slug: blog.slug || '',
      excerpt: blog.excerpt || '',
      content: blog.content || '',
      cover_image: blog.cover_image || '',
      published: blog.published || false,
      tagsString: (blog.tags || []).join(', '),
    })
    setEditingBlog(blog)
    setIsCreatingBlog(false)
  }

  const handleBlogSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    startTransition(async () => {
      const tags = blogForm.tagsString
        .split(',')
        .map((t) => t.trim())
        .filter((t) => t !== '')

      const payload = {
        title: blogForm.title,
        slug: blogForm.slug,
        excerpt: blogForm.excerpt,
        content: blogForm.content,
        cover_image: blogForm.cover_image || null,
        published: blogForm.published,
        tags,
      }

      let res
      if (editingBlog) {
        res = await updateBlog(editingBlog.id, payload)
      } else {
        res = await createBlog(payload)
      }

      if (res.success) {
        showNotification('success', `Blog ${editingBlog ? 'updated' : 'created'} successfully!`)
        setIsCreatingBlog(false)
        setEditingBlog(null)
        router.refresh()
      } else {
        const errorMsg = res.error
          ? Object.entries(res.error)
              .map(([key, val]) => `${key}: ${Array.isArray(val) ? val.join(', ') : val}`)
              .join(' | ')
          : 'Database insertion failed.'
        showNotification('error', errorMsg)
      }
    })
  }

  const handleDeleteBlog = async (id: string) => {
    if (!confirm('Are you sure you want to delete this blog post?')) return
    startTransition(async () => {
      try {
        await deleteBlog(id)
        showNotification('success', 'Blog post deleted successfully!')
        router.refresh()
      } catch (err: any) {
        showNotification('error', err.message || 'Failed to delete blog.')
      }
    })
  }

  const handleTogglePublish = async (id: string, currentPublished: boolean) => {
    startTransition(async () => {
      try {
        await toggleBlogPublishStatus(id, !currentPublished)
        showNotification('success', `Blog ${!currentPublished ? 'published' : 'unpublished'} successfully!`)
        router.refresh()
      } catch (err: any) {
        showNotification('error', err.message || 'Failed to update publication status.')
      }
    })
  }

  // =========================================================================
  // MESSAGES OPERATIONS
  // =========================================================================
  const handleToggleMessageRead = async (id: string, currentRead: boolean) => {
    startTransition(async () => {
      try {
        await toggleMessageReadStatus(id, !currentRead)
        showNotification('success', `Message marked as ${!currentRead ? 'read' : 'unread'}.`)
        router.refresh()
      } catch (err: any) {
        showNotification('error', err.message || 'Failed to update message status.')
      }
    })
  }

  const handleDeleteMessage = async (id: string) => {
    if (!confirm('Are you sure you want to delete this message?')) return
    startTransition(async () => {
      try {
        await deleteContactMessage(id)
        showNotification('success', 'Message deleted successfully!')
        router.refresh()
      } catch (err: any) {
        showNotification('error', err.message || 'Failed to delete message.')
      }
    })
  }

  // --- Split Editor Markdown Preview Helper ---
  const [blogPreview, setBlogPreview] = useState('')
  useEffect(() => {
    try {
      setBlogPreview(marked.parse(blogForm.content || '') as string)
    } catch {
      setBlogPreview(blogForm.content || '')
    }
  }, [blogForm.content])

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 transition-colors duration-300">
      {/* Top Banner / Notification */}
      {notification && (
        <div
          className={`fixed top-4 right-4 z-50 flex items-center gap-2 px-5 py-4 rounded-xl border text-xs font-mono shadow-md backdrop-blur-md animate-fade-in ${
            notification.type === 'success'
              ? 'bg-emerald-50/90 dark:bg-emerald-950/20 border-emerald-200/50 dark:border-emerald-900/40 text-emerald-700 dark:text-emerald-400'
              : 'bg-red-50/90 dark:bg-red-950/20 border-red-200/50 dark:border-red-900/40 text-red-700 dark:text-red-400'
          }`}
        >
          <Sparkles className="h-4 w-4 shrink-0" />
          <span>{notification.message}</span>
        </div>
      )}

      {/* Admin Navbar */}
      <header className="sticky top-0 z-40 w-full border-b border-zinc-200/50 dark:border-zinc-800/50 bg-zinc-50/75 dark:bg-zinc-950/75 backdrop-blur-md transition-colors duration-300">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-zinc-100 dark:bg-zinc-900 border border-zinc-200/60 dark:border-zinc-800/80 rounded-xl text-emerald-600 dark:text-emerald-500">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-zinc-900 dark:text-zinc-50 leading-none">
                Portfolio Panel
              </h1>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 font-mono tracking-widest uppercase">
                Console
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={handleLogout}
              className="px-4 py-2 flex items-center gap-2 text-xs font-mono tracking-widest text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 border border-transparent hover:border-zinc-200 dark:hover:border-zinc-800 rounded-lg transition-all duration-200"
            >
              <LogOut className="h-3.5 w-3.5" />
              LOGOUT
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Navigation Tabs */}
        {!isCreatingProject && !editingProject && !isCreatingBlog && !editingBlog && (
          <div className="flex border-b border-zinc-200/60 dark:border-zinc-800/80 mb-8 overflow-x-auto scrollbar-none">
            <button
              onClick={() => setActiveTab('projects')}
              className={`flex items-center gap-2 px-6 py-4 border-b-2 text-sm font-semibold transition-all duration-200 shrink-0 ${
                activeTab === 'projects'
                  ? 'border-emerald-600 dark:border-emerald-500 text-emerald-600 dark:text-emerald-400'
                  : 'border-transparent text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100'
              }`}
            >
              <Briefcase className="h-4 w-4" />
              Projects
              <span className="ml-1 text-xs font-mono bg-zinc-100 dark:bg-zinc-850 px-2 py-0.5 rounded-full text-zinc-500 dark:text-zinc-400">
                {projects.length}
              </span>
            </button>
            <button
              onClick={() => setActiveTab('blogs')}
              className={`flex items-center gap-2 px-6 py-4 border-b-2 text-sm font-semibold transition-all duration-200 shrink-0 ${
                activeTab === 'blogs'
                  ? 'border-emerald-600 dark:border-emerald-500 text-emerald-600 dark:text-emerald-400'
                  : 'border-transparent text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100'
              }`}
            >
              <BookOpen className="h-4 w-4" />
              Blogs
              <span className="ml-1 text-xs font-mono bg-zinc-100 dark:bg-zinc-850 px-2 py-0.5 rounded-full text-zinc-500 dark:text-zinc-400">
                {blogs.length}
              </span>
            </button>
            <button
              onClick={() => setActiveTab('messages')}
              className={`flex items-center gap-2 px-6 py-4 border-b-2 text-sm font-semibold transition-all duration-200 shrink-0 ${
                activeTab === 'messages'
                  ? 'border-emerald-600 dark:border-emerald-500 text-emerald-600 dark:text-emerald-400'
                  : 'border-transparent text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100'
              }`}
            >
              <MessageSquare className="h-4 w-4" />
              Messages
              <span className="ml-1 text-xs font-mono bg-zinc-100 dark:bg-zinc-850 px-2 py-0.5 rounded-full text-zinc-500 dark:text-zinc-400">
                {messages.filter((m) => !m.is_read).length} Unread
              </span>
            </button>
          </div>
        )}

        {/* LOADING INDICATOR OVERLAY */}
        {isPending && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-50/50 dark:bg-zinc-950/50 backdrop-blur-xs">
            <div className="h-10 w-10 border-4 border-zinc-300 border-t-emerald-600 dark:border-zinc-850 dark:border-t-emerald-500 rounded-full animate-spin" />
          </div>
        )}

        {/* =========================================================================
            PROJECTS TAB CONTENT
            ========================================================================= */}
        {activeTab === 'projects' && !isCreatingProject && !editingProject && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                  Project Catalog
                </h2>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
                  Manage the creative showcases displayed on your website.
                </p>
              </div>
              <button
                onClick={openNewProjectForm}
                className="py-2.5 px-4 flex items-center gap-2 text-xs font-bold uppercase tracking-widest rounded-lg bg-zinc-900 text-zinc-50 dark:bg-zinc-50 dark:text-zinc-900 hover:opacity-90 transition-opacity active:scale-[0.98]"
              >
                <Plus className="h-4 w-4" />
                Add Project
              </button>
            </div>

            {projects.length === 0 ? (
              <div className="text-center py-20 border border-dashed border-zinc-200 dark:border-zinc-800 rounded-2xl">
                <Briefcase className="h-12 w-12 mx-auto text-zinc-300 dark:text-zinc-700 mb-4" />
                <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  No projects found
                </h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                  Click 'Add Project' to list your first developer project.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map((project) => (
                  <div
                    key={project.id}
                    className="group bg-white dark:bg-zinc-900 border border-zinc-200/60 dark:border-zinc-800/80 rounded-2xl overflow-hidden shadow-sm hover:shadow-md hover:border-zinc-300 dark:hover:border-zinc-700 transition-all duration-300"
                  >
                    {/* Image Header */}
                    <div className="aspect-video w-full overflow-hidden bg-zinc-100 dark:bg-zinc-950 border-b border-zinc-200/50 dark:border-zinc-800/50 relative">
                      {project.cover_image ? (
                        <img
                          src={project.cover_image}
                          alt={project.title}
                          className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-zinc-300 dark:text-zinc-800">
                          <Briefcase className="h-10 w-10" />
                        </div>
                      )}
                      {project.is_featured && (
                        <span className="absolute top-3 right-3 px-2 py-0.5 text-[9px] font-mono tracking-widest uppercase bg-emerald-100 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-400 border border-emerald-200/40 dark:border-emerald-900/55 rounded-full">
                          Featured
                        </span>
                      )}
                    </div>

                    {/* Body */}
                    <div className="p-6 space-y-4">
                      <div>
                        <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors duration-200">
                          {project.title}
                        </h3>
                        <p className="text-xs font-mono text-zinc-400 dark:text-zinc-500 mt-1">
                          /{project.slug}
                        </p>
                      </div>

                      <p className="text-xs text-zinc-500 dark:text-zinc-400 line-clamp-2">
                        {project.description}
                      </p>

                      <div className="flex flex-wrap gap-1.5">
                        {project.tags?.map((t: string) => (
                          <span
                            key={t}
                            className="text-[9px] font-mono tracking-wider bg-zinc-100 dark:bg-zinc-800/60 text-zinc-500 dark:text-zinc-400 px-2 py-0.5 rounded"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      {/* Footer Actions */}
                      <div className="flex items-center justify-between pt-4 border-t border-zinc-100 dark:border-zinc-800/60">
                        <div className="flex items-center gap-3">
                          {project.live_url && (
                            <a
                              href={project.live_url}
                              target="_blank"
                              rel="noreferrer"
                              className="text-zinc-400 dark:text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
                              title="Live URL"
                            >
                              <ExternalLink className="h-4 w-4" />
                            </a>
                          )}
                          {project.github_url && (
                            <a
                              href={project.github_url}
                              target="_blank"
                              rel="noreferrer"
                              className="text-zinc-400 dark:text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
                              title="GitHub URL"
                            >
                              <Github className="h-4 w-4" />
                            </a>
                          )}
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => openEditProjectForm(project)}
                            className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 rounded-lg border border-transparent hover:border-zinc-200 dark:hover:border-zinc-800 transition-all duration-200"
                            title="Edit"
                          >
                            <Edit2 className="h-3.5 w-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteProject(project.id)}
                            className="p-2 hover:bg-red-50 dark:hover:bg-red-950/20 text-zinc-500 hover:text-red-600 dark:hover:text-red-400 rounded-lg border border-transparent hover:border-red-200/30 dark:hover:border-red-900/30 transition-all duration-200"
                            title="Delete"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* PROJECTS FORM (CREATE / EDIT) */}
        {(isCreatingProject || editingProject) && (
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200/60 dark:border-zinc-800/80 rounded-2xl p-8 max-w-4xl mx-auto shadow-sm">
            <div className="flex items-center justify-between pb-6 border-b border-zinc-150 dark:border-zinc-800/60 mb-6">
              <h2 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                {editingProject ? 'Edit Project' : 'Create New Project'}
              </h2>
              <button
                onClick={() => {
                  setIsCreatingProject(false)
                  setEditingProject(null)
                }}
                className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleProjectSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Title */}
                <div className="space-y-2">
                  <label className="block text-xs font-mono tracking-widest text-zinc-450 dark:text-zinc-500 uppercase">
                    Project Title
                  </label>
                  <input
                    type="text"
                    required
                    value={projectForm.title}
                    onChange={(e) => {
                      const newTitle = e.target.value
                      const generatedSlug = newTitle
                        .toLowerCase()
                        .replace(/[^a-z0-9]+/g, '-')
                        .replace(/(^-|-$)+/g, '')
                      setProjectForm({
                        ...projectForm,
                        title: newTitle,
                        slug: generatedSlug,
                      })
                    }}
                    placeholder="Premium Glassmorphic Dashboard"
                    className="w-full bg-transparent p-3 text-sm border border-zinc-200 focus:border-zinc-900 dark:border-zinc-800 dark:focus:border-zinc-100 outline-none rounded-md transition-all duration-300"
                  />
                </div>

                {/* Slug */}
                <div className="space-y-2">
                  <label className="block text-xs font-mono tracking-widest text-zinc-455 dark:text-zinc-500 uppercase">
                    Url Slug
                  </label>
                  <input
                    type="text"
                    required
                    value={projectForm.slug}
                    onChange={(e) => setProjectForm({ ...projectForm, slug: e.target.value })}
                    placeholder="premium-glassmorphic-dashboard"
                    className="w-full bg-transparent p-3 text-sm border border-zinc-200 focus:border-zinc-900 dark:border-zinc-800 dark:focus:border-zinc-100 outline-none rounded-md transition-all duration-300"
                  />
                </div>
              </div>

              {/* Description Teaser */}
              <div className="space-y-2">
                <label className="block text-xs font-mono tracking-widest text-zinc-460 dark:text-zinc-500 uppercase">
                  Teaser Description
                </label>
                <textarea
                  required
                  rows={2}
                  value={projectForm.description}
                  onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })}
                  placeholder="A highly minimalist SaaS layout crafted with Geist Mono and Tailwind."
                  className="w-full bg-transparent p-3 text-sm border border-zinc-200 focus:border-zinc-900 dark:border-zinc-800 dark:focus:border-zinc-100 outline-none rounded-md transition-all duration-300 resize-y"
                />
              </div>

              {/* Image Upload Area */}
              <div className="space-y-2">
                <label className="block text-xs font-mono tracking-widest text-zinc-465 dark:text-zinc-500 uppercase">
                  Cover Image URL
                </label>
                <div className="flex gap-4 items-center">
                  <input
                    type="text"
                    value={projectForm.cover_image}
                    onChange={(e) => setProjectForm({ ...projectForm, cover_image: e.target.value })}
                    placeholder="https://supabase-storage-url.com/project-cover.png"
                    className="flex-1 bg-transparent p-3 text-sm border border-zinc-200 focus:border-zinc-900 dark:border-zinc-800 dark:focus:border-zinc-100 outline-none rounded-md transition-all duration-300"
                  />
                  <div className="relative">
                    <input
                      type="file"
                      id="project-file-upload"
                      accept="image/*"
                      className="hidden"
                      disabled={uploading}
                      onChange={async (e) => {
                        const file = e.target.files?.[0]
                        if (file) {
                          try {
                            const url = await uploadImage(file, 'projects')
                            setProjectForm({ ...projectForm, cover_image: url })
                          } catch {}
                        }
                      }}
                    />
                    <label
                      htmlFor="project-file-upload"
                      className="py-3 px-4 flex items-center gap-2 text-xs font-mono tracking-widest border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-850 rounded-lg cursor-pointer transition-colors whitespace-nowrap"
                    >
                      <Upload className="h-4 w-4" />
                      {uploading ? 'UPLOADING...' : 'UPLOAD IMAGE'}
                    </label>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Live URL */}
                <div className="space-y-2">
                  <label className="block text-xs font-mono tracking-widest text-zinc-470 dark:text-zinc-500 uppercase">
                    Live URL
                  </label>
                  <input
                    type="url"
                    value={projectForm.live_url}
                    onChange={(e) => setProjectForm({ ...projectForm, live_url: e.target.value })}
                    placeholder="https://dashboard-app.com"
                    className="w-full bg-transparent p-3 text-sm border border-zinc-200 focus:border-zinc-900 dark:border-zinc-800 dark:focus:border-zinc-100 outline-none rounded-md transition-all duration-300"
                  />
                </div>

                {/* GitHub URL */}
                <div className="space-y-2">
                  <label className="block text-xs font-mono tracking-widest text-zinc-475 dark:text-zinc-500 uppercase">
                    GitHub Repository URL
                  </label>
                  <input
                    type="url"
                    value={projectForm.github_url}
                    onChange={(e) => setProjectForm({ ...projectForm, github_url: e.target.value })}
                    placeholder="https://github.com/admin/dashboard-app"
                    className="w-full bg-transparent p-3 text-sm border border-zinc-200 focus:border-zinc-900 dark:border-zinc-800 dark:focus:border-zinc-100 outline-none rounded-md transition-all duration-300"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Tags */}
                <div className="space-y-2">
                  <label className="block text-xs font-mono tracking-widest text-zinc-480 dark:text-zinc-500 uppercase">
                    Tags (Comma-separated)
                  </label>
                  <input
                    type="text"
                    value={projectForm.tagsString}
                    onChange={(e) => setProjectForm({ ...projectForm, tagsString: e.target.value })}
                    placeholder="React, Next.js, Tailwind, Supabase"
                    className="w-full bg-transparent p-3 text-sm border border-zinc-200 focus:border-zinc-900 dark:border-zinc-800 dark:focus:border-zinc-100 outline-none rounded-md transition-all duration-300"
                  />
                </div>

                {/* Featured Checkbox */}
                <div className="flex items-center gap-3 pt-8">
                  <input
                    id="is_featured"
                    type="checkbox"
                    checked={projectForm.is_featured}
                    onChange={(e) => setProjectForm({ ...projectForm, is_featured: e.target.checked })}
                    className="h-4.5 w-4.5 accent-emerald-500 dark:accent-emerald-400 bg-transparent border-zinc-200 dark:border-zinc-800 rounded cursor-pointer"
                  />
                  <label htmlFor="is_featured" className="text-sm font-semibold cursor-pointer">
                    Feature this project on the homepage
                  </label>
                </div>
              </div>

              {/* Problem Statement */}
              <div className="space-y-2">
                <label className="block text-xs font-mono tracking-widest text-zinc-485 dark:text-zinc-500 uppercase">
                  Problem Statement
                </label>
                <textarea
                  rows={3}
                  value={projectForm.problem_statement}
                  onChange={(e) => setProjectForm({ ...projectForm, problem_statement: e.target.value })}
                  placeholder="Outline the core problems that this project was initiated to solve."
                  className="w-full bg-transparent p-3 text-sm border border-zinc-200 focus:border-zinc-900 dark:border-zinc-800 dark:focus:border-zinc-100 outline-none rounded-md transition-all duration-300 resize-y"
                />
              </div>

              {/* Solution Details (Rich markdown content) */}
              <div className="space-y-2">
                <label className="block text-xs font-mono tracking-widest text-zinc-490 dark:text-zinc-500 uppercase">
                  Solution Details (Markdown supported)
                </label>
                <textarea
                  rows={8}
                  value={projectForm.solution_details}
                  onChange={(e) => setProjectForm({ ...projectForm, solution_details: e.target.value })}
                  placeholder="Outline the architecture, choices, design guidelines, and solution elements here..."
                  className="w-full font-mono bg-transparent p-3 text-sm border border-zinc-200 focus:border-zinc-900 dark:border-zinc-800 dark:focus:border-zinc-100 outline-none rounded-md transition-all duration-300 resize-y"
                />
              </div>

              {/* Form Buttons */}
              <div className="flex justify-end gap-3 pt-6 border-t border-zinc-100 dark:border-zinc-800/60">
                <button
                  type="button"
                  onClick={() => {
                    setIsCreatingProject(false)
                    setEditingProject(null)
                  }}
                  className="py-2.5 px-5 text-xs font-mono tracking-widest border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-150 dark:hover:bg-zinc-850 rounded-lg transition-colors uppercase"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isPending}
                  className="py-2.5 px-6 text-xs font-bold uppercase tracking-widest rounded-lg bg-zinc-900 text-zinc-50 dark:bg-zinc-50 dark:text-zinc-900 hover:opacity-90 transition-opacity active:scale-[0.98]"
                >
                  {editingProject ? 'Save Changes' : 'Create Project'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* =========================================================================
            BLOGS TAB CONTENT
            ========================================================================= */}
        {activeTab === 'blogs' && !isCreatingBlog && !editingBlog && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                  Blog Articles
                </h2>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
                  Draft, format, edit, and publish rich markdown blog posts.
                </p>
              </div>
              <button
                onClick={openNewBlogForm}
                className="py-2.5 px-4 flex items-center gap-2 text-xs font-bold uppercase tracking-widest rounded-lg bg-zinc-900 text-zinc-50 dark:bg-zinc-50 dark:text-zinc-900 hover:opacity-90 transition-opacity active:scale-[0.98]"
              >
                <Plus className="h-4 w-4" />
                Add Article
              </button>
            </div>

            {blogs.length === 0 ? (
              <div className="text-center py-20 border border-dashed border-zinc-200 dark:border-zinc-800 rounded-2xl">
                <BookOpen className="h-12 w-12 mx-auto text-zinc-300 dark:text-zinc-700 mb-4" />
                <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  No blogs found
                </h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                  Click 'Add Article' to write your first markdown article.
                </p>
              </div>
            ) : (
              <div className="bg-white dark:bg-zinc-900 border border-zinc-200/60 dark:border-zinc-800/80 rounded-2xl overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-zinc-150 dark:border-zinc-800/60 bg-zinc-50/50 dark:bg-zinc-900/30 text-xs font-mono tracking-widest text-zinc-400 dark:text-zinc-500 uppercase">
                        <th className="p-4 pl-6">Post Name & Slug</th>
                        <th className="p-4">Publish Date</th>
                        <th className="p-4">Status</th>
                        <th className="p-4 pr-6 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-150 dark:divide-zinc-800/60 text-sm">
                      {blogs.map((blog) => (
                        <tr
                          key={blog.id}
                          className="hover:bg-zinc-50/50 dark:hover:bg-zinc-900/20 transition-colors"
                        >
                          <td className="p-4 pl-6">
                            <div className="font-semibold text-zinc-900 dark:text-zinc-100">
                              {blog.title}
                            </div>
                            <div className="text-xs font-mono text-zinc-400 dark:text-zinc-500 mt-0.5">
                              /{blog.slug}
                            </div>
                          </td>
                          <td className="p-4 text-xs font-mono text-zinc-500 dark:text-zinc-400">
                            {blog.published_at
                              ? new Date(blog.published_at).toLocaleDateString('en-US', {
                                  month: 'short',
                                  day: 'numeric',
                                  year: 'numeric',
                                })
                              : '--'}
                          </td>
                          <td className="p-4">
                            <button
                              onClick={() => handleTogglePublish(blog.id, blog.published)}
                              className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono tracking-widest uppercase border transition-all ${
                                blog.published
                                  ? 'bg-emerald-50/80 dark:bg-emerald-950/20 border-emerald-200/50 dark:border-emerald-900/30 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-100 dark:hover:bg-emerald-950/40'
                                  : 'bg-zinc-100 dark:bg-zinc-800/60 border-zinc-200 dark:border-zinc-700 text-zinc-500 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-800'
                              }`}
                              title={blog.published ? 'Unpublish' : 'Publish'}
                            >
                              {blog.published ? (
                                <>
                                  <Eye className="h-3 w-3" />
                                  Published
                                </>
                              ) : (
                                <>
                                  <EyeOff className="h-3 w-3" />
                                  Draft
                                </>
                              )}
                            </button>
                          </td>
                          <td className="p-4 pr-6 text-right">
                            <div className="flex items-center justify-end gap-2">
                              <button
                                onClick={() => openEditBlogForm(blog)}
                                className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-850 text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 rounded-lg border border-transparent hover:border-zinc-200 dark:hover:border-zinc-800 transition-all duration-200"
                                title="Edit"
                              >
                                <Edit2 className="h-3.5 w-3.5" />
                              </button>
                              <button
                                onClick={() => handleDeleteBlog(blog.id)}
                                className="p-2 hover:bg-red-50 dark:hover:bg-red-950/20 text-zinc-500 hover:text-red-600 dark:hover:text-red-400 rounded-lg border border-transparent hover:border-red-200/30 dark:hover:border-red-900/30 transition-all duration-200"
                                title="Delete"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}

        {/* BLOGS FORM (CREATE / EDIT WITH SPLIT-SCREEN MARKDOWN PREVIEW) */}
        {(isCreatingBlog || editingBlog) && (
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200/60 dark:border-zinc-800/80 rounded-2xl p-8 max-w-7xl mx-auto shadow-sm">
            <div className="flex items-center justify-between pb-6 border-b border-zinc-150 dark:border-zinc-800/60 mb-6">
              <h2 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                {editingBlog ? 'Edit Blog Article' : 'Draft New Blog Article'}
              </h2>
              <button
                onClick={() => {
                  setIsCreatingBlog(false)
                  setEditingBlog(null)
                }}
                className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleBlogSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Title */}
                <div className="space-y-2">
                  <label className="block text-xs font-mono tracking-widest text-zinc-495 dark:text-zinc-500 uppercase">
                    Article Title
                  </label>
                  <input
                    type="text"
                    required
                    value={blogForm.title}
                    onChange={(e) => {
                      const newTitle = e.target.value
                      const generatedSlug = newTitle
                        .toLowerCase()
                        .replace(/[^a-z0-9]+/g, '-')
                        .replace(/(^-|-$)+/g, '')
                      setBlogForm({
                        ...blogForm,
                        title: newTitle,
                        slug: generatedSlug,
                      })
                    }}
                    placeholder="Understanding RLS in Supabase"
                    className="w-full bg-transparent p-3 text-sm border border-zinc-200 focus:border-zinc-900 dark:border-zinc-800 dark:focus:border-zinc-100 outline-none rounded-md transition-all duration-300"
                  />
                </div>

                {/* Slug */}
                <div className="space-y-2">
                  <label className="block text-xs font-mono tracking-widest text-zinc-500 dark:text-zinc-500 uppercase">
                    Url Slug
                  </label>
                  <input
                    type="text"
                    required
                    value={blogForm.slug}
                    onChange={(e) => setBlogForm({ ...blogForm, slug: e.target.value })}
                    placeholder="understanding-rls-in-supabase"
                    className="w-full bg-transparent p-3 text-sm border border-zinc-200 focus:border-zinc-900 dark:border-zinc-800 dark:focus:border-zinc-100 outline-none rounded-md transition-all duration-300"
                  />
                </div>
              </div>

              {/* Excerpt */}
              <div className="space-y-2">
                <label className="block text-xs font-mono tracking-widest text-zinc-505 dark:text-zinc-500 uppercase">
                  Teaser Excerpt
                </label>
                <textarea
                  required
                  rows={2}
                  value={blogForm.excerpt}
                  onChange={(e) => setBlogForm({ ...blogForm, excerpt: e.target.value })}
                  placeholder="A deep dive study on setting up Row-Level Security policies to protect PostgreSQL endpoints."
                  className="w-full bg-transparent p-3 text-sm border border-zinc-200 focus:border-zinc-900 dark:border-zinc-800 dark:focus:border-zinc-100 outline-none rounded-md transition-all duration-300 resize-y"
                />
              </div>

              {/* Image Upload Area */}
              <div className="space-y-2">
                <label className="block text-xs font-mono tracking-widest text-zinc-510 dark:text-zinc-500 uppercase">
                  Cover Image URL
                </label>
                <div className="flex gap-4 items-center">
                  <input
                    type="text"
                    value={blogForm.cover_image}
                    onChange={(e) => setBlogForm({ ...blogForm, cover_image: e.target.value })}
                    placeholder="https://supabase-storage-url.com/blog-cover.png"
                    className="flex-1 bg-transparent p-3 text-sm border border-zinc-200 focus:border-zinc-900 dark:border-zinc-800 dark:focus:border-zinc-100 outline-none rounded-md transition-all duration-300"
                  />
                  <div className="relative">
                    <input
                      type="file"
                      id="blog-file-upload"
                      accept="image/*"
                      className="hidden"
                      disabled={uploading}
                      onChange={async (e) => {
                        const file = e.target.files?.[0]
                        if (file) {
                          try {
                            const url = await uploadImage(file, 'blogs')
                            setBlogForm({ ...blogForm, cover_image: url })
                          } catch {}
                        }
                      }}
                    />
                    <label
                      htmlFor="blog-file-upload"
                      className="py-3 px-4 flex items-center gap-2 text-xs font-mono tracking-widest border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-850 rounded-lg cursor-pointer transition-colors whitespace-nowrap"
                    >
                      <Upload className="h-4 w-4" />
                      {uploading ? 'UPLOADING...' : 'UPLOAD IMAGE'}
                    </label>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Tags */}
                <div className="space-y-2">
                  <label className="block text-xs font-mono tracking-widest text-zinc-515 dark:text-zinc-500 uppercase">
                    Tags (Comma-separated)
                  </label>
                  <input
                    type="text"
                    value={blogForm.tagsString}
                    onChange={(e) => setBlogForm({ ...blogForm, tagsString: e.target.value })}
                    placeholder="Postgres, Database, Security"
                    className="w-full bg-transparent p-3 text-sm border border-zinc-200 focus:border-zinc-900 dark:border-zinc-800 dark:focus:border-zinc-100 outline-none rounded-md transition-all duration-300"
                  />
                </div>

                {/* Published Checkbox */}
                <div className="flex items-center gap-3 pt-8">
                  <input
                    id="published"
                    type="checkbox"
                    checked={blogForm.published}
                    onChange={(e) => setBlogForm({ ...blogForm, published: e.target.checked })}
                    className="h-4.5 w-4.5 accent-emerald-500 dark:accent-emerald-400 bg-transparent border-zinc-200 dark:border-zinc-800 rounded cursor-pointer"
                  />
                  <label htmlFor="published" className="text-sm font-semibold cursor-pointer">
                    Publish immediately (Draft if unchecked)
                  </label>
                </div>
              </div>

              {/* RICH SPLIT MARKDOWN EDITOR */}
              <div className="space-y-2">
                <label className="block text-xs font-mono tracking-widest text-zinc-520 dark:text-zinc-500 uppercase">
                  Article Body (Rich Split-Screen Markdown Editor)
                </label>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden">
                  {/* Editor side */}
                  <div className="border-b lg:border-b-0 lg:border-r border-zinc-200 dark:border-zinc-800">
                    <div className="p-3 bg-zinc-50 dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 text-xs font-mono text-zinc-400 dark:text-zinc-500 tracking-widest flex items-center justify-between">
                      <span>EDITOR (.MD)</span>
                    </div>
                    <textarea
                      rows={18}
                      value={blogForm.content}
                      onChange={(e) => setBlogForm({ ...blogForm, content: e.target.value })}
                      placeholder="# Your post title here...&#10;&#10;Write clean rich markdown content here. Supporting code snippets, blockquotes, lists, links, bold tags, headers."
                      className="w-full font-mono bg-transparent p-4 text-sm outline-none resize-y min-h-[300px]"
                    />
                  </div>

                  {/* HTML Live Preview side */}
                  <div className="flex flex-col bg-zinc-50/35 dark:bg-zinc-950/20">
                    <div className="p-3 bg-zinc-50 dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 text-xs font-mono text-zinc-400 dark:text-zinc-500 tracking-widest">
                      <span>LIVE RENDER PREVIEW</span>
                    </div>
                    <div className="p-6 overflow-y-auto max-h-[480px] min-h-[300px] prose dark:prose-invert prose-xs prose-zinc max-w-none scrollbar-thin">
                      {blogForm.content ? (
                        <div
                          dangerouslySetInnerHTML={{ __html: blogPreview }}
                          className="space-y-4"
                        />
                      ) : (
                        <div className="text-zinc-400 dark:text-zinc-600 text-xs font-mono italic">
                          Nothing to display. Write in the editor to see formatting.
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Form Buttons */}
              <div className="flex justify-end gap-3 pt-6 border-t border-zinc-100 dark:border-zinc-800/60">
                <button
                  type="button"
                  onClick={() => {
                    setIsCreatingBlog(false)
                    setEditingBlog(null)
                  }}
                  className="py-2.5 px-5 text-xs font-mono tracking-widest border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-150 dark:hover:bg-zinc-850 rounded-lg transition-colors uppercase"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isPending}
                  className="py-2.5 px-6 text-xs font-bold uppercase tracking-widest rounded-lg bg-zinc-900 text-zinc-50 dark:bg-zinc-50 dark:text-zinc-900 hover:opacity-90 transition-opacity active:scale-[0.98]"
                >
                  {editingBlog ? 'Save Changes' : 'Create Article'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* =========================================================================
            MESSAGES TAB CONTENT
            ========================================================================= */}
        {activeTab === 'messages' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                Contact Inquiries
              </h2>
              <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
                Read, respond, mark as read, or delete incoming public contact submissions.
              </p>
            </div>

            {messages.length === 0 ? (
              <div className="text-center py-20 border border-dashed border-zinc-200 dark:border-zinc-800 rounded-2xl">
                <MessageSquare className="h-12 w-12 mx-auto text-zinc-300 dark:text-zinc-700 mb-4" />
                <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  Inbox is empty
                </h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                  You haven't received any messages yet.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`bg-white dark:bg-zinc-900 border rounded-2xl p-6 shadow-sm transition-all duration-300 ${
                      msg.is_read
                        ? 'border-zinc-200/60 dark:border-zinc-800/80 opacity-75'
                        : 'border-emerald-500/40 dark:border-emerald-500/30 ring-1 ring-emerald-500/20 dark:ring-emerald-500/10'
                    }`}
                  >
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                      {/* Left Info */}
                      <div className="space-y-2 flex-1">
                        <div className="flex items-center gap-3">
                          <span className="font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-1.5 text-sm">
                            <Mail className="h-4 w-4 text-zinc-400" />
                            {msg.name}
                          </span>
                          <span className="text-xs font-mono text-zinc-400 dark:text-zinc-500">
                            &lt;{msg.email}&gt;
                          </span>
                          {!msg.is_read && (
                            <span className="px-2 py-0.5 text-[8px] font-mono tracking-widest uppercase bg-emerald-100 dark:bg-emerald-950/40 border border-emerald-200/50 dark:border-emerald-900/40 text-emerald-800 dark:text-emerald-400 rounded-full">
                              New
                            </span>
                          )}
                        </div>

                        {msg.subject && (
                          <h3 className="text-sm font-semibold text-zinc-800 dark:text-zinc-200">
                            Subject: {msg.subject}
                          </h3>
                        )}

                        <div className="text-xs font-mono text-zinc-400 dark:text-zinc-500 flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {new Date(msg.created_at).toLocaleDateString('en-US', {
                            weekday: 'short',
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric',
                            hour: 'numeric',
                            minute: '2-digit',
                          })}
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex items-center gap-2 shrink-0 md:self-start">
                        <button
                          onClick={() => handleToggleMessageRead(msg.id, msg.is_read)}
                          className={`p-2 rounded-lg border transition-all duration-200 flex items-center gap-1.5 text-xs font-mono ${
                            msg.is_read
                              ? 'bg-zinc-50 dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700 text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200'
                              : 'bg-emerald-50/40 dark:bg-emerald-950/20 border-emerald-200/50 dark:border-emerald-900/30 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-100'
                          }`}
                          title={msg.is_read ? 'Mark as Unread' : 'Mark as Read'}
                        >
                          {msg.is_read ? (
                            <>
                              <CheckCircle className="h-3.5 w-3.5" />
                              READ
                            </>
                          ) : (
                            <>
                              <Sparkles className="h-3.5 w-3.5" />
                              MARK READ
                            </>
                          )}
                        </button>
                        <button
                          onClick={() => handleDeleteMessage(msg.id)}
                          className="p-2 hover:bg-red-50 dark:hover:bg-red-950/20 text-zinc-550 hover:text-red-600 dark:hover:text-red-400 rounded-lg border border-transparent hover:border-red-200/30 dark:hover:border-red-900/30 transition-all duration-200"
                          title="Delete message"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>

                    {/* Message Body */}
                    <div className="mt-4 p-4 rounded-xl bg-zinc-50/50 dark:bg-zinc-950/40 border border-zinc-100 dark:border-zinc-800 text-xs font-mono text-zinc-700 dark:text-zinc-300 leading-relaxed whitespace-pre-wrap">
                      {msg.message}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  )
}
