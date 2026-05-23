"use server"

import { createClient } from "@/utils/supabase/server"
import { blogSchema, type BlogInput } from "@/utils/schemas"
import { revalidatePath } from "next/cache"

/**
 * Fetch all blogs.
 */
export async function getBlogs() {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from("blogs")
    .select("*")
    .order("created_at", { ascending: false })

  if (error) {
    console.error("Failed to fetch blogs:", error)
    throw new Error(error.message)
  }

  return data
}

/**
 * Fetch a single blog by slug.
 */
export async function getBlogBySlug(slug: string) {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from("blogs")
    .select("*")
    .eq("slug", slug)
    .single()

  if (error) {
    console.error(`Failed to fetch blog with slug ${slug}:`, error)
    return null
  }

  return data
}

/**
 * Create a new blog post. Secured using auth session check.
 */
export async function createBlog(input: BlogInput) {
  const supabase = await createClient()

  // Verify session
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    throw new Error("Unauthorized")
  }

  // Zod validate
  const validatedFields = blogSchema.safeParse(input)
  if (!validatedFields.success) {
    return {
      success: false,
      error: validatedFields.error.flatten().fieldErrors,
    }
  }

  const { data: validatedData } = validatedFields

  const blogPayload: any = {
    ...validatedData,
    published_at: validatedData.published ? new Date().toISOString() : null,
  }

  const { error } = await supabase
    .from("blogs")
    .insert([blogPayload])

  if (error) {
    console.error("Database error creating blog:", error)
    return {
      success: false,
      error: { global: [error.message] },
    }
  }

  revalidatePath("/")
  revalidatePath("/blog")
  revalidatePath(`/blog/${validatedData.slug}`)
  revalidatePath("/admin")
  return { success: true }
}

/**
 * Update an existing blog post. Secured using auth session check.
 */
export async function updateBlog(id: string, input: BlogInput) {
  const supabase = await createClient()

  // Verify session
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    throw new Error("Unauthorized")
  }

  // Zod validate
  const validatedFields = blogSchema.safeParse(input)
  if (!validatedFields.success) {
    return {
      success: false,
      error: validatedFields.error.flatten().fieldErrors,
    }
  }

  const { data: validatedData } = validatedFields

  // Fetch current published state to determine published_at changes
  const { data: currentBlog } = await supabase
    .from("blogs")
    .select("published, published_at")
    .eq("id", id)
    .single()

  let published_at = currentBlog?.published_at
  if (validatedData.published && !currentBlog?.published) {
    published_at = new Date().toISOString()
  } else if (!validatedData.published) {
    published_at = null
  }

  const blogPayload = {
    ...validatedData,
    published_at,
    updated_at: new Date().toISOString(),
  }

  const { error } = await supabase
    .from("blogs")
    .update(blogPayload)
    .eq("id", id)

  if (error) {
    console.error("Database error updating blog:", error)
    return {
      success: false,
      error: { global: [error.message] },
    }
  }

  revalidatePath("/")
  revalidatePath("/blog")
  revalidatePath(`/blog/${validatedData.slug}`)
  revalidatePath("/admin")
  return { success: true }
}

/**
 * Delete a blog post. Secured using auth session check.
 */
export async function deleteBlog(id: string) {
  const supabase = await createClient()

  // Verify session
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    throw new Error("Unauthorized")
  }

  // Get slug for cache revalidation
  const { data: blog } = await supabase
    .from("blogs")
    .select("slug")
    .eq("id", id)
    .single()

  const { error } = await supabase
    .from("blogs")
    .delete()
    .eq("id", id)

  if (error) {
    console.error("Database error deleting blog:", error)
    throw new Error(error.message)
  }

  revalidatePath("/")
  revalidatePath("/blog")
  if (blog?.slug) {
    revalidatePath(`/blog/${blog.slug}`)
  }
  revalidatePath("/admin")
  return { success: true }
}

/**
 * Quick toggle publication state. Secured using auth session check.
 */
export async function toggleBlogPublishStatus(id: string, published: boolean) {
  const supabase = await createClient()

  // Verify session
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    throw new Error("Unauthorized")
  }

  const payload: any = {
    published,
    updated_at: new Date().toISOString(),
  }

  if (published) {
    payload.published_at = new Date().toISOString()
  } else {
    payload.published_at = null
  }

  const { data: blog } = await supabase
    .from("blogs")
    .select("slug")
    .eq("id", id)
    .single()

  const { error } = await supabase
    .from("blogs")
    .update(payload)
    .eq("id", id)

  if (error) {
    console.error("Database error toggling publish state:", error)
    throw new Error(error.message)
  }

  revalidatePath("/")
  revalidatePath("/blog")
  if (blog?.slug) {
    revalidatePath(`/blog/${blog.slug}`)
  }
  revalidatePath("/admin")
  return { success: true }
}
