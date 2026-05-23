# System Design Document (SDD): Full-Stack Minimalist Portfolio & Blog

## 1. System Architecture
The application is built on a modern server-first architecture leveraging Next.js (App Router), styled with Tailwind CSS, and powered by Supabase as a Backend-as-a-Service (BaaS). The system is deployed and served globally via the Vercel Edge Network.

Below is the architectural diagram of the system showing user interactions, data flow, and components:

```mermaid
graph TD
    User([Public Visitor]) -->|Browses / Router| NextApp[Next.js App Router / Vercel]
    Admin([Owner / Admin]) -->|Logs in & Manages /admin| NextApp
    
    subgraph "Next.js Server Side (Vercel)"
        NextApp --> |Renders| ClientComp[Client Components (Tailwind CSS)]
        NextApp --> |Fetches Data| ServerAction[Server Actions / Server Components]
        NextApp --> |Protects Routes| Middleware[Next.js Middleware]
    end
    
    subgraph "Supabase Backend (Cloud)"
        ServerAction -->|Queries/Mutates| Postgres[(PostgreSQL Database)]
        Middleware -->|Verifies Token| SupaAuth[Supabase Auth]
        ServerAction -->|Reads/Writes Assets| SupaStorage[Supabase Storage Buckets]
    end
    
    classDef main fill:#f9f,stroke:#333,stroke-width:2px;
    classDef supabase fill:#bbf,stroke:#333,stroke-width:2px;
    class NextApp,ServerAction,Middleware main;
    class Postgres,SupaAuth,SupaStorage supabase;
```

---

## 2. Database Schema Design (PostgreSQL)

To achieve full-stack functionality, the database must store projects, blogs, skills, leadership records, and contact submissions. Row-Level Security (RLS) is applied to all tables to ensure database integrity and safety.

### 2.1. Table: `profiles`
Holds admin-specific configuration and details. Linked directly to Supabase Auth (`auth.users`).
```sql
CREATE TABLE public.profiles (
    id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
    full_name TEXT NOT NULL,
    avatar_url TEXT,
    bio TEXT,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);
```

### 2.2. Table: `projects`
Stores the dynamic list of project showcases.
```sql
CREATE TABLE public.projects (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    title TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    description TEXT NOT NULL, -- Brief teaser
    problem_statement TEXT,
    solution_details TEXT, -- Rich Markdown content
    cover_image TEXT,
    live_url TEXT,
    github_url TEXT,
    tags TEXT[] DEFAULT '{}'::TEXT[] NOT NULL,
    is_featured BOOLEAN DEFAULT false NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);
```

### 2.3. Table: `blogs`
Stores markdown-based articles.
```sql
CREATE TABLE public.blogs (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    title TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    content TEXT NOT NULL, -- Rich MDX/Markdown content
    excerpt TEXT NOT NULL,
    cover_image TEXT,
    published BOOLEAN DEFAULT false NOT NULL,
    published_at TIMESTAMP WITH TIME ZONE,
    tags TEXT[] DEFAULT '{}'::TEXT[] NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);
```

### 2.4. Table: `skills`
Stores categorized developer skills. Allows the UI to load skill items dynamically.
```sql
CREATE TABLE public.skills (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name TEXT NOT NULL,
    category TEXT NOT NULL, -- e.g., 'Languages', 'Frameworks', 'Databases', 'Tools'
    proficiency_level INTEGER CHECK (proficiency_level >= 0 AND proficiency_level <= 100),
    display_order INTEGER DEFAULT 0 NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);
```

### 2.5. Table: `leadership`
Highlights community, mentoring, and leadership roles.
```sql
CREATE TABLE public.leadership (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    role TEXT NOT NULL,
    organization TEXT NOT NULL,
    period TEXT NOT NULL, -- e.g., '2024 - Present'
    description TEXT NOT NULL,
    display_order INTEGER DEFAULT 0 NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);
```

