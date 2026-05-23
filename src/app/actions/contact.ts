"use server"

import { createClient } from "@/utils/supabase/server"
import { contactFormSchema } from "@/utils/schemas"
import { revalidatePath } from "next/cache"

/**
 * Public action to submit a contact form message.
 */
export interface ContactFormState {
  success: boolean
  error?: {
    name?: string[]
    email?: string[]
    subject?: string[]
    message?: string[]
    global?: string
  }
}

/**
 * Public action to submit a contact form message.
 */
export async function submitContactForm(prevState: any, formData: FormData): Promise<ContactFormState> {
  const validatedFields = contactFormSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    subject: formData.get("subject"),
    message: formData.get("message"),
  })

  if (!validatedFields.success) {
    const fieldErrors = validatedFields.error.flatten().fieldErrors
    return {
      success: false,
      error: {
        name: fieldErrors.name,
        email: fieldErrors.email,
        subject: fieldErrors.subject,
        message: fieldErrors.message,
      },
    }
  }

  try {
    const supabase = await createClient()
    const { error } = await supabase
      .from("contact_messages")
      .insert([validatedFields.data])

    if (error) {
      console.error("Database error:", error)
      return { 
        success: false, 
        error: { 
          global: "Failed to submit message to the database." 
        } 
      }
    }

    return { success: true }
  } catch (err: any) {
    console.error("Server Action error:", err)
    return { 
      success: false, 
      error: { 
        global: err.message || "An unexpected error occurred." 
      } 
    }
  }
}


/**
 * Admin action to fetch contact messages.
 */
export async function getContactMessages() {
  const supabase = await createClient()
  
  // Verify admin session
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    throw new Error("Unauthorized")
  }

  const { data, error } = await supabase
    .from("contact_messages")
    .select("*")
    .order("created_at", { ascending: false })

  if (error) {
    console.error("Failed to fetch messages:", error)
    throw new Error(error.message)
  }

  return data
}

/**
 * Admin action to mark a message as read or unread.
 */
export async function toggleMessageReadStatus(id: string, is_read: boolean) {
  const supabase = await createClient()

  // Verify admin session
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    throw new Error("Unauthorized")
  }

  const { error } = await supabase
    .from("contact_messages")
    .update({ is_read })
    .eq("id", id)

  if (error) {
    console.error("Failed to update message status:", error)
    throw new Error(error.message)
  }

  revalidatePath("/admin")
  return { success: true }
}

/**
 * Admin action to delete a contact message.
 */
export async function deleteContactMessage(id: string) {
  const supabase = await createClient()

  // Verify admin session
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    throw new Error("Unauthorized")
  }

  const { error } = await supabase
    .from("contact_messages")
    .delete()
    .eq("id", id)

  if (error) {
    console.error("Failed to delete message:", error)
    throw new Error(error.message)
  }

  revalidatePath("/admin")
  return { success: true }
}
