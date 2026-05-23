# Product Requirements Document (PRD): Full-Stack Minimalist Portfolio & Blog

## 1. Document Overview
This document outlines the product requirements, features, user experience goals, and implementation priority for the development of a premium, minimalist, full-stack personal portfolio and blog. 

---

## 2. Product Objectives
- **Professional Showcase:** Elegantly display professional background, career trajectory, technical proficiency, and leadership experience.
- **Dynamic Content Management:** Empower the user to dynamically add, edit, and delete projects and blog posts without modifying source code, utilizing a secure full-stack dashboard.
- **Visual Excellence:** Provide a high-end, premium minimalist aesthetic supporting seamless Light and Dark modes.
- **High Performance:** Optimize for speed, accessibility, and search engine visibility (SEO) using Next.js and Vercel.

---

## 3. Tech Stack
- **Framework:** Next.js (App Router, React 19)
- **Styling:** Tailwind CSS (Minimalist utility styling)
- **Database & Services:** Supabase (PostgreSQL DB, Row-Level Security, Auth, and Storage for images)
- **Deployment:** Vercel (Optimized for Next.js, edge caching, continuous integration)

---

## 4. Key Sections & Features

### 4.1. Shell & Global Features
- **Light / Dark Mode Toggle:** Elegant, low-distraction switch that remembers user preferences via localStorage and matches system settings by default.
- **Navigation Bar:** Sticky, glassmorphic layout featuring the logo, direct route links (Home, Projects, Blog), and the dark/light toggle.
- **SEO & Metadata:** Custom-tailored metadata for each route, structured JSON-LD schema for professional portfolio indexation.

### 4.2. Main Landing Page (`/`)
- **Hero Section:** Bold typography, brief professional tagline, visual elements with micro-animations, and a focal CTA leading to projects/contact.
- **About & Professional Background:** A biographical section detailing career evolution, structured in a beautiful minimalist timeline.
- **Technical Skills:** A categorized, visually striking layout (e.g., Languages, Frameworks, Cloud & DB, Tools) containing interactive tags.
- **Leadership Section:** A dedicated showcase for mentoring activities, initiatives, speaking engagements, and community contributions.
- **Contact CTA:** An elegant form capturing messages directly to the Supabase database with instant feedback, alongside professional links (GitHub, LinkedIn, Email).

### 4.3. Projects Page (`/projects` & `/projects/[slug]`)
- **Main Catalog:** Grid of all work, loaded dynamically from Supabase.
- **Filtering:** Instant visual filtering by tags or technology categories (e.g., Frontend, Full Stack, Systems).
- **Case Study Detail Pages:** Individual dynamic routes presenting a deep-dive case study with:
  - Description and Problem Statement
  - Architectural Approach & Design decisions
  - Key challenges solved
  - Live preview and GitHub repository links

### 4.4. Blog Page (`/blog` & `/blog/[slug]`)
- **Article Grid:** Sorted list of published blogs with read times, publication dates, and category tags.
- **Reading Interface:** Immersive reading view with a beautiful markdown/MDX parser, syntax highlighting for code blocks, and a progress scrollbar.

### 4.5. Admin Dashboard (`/admin` - Protected Route)
- **Authentication:** Restrictive Supabase password login for the administrator.
- **Project Manager:** CRUD dashboard to create, read, update, and delete projects, complete with file uploading for cover images.
- **Blog Editor:** A rich markdown-supported text editor for composing and publishing blog posts.
- **Lead / Message Reader:** View messages sent through the Contact CTA form.

---

## 5. User Experience & Design Language
- **Minimalist Aesthetic:** Emphasize high-contrast typography, generous negative space, and a curated color palette (such as Slate/Zinc neutrals with a single accent brand color like Emerald or Violet).
- **Transitions:** Use CSS/Framer Motion transitions for route changes, theme switches, and interactive hover scales.
- **Mobile First:** Ensure absolute responsiveness across all screen breakpoints, especially on touch-based mobile displays.

---

## 6. AI-Driven Task Prioritization & Roadmap
To ensure maximum development efficiency, tasks are structured based on complexity, dependencies, and visual progression. Core structural shells and visual styles are established first, followed by route plumbing, backend setup, and finally dashboard controls.

| Priority | Task Group | Description | Rationale |
| :--- | :--- | :--- | :--- |
| **P0** | **Base Design System & Core Shell** | Set up Next.js App, tailwind config, dark/light context, and static landing components (Hero, About, Skills, Leadership, footer). | Foundation of the site's styling and core identity. |
| **P0** | **Routing & Page Shells** | Establish routes for `/projects` and `/blog` with static data; build layout navigation. | Outlines site framework and enables multi-page experience early. |
| **P1** | **Supabase DB Setup** | Create Supabase tables for projects, blogs, categories, and contact messages. Implement secure RLS policies. | Prerequisite for all dynamic data loading. |
| **P1** | **Dynamic Projects & Blog Rendering**| Replace static pages with server components fetching from Supabase. Implement MDX rendering for blog contents. | Turns the static shell into a functional database-driven site. |
| **P2** | **Admin Authentication & Dashboard** | Build the `/admin` workspace. Set up admin login and create forms for updating projects, blogs, and skills. | Provides GUI for content creation, unlocking easy edits. |
| **P2** | **Contact Form Integration & Alerts**| Connect the landing page contact form to Supabase. Implement basic email notifications (e.g., via edge functions). | Completes the end-to-end full-stack user loop. |
| **P3** | **Premium Polish & SEO** | Fine-tune micro-animations, add custom fonts, configure open graph metadata, and optimize Core Web Vitals. | Elevates the portfolio from a standard app to a state-of-the-art experience. |

---

## 7. Non-Functional Requirements
- **Performance:** Grade A on Lighthouse audits (95+ score for Performance, Accessibility, and SEO).
- **Security:** Strict Supabase RLS (Row-Level Security) so public users can only read published blogs/projects and insert contact entries, while write operations are restricted to the authenticated admin.
- **Accessibility:** Fully semantic HTML tags and ARIA compliant roles for screen-reader accessibility.
