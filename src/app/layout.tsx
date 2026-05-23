import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"
import { Providers } from "@/components/Providers"
import { Header } from "@/components/Header"
import { Footer } from "@/components/Footer"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "Gerald S. Berongoy | Full-Stack Software Engineer & Architect",
  description: "Personal portfolio showcasing professional career, skills, projects, leadership, and technical writings.",
  keywords: ["software engineer", "developer", "portfolio", "next.js", "tailwind css", "supabase", "full stack"],
  authors: [{ name: "Gerald S. Berongoy" }],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} scroll-smooth antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-zinc-100 text-zinc-950 dark:bg-zinc-950 dark:text-zinc-50 flex flex-col transition-colors duration-300">
        <Providers>
          <Header />
          <main className="flex-1 w-full relative z-10 flex flex-col">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  )
}
