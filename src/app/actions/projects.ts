"use server"

import { createClient } from "@/utils/supabase/server"
import { projectSchema, type ProjectInput } from "@/utils/schemas"
import { revalidatePath } from "next/cache"

/**
 * Fetch all projects.
 */
export async function getProjects() {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .order("created_at", { ascending: false })

  if (error) {
    console.error("Failed to fetch projects:", error)
    throw new Error(error.message)
  }

  return data
}

/**
 * Fetch a single project by slug.
 */
export async function getProjectBySlug(slug: string) {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .eq("slug", slug)
    .single()

  if (error) {
    console.error(`Failed to fetch project with slug ${slug}:`, error)
    return null
  }

  return data
}

/**
 * Create a new project. Secured using auth session check.
 */
export async function createProject(input: ProjectInput) {
  const supabase = await createClient()

  // Verify session
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    throw new Error("Unauthorized")
  }

  // Zod validate
  const validatedFields = projectSchema.safeParse(input)
  if (!validatedFields.success) {
    return {
      success: false,
      error: validatedFields.error.flatten().fieldErrors,
    }
  }

  const { error } = await supabase
    .from("projects")
    .insert([validatedFields.data])

  if (error) {
    console.error("Database error creating project:", error)
    return {
      success: false,
      error: { global: [error.message] },
    }
  }

  revalidatePath("/")
  revalidatePath("/projects")
  revalidatePath(`/projects/${validatedFields.data.slug}`)
  revalidatePath("/admin")
  return { success: true }
}

/**
 * Update an existing project. Secured using auth session check.
 */
export async function updateProject(id: string, input: ProjectInput) {
  const supabase = await createClient()

  // Verify session
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    throw new Error("Unauthorized")
  }

  // Zod validate
  const validatedFields = projectSchema.safeParse(input)
  if (!validatedFields.success) {
    return {
      success: false,
      error: validatedFields.error.flatten().fieldErrors,
    }
  }

  const { error } = await supabase
    .from("projects")
    .update({
      ...validatedFields.data,
      updated_at: new Date().toISOString()
    })
    .eq("id", id)

  if (error) {
    console.error("Database error updating project:", error)
    return {
      success: false,
      error: { global: [error.message] },
    }
  }

  revalidatePath("/")
  revalidatePath("/projects")
  revalidatePath(`/projects/${validatedFields.data.slug}`)
  revalidatePath("/admin")
  return { success: true }
}

/**
 * Delete a project. Secured using auth session check.
 */
export async function deleteProject(id: string) {
  const supabase = await createClient()

  // Verify session
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    throw new Error("Unauthorized")
  }

  // Get project details to revalidate its slug route if necessary
  const { data: project } = await supabase
    .from("projects")
    .select("slug")
    .eq("id", id)
    .single()

  const { error } = await supabase
    .from("projects")
    .delete()
    .eq("id", id)

  if (error) {
    console.error("Database error deleting project:", error)
    throw new Error(error.message)
  }

  revalidatePath("/")
  revalidatePath("/projects")
  if (project?.slug) {
    revalidatePath(`/projects/${project.slug}`)
  }
  revalidatePath("/admin")
  return { success: true }
}
