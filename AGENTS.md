# AGENTS.md: Project Orchestration Blueprint & Agent Instructions

This document serves as the master orchestrator, architectural blueprint, and step-by-step instruction set for **AI Agents** and developers working on this Personal Portfolio & Blog codebase. 

---

## 1. Project Context & Objectives
This project is a high-performance, full-stack, personal portfolio and blog designed with an ultra-minimalist aesthetic. It supports dynamic content updates via an administrative dashboard, secure databases, dynamic pagination/filtering, light/dark themes, and automated SEO schema integration.

### Core Stack
- **Framework:** Next.js (App Router, Tailwind CSS)
- **Backend-as-a-Service:** Supabase (Auth, PostgreSQL Database, RLS, Storage)
- **Hosting & Edge Routing:** Vercel

---

## 2. Directory Structure Blueprint
Agents modifying or creating files should follow this directory structure strictly:

```
├── .github/                  # GitHub Actions CI/CD workflows
├── docs/                     # Technical specifications and architectural docs
│   ├── prd.md                # Product Requirements Document
│   ├── sdd.md                # System Design Document
│   └── design.md             # UI/UX Design System Guidelines
├── src/
│   ├── app/                  # Next.js App Router folders
│   │   ├── layout.tsx        # Base template (Navbar, Footer, Providers)
│   │   ├── page.tsx          # Main landing index (Hero, About, Skills, Leadership, Contact CTA)
│   │   ├── projects/
│   │   │   ├── page.tsx      # Multi-project grid filtering layout
│   │   │   └── [slug]/
│   │   │       └── page.tsx  # Dynamic project case study details
│   │   ├── blog/
│   │   │   ├── page.tsx      # Dynamic list of blog articles
│   │   │   └── [slug]/
│   │   │       └── page.tsx  # Markdown/MDX rendered blog articles
│   │   ├── admin/
│   │   │   ├── page.tsx      # Secure Admin CRUD control dashboard
│   │   │   └── login/
│   │   │       └── page.tsx  # Admin credentials entry portal
│   │   └── middleware.ts     # Route isolation filter (Supabase Session verify)
│   ├── components/           # Reusable UI modules (Cards, Navs, Forms)
│   │   ├── ui/               # Core design elements (Button, Input, Badge)
│   │   ├── ThemeToggle.tsx   # Theme switch node
│   │   └── Timeline.tsx      # Career progression visual timeline
│   ├── utils/                # Helper files
│   │   ├── supabase/
│   │   │   ├── client.ts     # Supabase client instantiation (Browser-safe)
│   │   │   ├── server.ts     # Supabase client instantiation (Server-safe)
│   │   │   └── middleware.ts # Session refresh token helper for Next.js Middleware
│   │   └── schemas.ts        # Zod input validation schemas
│   └── styles/
│       └── globals.css       # Core Tailwind directives & glassmorphic system
├── tailwind.config.ts        # Extended colors, animations, typography configurations
├── AGENTS.md                 # This file (Master Orchestrator)
└── README.md                 # Public introduction
```

---

## 3. Strict Coding Guidelines for Agents

