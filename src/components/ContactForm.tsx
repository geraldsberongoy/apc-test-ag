'use client'

import { useActionState, useEffect, useState, useRef } from 'react'
import { submitContactForm } from '@/app/actions/contact'
import { Send, Sparkles } from 'lucide-react'

export default function ContactForm() {
  const [state, formAction, isPending] = useActionState(submitContactForm, null)
  const [characterCount, setCharacterCount] = useState(0)
  const [showSuccess, setShowSuccess] = useState(false)
  const formRef = useRef<HTMLFormElement>(null)

  useEffect(() => {
    if (state?.success) {
      setShowSuccess(true)
      setCharacterCount(0)
      formRef.current?.reset()
      const timer = setTimeout(() => setShowSuccess(false), 6000)
      return () => clearTimeout(timer)
    }
  }, [state])

  return (
    <form ref={formRef} action={formAction} className="flex flex-col gap-5 w-full">
      {state?.error?.global && (
        <div className="p-4 text-xs font-mono border border-red-200/60 dark:border-red-900/50 bg-red-50/50 dark:bg-red-950/20 text-red-600 dark:text-red-400 rounded-lg">
          {state.error.global}
        </div>
      )}

      {showSuccess && (
        <div className="p-4 text-xs font-mono border border-emerald-200/60 dark:border-emerald-900/50 bg-emerald-50/50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 rounded-lg flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-emerald-500 shrink-0 animate-pulse" />
          <span>Thank you! Your message has been received. I'll get back to you shortly.</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="name" className="text-xs font-mono font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
            Your Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            required
            autoComplete="name"
            placeholder="Enter your name"
            className="border border-zinc-200 focus:border-zinc-900 dark:border-zinc-800 dark:focus:border-zinc-100 bg-transparent text-sm p-3 outline-none transition-all duration-300 rounded-md"
          />
          {state?.error?.name && (
            <span className="text-[10px] font-mono text-red-500">{state.error.name[0]}</span>
          )}
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="email" className="text-xs font-mono font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
            Your Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            autoComplete="email"
            placeholder="name@example.com"
            className="border border-zinc-200 focus:border-zinc-900 dark:border-zinc-800 dark:focus:border-zinc-100 bg-transparent text-sm p-3 outline-none transition-all duration-300 rounded-md"
          />
          {state?.error?.email && (
            <span className="text-[10px] font-mono text-red-500">{state.error.email[0]}</span>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="subject" className="text-xs font-mono font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
          Subject
        </label>
        <input
          type="text"
          id="subject"
          name="subject"
          placeholder="Collaboration request, hiring..."
          className="border border-zinc-200 focus:border-zinc-900 dark:border-zinc-800 dark:focus:border-zinc-100 bg-transparent text-sm p-3 outline-none transition-all duration-300 rounded-md"
        />
        {state?.error?.subject && (
          <span className="text-[10px] font-mono text-red-500">{state.error.subject[0]}</span>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between">
          <label htmlFor="message" className="text-xs font-mono font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
            Message
          </label>
          <span className="text-[10px] font-mono text-zinc-400 dark:text-zinc-500">
            ({characterCount}/1000)
          </span>
        </div>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          maxLength={1000}
          onChange={(e) => setCharacterCount(e.target.value.length)}
          placeholder="Hi, I would like to get in touch regarding..."
          className="border border-zinc-200 focus:border-zinc-900 dark:border-zinc-800 dark:focus:border-zinc-100 bg-transparent text-sm p-3 outline-none transition-all duration-300 rounded-md resize-none"
        />
        {state?.error?.message && (
          <span className="text-[10px] font-mono text-red-500">{state.error.message[0]}</span>
        )}
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="w-full h-12 flex items-center justify-center gap-2 rounded-lg bg-zinc-900 text-zinc-50 dark:bg-zinc-50 dark:text-zinc-900 hover:opacity-90 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none transition-all font-semibold cursor-pointer shadow-sm"
      >
        {isPending ? (
          <div className="h-4 w-4 border-2 border-zinc-500 border-t-zinc-200 dark:border-zinc-400 dark:border-t-zinc-900 rounded-full animate-spin" />
        ) : (
          <>
            Send Message
            <Send className="w-4 h-4" />
          </>
        )}
      </button>
    </form>
  )
}