### 2.6. Table: `contact_messages`
Stores contact queries submitted by users.
```sql
CREATE TABLE public.contact_messages (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    subject TEXT,
    message TEXT NOT NULL,
    is_read BOOLEAN DEFAULT false NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);
```

---

## 3. Row-Level Security (RLS) Policy Specifications
Security is implemented directly inside Supabase using RLS policies to safeguard sensitive operations.

| Table | SELECT Policy | INSERT Policy | UPDATE/DELETE Policy |
| :--- | :--- | :--- | :--- |
| `profiles` | Public (Read-Only) | Denied | Authenticated Admin Only (`auth.uid() = id`) |
| `projects` | Public (Read-Only) | Authenticated Admin Only | Authenticated Admin Only |
| `blogs` | Public where `published = true` | Authenticated Admin Only | Authenticated Admin Only |
| `skills` | Public (Read-Only) | Authenticated Admin Only | Authenticated Admin Only |
| `leadership` | Public (Read-Only) | Authenticated Admin Only | Authenticated Admin Only |
| `contact_messages` | Authenticated Admin Only | Public (Write-Only) | Authenticated Admin Only |

---

## 4. API & Data Fetching (Next.js Server Actions)
To minimize bundle size and eliminate traditional REST endpoints, all database mutations are handled via Next.js **Server Actions**. Public page fetches are done via server-side asynchronous Postgres queries through the Supabase client.

### 4.1. Server Action: `submitContactForm(data)`
Inserts public messages into the `contact_messages` table. Uses strict Zod server-side validation.
```typescript
"use server"
// Example pseudo-code structure
import { createClient } from "@/utils/supabase/server"
import { contactFormSchema } from "@/utils/schemas"

export async function submitContactForm(prevState: any, formData: FormData) {
  const validatedFields = contactFormSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    subject: formData.get("subject"),
    message: formData.get("message"),
  });
  
  if (!validatedFields.success) return { error: "Validation failed" };
  
  const supabase = await createClient();
  const { error } = await supabase
    .from("contact_messages")
    .insert([validatedFields.data]);
    
  if (error) return { error: "Server insertion failed" };
  return { success: true };
}
```

### 4.2. Server Action: `createOrUpdateBlog(blogData)`
Protected mutation. Verifies user identity before saving or publishing content.
```typescript
"use server"
import { createClient } from "@/utils/supabase/server"

export async function createOrUpdateBlog(blogData: BlogPayload) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Unauthorized");

  // Perform Insert / Update Logic in public.blogs
}
```

---

## 5. Storage Architecture
A dedicated public bucket named `portfolio-assets` is created in Supabase Storage.
- **Folder Structure:**
  - `projects/`: Cover photos and architecture drafts.
  - `blogs/`: Images embedded within Markdown files.
  - `avatars/`: Admin profile pictures.
- **Policy:** Public read access allowed for everyone; write/delete restricted strictly to authenticated admin users.

---

## 6. Authentication & Route Protection (Next.js Middleware)
Admin route isolation is achieved utilizing Next.js custom Edge Middleware.
1. When a user requests a path prefixing `/admin` (except `/admin/login`), the `middleware.ts` runs.
2. It calls `supabase.auth.getUser()`.
3. If no session is active or the user token is invalid, it intercepts the routing and redirects the visitor instantly to `/admin/login`.
4. If valid, the session is refreshed and access is transparently granted.

---

## 7. Deployment Configuration & Environments
- **Environment Variables Required (Vercel System settings):**
  - `NEXT_PUBLIC_SUPABASE_URL`: API Endpoint for client queries.
  - `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Public client-safe access token.
  - `SUPABASE_SERVICE_ROLE_KEY`: Admin private key (Strictly kept in server-side Next.js environment).
- **Optimization Hooks:** Vercel edge configuration enables Next.js ISR (Incremental Static Regeneration) for the dynamic project and blog routes, keeping page loads under 100ms globally by caching content, and automatically revalidating when updates occur via webhook/on-demand tags.
