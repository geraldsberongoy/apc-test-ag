# UI/UX Design System Document: Minimalist Portfolio & Blog

## 1. Core Philosophy & Design Aesthetic
The aesthetic of this project is **Ultra-Minimalist & Premium**. It is inspired by high-end design agencies and modern tech interfaces (e.g., Vercel, Linear, Apple) that prioritize content readability, generous negative space, sleek structural lines, elegant typography, and micro-interactions.

### Key Goals:
- **Quiet Luxury:** No gaudy graphics or hyper-saturated primary colors. Use deep charcoal tones, bone whites, and highly calculated neutral gradients.
- **Responsiveness & Tactile Interactions:** Hover, focus, and state transitions should be smooth, soft, and satisfying.
- **Contrast & Hierarchy:** Focus attention using oversized, high-contrast headings combined with muted metadata.

---

## 2. Color Palette & Dark/Light Mode Systems

### 2.1. The Neutral Scale
A hybrid of Zinc and Slate tones provides a natural, clean gray that is less harsh than absolute blacks/whites.

| UI Element | Light Mode | Dark Mode | Tailwind Equivalent |
| :--- | :--- | :--- | :--- |
| **Primary Canvas** | Bone White | Deep Charcoal | `bg-zinc-50` / `bg-zinc-950` |
| **Card / Surface Canvas**| Pure White | Zinc Charcoal | `bg-white` / `bg-zinc-900` |
| **Primary Text** | Rich Ink | Bright Silver | `text-zinc-900` / `text-zinc-100` |
| **Secondary Text** | Dark Muted | Soft Muted | `text-zinc-500` / `text-zinc-400` |
| **Subtle Borders** | Light Slate | Charcoal Gray | `border-zinc-200/60` / `border-zinc-800/80` |

### 2.2. Accent Tones
To highlight focus points (e.g., active routes, CTAs, skill badges) without overwhelming the minimalistic look:
- **Brand Accent:** Emerald / Teal (`emerald-500` in Dark Mode, `emerald-600` in Light Mode) for primary highlights, representing growth and technical execution.
- **Focus Accent:** Violet (`violet-500`) for interactive alerts or secondary selections.
- **Muted Highlights:** Soft background highlights (`bg-zinc-100/80` or `bg-zinc-800/50`).

---

## 3. Typography & Typography Scale
Using clean, modern geometric/humanist sans-serif typefaces such as **Geist Sans** (designed by Vercel) or **Inter** / **Outfit** via Google Fonts.

- **Title / Display Font:** Geist Sans (or Outfit) - Wide, crisp, and high impact.
- **Body Font:** Inter - Highly readable at small font-sizes.
- **Mono Font:** Geist Mono - Used for code blocks, timestamps, and technology tags.

### Typography Hierarchy:
- **Hero Title:** `text-4xl md:text-6xl font-extrabold tracking-tight leading-tight`
- **Section Heading:** `text-2xl md:text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50`
- **Subheading:** `text-lg font-medium text-zinc-600 dark:text-zinc-300`
- **Body Text:** `text-base leading-relaxed text-zinc-500 dark:text-zinc-400`
- **Muted / Tech Tags:** `text-xs font-mono tracking-widest text-zinc-400 dark:text-zinc-500`

---

## 4. UI Components Layout Guide

### 4.1. The Sticky Glassmorphic Header
- **Layout:** Flex row with a max-width container (`max-w-5xl mx-auto w-full px-6 py-4`).
- **Styling:** Sticky placement (`sticky top-0 z-50`), blurred canvas (`backdrop-blur-md bg-zinc-50/75 dark:bg-zinc-950/75`), bordered bottom partition (`border-b border-zinc-200/50 dark:border-zinc-800/50`).
- **Interaction:** Nav links transition color (`transition-colors duration-200 hover:text-emerald-500`), theme switcher fades in-and-out with rotating icons.

### 4.2. The Hero Section
- **Layout:** Vertical column centering content with generous padding (`py-20 md:py-32 flex flex-col items-start justify-center`).
- **Aesthetic:** Massive typography header, dynamic line layout, subtle glowing ambient circle in the background (using CSS filters), and dual buttons:
  - **Primary CTA:** Filled borderless button with high-contrast text (`bg-zinc-900 text-zinc-50 dark:bg-zinc-50 dark:text-zinc-900 hover:opacity-90 transition-opacity`).
  - **Secondary CTA:** Clean border button (`border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors`).

### 4.3. The Professional Timeline (About & Professional Background)
- **Layout:** Left border track acting as the timeline indicator.
- **Design:** Nodes along the track indicating active time blocks. Each card features:
  - Small high-contrast dates (`text-xs font-mono mb-1`).
  - Large role title and organization (`text-lg font-semibold text-zinc-900 dark:text-zinc-100`).
  - Paragraphs outlining duties and achievements.

### 4.4. The Skills Grid
- **Layout:** Grid of blocks categorized by skill domains (`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6`).
- **Design:** Instead of plain progress bars, skills are shown as clean tags or outline cards:
  - Outline structure with light hover shadows (`hover:border-zinc-300 dark:hover:border-zinc-700 hover:shadow-sm transition-all`).
  - Tech icons rendered in matching muted shades, lighting up in brand accent (`text-emerald-500`) upon hover.

### 4.5. Dynamic Project Cards (`/projects` route)
- **Design:** Clean cards built to emphasize high-definition visual covers:
  - Image container with structural proportions (`aspect-video w-full overflow-hidden bg-zinc-100 dark:bg-zinc-900 border-b border-zinc-200/50 dark:border-zinc-800/50`).
  - Smooth scaling zoom on cover images during card hover (`group-hover:scale-105 transition-transform duration-500`).
  - Footer tags listing technology stack, using standard monospace typography.

### 4.6. Reading Page (`/blog/[slug]`)
- **Layout:** Single-column layout optimized strictly for readers (`max-w-2xl mx-auto py-12 px-6`).
- **Design:** High typography focus, markdown-rendered headings, list styles, blockquotes, and code snippets:
  - Backquotes featuring thick colored accents (`border-l-4 border-emerald-500/60 bg-zinc-100/50 dark:bg-zinc-900/30 pl-4 py-1 italic`).
  - Modern syntax-highlighter blocks with dark editors, matching title bar headers (`rounded-lg overflow-hidden border border-zinc-200 dark:border-zinc-800`).

### 4.7. Minimal Contact Form
- **Form Fields:** Transparent input cells with only custom bottom borders or soft border outlines:
  - `border-zinc-200 focus:border-zinc-900 dark:border-zinc-800 dark:focus:border-zinc-100 bg-transparent text-sm p-3 outline-none transition-all duration-300 rounded-md border`.
- **Button:** Full width, high contrast, containing clean loading animations when working.

---

## 5. Micro-Animations & Framer Motion Guidelines
To bring the minimalist look to life, dynamic transitions should be incorporated using Framer Motion or pure CSS animations.

### Recommended Page Fade Presets:
```typescript
export const pageTransitionPreset = {
  initial: { opacity: 0, y: 15 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
  exit: { opacity: 0, y: -15, transition: { duration: 0.3, ease: "easeIn" } }
};
```

### Staggered Entrance for Cards:
To make lists of skills, blogs, or projects load elegantly, a staggered parent-child transition structure is used:
- **Parent Container:** `transition: { staggerChildren: 0.08 }`
- **Child Card:** Transitions upward from `y: 20` to `y: 0` with a linear opacity change.
