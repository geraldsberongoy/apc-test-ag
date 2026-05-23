import { z } from "zod";

export const contactFormSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email address"),
  subject: z.string().optional().nullable(),
  message: z.string().min(1, "Message is required"),
});

export const projectSchema = z.object({
  title: z.string().min(1, "Title is required"),
  slug: z.string().min(1, "Slug is required"),
  description: z.string().min(1, "Description is required"),
  problem_statement: z.string().optional().nullable(),
  solution_details: z.string().optional().nullable(),
  cover_image: z.string().optional().nullable(),
  live_url: z
    .string()
    .transform((val) => (val === "" ? null : val))
    .pipe(z.string().url("Invalid Live URL").nullable().or(z.literal(null)))
    .optional()
    .nullable(),
  github_url: z
    .string()
    .transform((val) => (val === "" ? null : val))
    .pipe(z.string().url("Invalid GitHub URL").nullable().or(z.literal(null)))
    .optional()
    .nullable(),
  tags: z.array(z.string()).default([]),
  is_featured: z.boolean().default(false),
});

export const blogSchema = z.object({
  title: z.string().min(1, "Title is required"),
  slug: z.string().min(1, "Slug is required"),
  content: z.string().min(1, "Content is required"),
  excerpt: z.string().min(1, "Excerpt is required"),
  cover_image: z.string().optional().nullable(),
  published: z.boolean().default(false),
  tags: z.array(z.string()).default([]),
});

export type ContactFormInput = z.infer<typeof contactFormSchema>;
export type ProjectInput = z.infer<typeof projectSchema>;
export type BlogInput = z.infer<typeof blogSchema>;
