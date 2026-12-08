'use client'

import Link from "next/link"

export default function WhatsAppButton() {
  return (
    <div className="fixed bottom-5 right-5 z-50 flex items-center group">
      <span
        role="tooltip"
        className="pointer-events-none mr-3 hidden rounded-xl border border-border/80 bg-card/95 px-3.5 py-2 text-xs font-medium text-foreground shadow-lg backdrop-blur-md opacity-0 translate-x-2 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0 group-focus-within:opacity-100 group-focus-within:translate-x-0 sm:inline-block whitespace-nowrap"
      >
        Chat with me on WhatsApp
      </span>
      <Link
        href="https://wa.me/966541515214"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with me on WhatsApp (+966 54 151 5214)"
        title="Chat with me on WhatsApp"
        className="flex h-13 w-13 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg ring-4 ring-background/90 transition-transform duration-200 hover:scale-105 hover:bg-[#20BD5A] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
      >
        {/* Official WhatsApp Icon */}
        <svg
          viewBox="0 0 32 32"
          fill="currentColor"
          className="h-7 w-7"
          aria-hidden="true"
        >
          <path d="M16.002 2.667C8.64 2.667 2.667 8.64 2.667 16.002c0 2.35.614 4.644 1.78 6.666L2.667 29.333l6.842-1.795a13.28 13.28 0 0 0 6.493 1.662h.005c7.36 0 13.326-5.972 13.326-13.334 0-3.562-1.387-6.91-3.905-9.428a13.25 13.25 0 0 0-9.426-3.771Zm0 24.307h-.004a11.08 11.08 0 0 1-5.647-1.547l-.405-.24-4.06 1.065 1.084-3.958-.264-.42a11.046 11.046 0 0 1-1.693-5.872c0-6.112 4.974-11.086 11.09-11.086 2.962 0 5.746 1.154 7.838 3.249a11.01 11.01 0 0 1 3.246 7.84c0 6.114-4.973 11.088-11.085 11.088Zm6.08-8.303c-.333-.167-1.97-.972-2.275-1.083-.306-.111-.528-.167-.75.167-.222.333-.861 1.083-1.056 1.306-.194.222-.389.25-.722.083-.333-.167-1.407-.519-2.68-1.653-.99-.884-1.659-1.976-1.853-2.31-.195-.333-.021-.513.146-.679.15-.149.333-.389.5-.583.167-.194.222-.333.333-.556.111-.222.056-.417-.028-.583-.083-.167-.75-1.806-1.028-2.473-.27-.65-.546-.562-.75-.572-.194-.01-.417-.012-.639-.012-.222 0-.583.083-.889.417-.306.333-1.167 1.139-1.167 2.778s1.194 3.223 1.361 3.445c.167.222 2.35 3.588 5.694 5.032.796.344 1.417.549 1.901.703.798.254 1.525.218 2.1.132.641-.096 1.97-.805 2.248-1.583.278-.778.278-1.445.194-1.583-.083-.139-.306-.222-.639-.389Z" />
        </svg>
      </Link>
    </div>
  )
}
