export function Footer() {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    { name: "GitHub", href: "https://github.com", label: "GitHub" },
    { name: "LinkedIn", href: "https://linkedin.com", label: "LinkedIn" },
    { name: "Email", href: "mailto:geraldsberongoy@example.com", label: "Email" },
  ]

  return (
    <footer className="w-full border-t border-zinc-200/50 dark:border-zinc-800/50 bg-zinc-100/30 dark:bg-zinc-950/30 py-8 px-6">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Left Side: Copyright */}
        <p className="text-xs font-mono text-zinc-500 dark:text-zinc-550">
          &copy; {currentYear} Gerald S. Berongoy. Built with Next.js, Tailwind v4, and Supabase.
        </p>

        {/* Right Side: Social links */}
        <div className="flex items-center gap-6">
          {socialLinks.map((social) => (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-mono text-zinc-500 hover:text-emerald-500 dark:text-zinc-550 dark:hover:text-emerald-400 transition-colors duration-200"
              aria-label={social.name}
            >
              {social.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
