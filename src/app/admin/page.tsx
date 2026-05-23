import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import { getProjects } from '@/app/actions/projects'
import { getBlogs } from '@/app/actions/blogs'
import { getContactMessages } from '@/app/actions/contact'
import AdminDashboard from './AdminDashboard'

export const dynamic = 'force-dynamic'

export default async function AdminPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/admin/login')
  }

  let projects: any[] = []
  let blogs: any[] = []
  let messages: any[] = []

  try {
    projects = await getProjects()
  } catch (err) {
    console.error('Error fetching projects in admin page:', err)
  }

  try {
    blogs = await getBlogs()
  } catch (err) {
    console.error('Error fetching blogs in admin page:', err)
  }

  try {
    messages = await getContactMessages()
  } catch (err) {
    console.error('Error fetching messages in admin page:', err)
  }

  return (
    <AdminDashboard
      initialProjects={projects}
      initialBlogs={blogs}
      initialMessages={messages}
    />
  )
}