### 3.1. Styling & Themes
1. **No Utility Ad-hoc Overrides:** Always adhere to the spacing scales and color configurations detailed in [design.md](file:///c:/Users/User/CODERIST/apc%20test/apc-test-ag/docs/design.md).
2. **Light/Dark Compliance:** Do not hardcode colors like `bg-white` or `text-black` without their dark counterparts. Use `bg-white dark:bg-zinc-950` and `text-zinc-900 dark:text-zinc-100` consistently.
3. **Typography:** Use only custom, pre-configured typography rules. Do not use random text colors; stick to `text-zinc-500` or `text-zinc-400` for muted text.

### 3.2. Data Mutations & Security
1. **Server Actions First:** Use Next.js **Server Actions** (`"use server"`) for database writes (Contact submissions, admin CRUD). Avoid writing standard API endpoints unless strictly necessary.
2. **Input Validation:** Every form submission must pass Zod schemas (defined in `@/utils/schemas`) server-side before querying the database.
3. **RLS (Row-Level Security) Safety:** Do not disable or bypass RLS. Always connect using browser-safe or server-safe client functions that preserve the security parameters specified in [sdd.md](file:///c:/Users/User/CODERIST/apc%20test/apc-test-ag/docs/sdd.md).
4. **Environment Safety:** Never expose `SUPABASE_SERVICE_ROLE_KEY` inside client-side components.

### 3.3. File Modifications & Document Integrity
- Maintain documentation integrity: Never strip existing developer comments or docstrings from source files unless requested.
- Prioritize atomic edits: Use the narrowest block possible when using edit tools to make edits to target code blocks.

---

## 4. Interactive Implementation Roadmap (Agent Tasks Checklist)

This step-by-step checklist serves as the tracking board for future agents. Mark items as `[/]` when starting work on them, and `[x]` when completed.

### Phase 1: Core Shell & Design System [Priority: P0]
- [ ] Initialize standard Next.js App Router project in the root directory.
  - Setup Tailwind CSS, custom Fonts (Inter/Outfit), and basic project directories.
- [ ] Create `src/styles/globals.css` with minimalist custom variables and glassmorphism.
- [ ] Create Theme Context/Provider and `ThemeToggle.tsx` component. Ensure persistent light/dark themes.
- [ ] Build the base layout (`layout.tsx`) including the glassmorphic `Header` / `Navbar` and minimalist `Footer`.

### Phase 2: Static Landing Page & Timeline [Priority: P0]
- [ ] Develop the static Home Page `/` matching [design.md](file:///c:/Users/User/CODERIST/apc%20test/apc-test-ag/docs/design.md):
  - [ ] **Hero Section:** Premium typography, concise tagline, custom CTAs.
  - [ ] **About & Professional Background:** Integrated with an elegant vertical timelines module.
  - [ ] **Technical Skills:** Categorized layout with clean tags and hover micro-animations.
  - [ ] **Leadership:** Minimalist cards for community and mentoring roles.
  - [ ] **Contact CTA:** Beautiful forms with transparent inputs and bottom-border highlights.

### Phase 3: Supabase Setup & RLS [Priority: P1]
- [ ] Connect to Supabase and execute the database migrations listed in [sdd.md](file:///c:/Users/User/CODERIST/apc%20test/apc-test-ag/docs/sdd.md):
  - Create tables for `profiles`, `projects`, `blogs`, `skills`, `leadership`, and `contact_messages`.
- [ ] Configure Row-Level Security (RLS) policies for each table.
- [ ] Create a storage bucket `portfolio-assets` and define public read & write constraints.
- [ ] Add the Supabase initialization files (`src/utils/supabase/client.ts`, `server.ts`, and `middleware.ts`).

### Phase 4: Dynamic Project Catalog & Blog Sections [Priority: P1]
- [ ] Set up the dynamic projects route (`/projects` & `/projects/[slug]`):
  - [ ] Query and display projects from Supabase.
  - [ ] Implement category/tag client-side filtering.
  - [ ] Render dynamic detail case studies featuring problem/solution statements and repository links.
- [ ] Set up the dynamic blogs route (`/blog` & `/blog/[slug]`):
  - [ ] Display articles queried from the Supabase database.
  - [ ] Install and configure an MDX/Markdown parsing utility (e.g., `next-mdx-remote` or `marked`) with custom React styling.

### Phase 5: Admin Panel & Form Integration [Priority: P2]
- [ ] Set up Admin Authentication:
  - Create login screen at `/admin/login` connected to Supabase Auth.
  - Set up Next.js `middleware.ts` in root to restrict `/admin` sub-routes to active sessions.
- [ ] Build Admin CRUD interface at `/admin`:
  - Forms to create, edit, delete projects and write blogs.
  - Integrate image upload logic pointing to Supabase Storage `portfolio-assets`.
- [ ] Create Zod schemas at `src/utils/schemas.ts` and write Next.js **Server Actions** for all CRUD tasks.

### Phase 6: Contact Submissions, Polish, & SEO [Priority: P2/P3]
- [ ] Implement the Contact form Server Action submitting inquiries to the `contact_messages` database.
- [ ] Create an admin reader inside `/admin` to view incoming messages.
- [ ] Configure automatic structured SEO schemas (JSON-LD) and meta descriptors for each page.
- [ ] Optimize load times and animations (Core Web Vitals tuning).
- [ ] Setup Vercel on-demand revalidation to clear dynamic page cache when admin updates content.
