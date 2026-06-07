"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const socials = [
  {
    name: "Spotify",
    href: "https://open.spotify.com/show/get-the-check",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
      </svg>
    ),
  },
  {
    name: "TikTok",
    href: "https://www.tiktok.com/@getthecheckpod",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/getthecheckpod",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@getthecheckpod",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
  {
    name: "Apple Podcasts",
    href: "https://podcasts.apple.com/us/podcast/get-the-check",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path d="M5.34 0A5.328 5.328 0 000 5.34v13.32A5.328 5.328 0 005.34 24h13.32A5.328 5.328 0 0024 18.66V5.34A5.328 5.328 0 0018.66 0H5.34zm6.525 2.568c2.336 0 4.448.902 6.056 2.587 1.224 1.272 1.912 2.619 2.264 4.392.12.59.12 2.2 0 2.88-.376 2.148-1.488 3.972-3.2 5.268-.744.564-2.016 1.2-2.064 1.032-.024-.06.096-.456.264-.876.36-.912.384-1.044.384-1.968 0-.936-.156-1.476-.636-2.22-.192-.3-.756-.876-1.056-1.08-.072-.048-.024-.18.24-.66.396-.72.528-1.2.528-1.92 0-1.296-.744-2.388-1.98-2.904-.42-.168-.588-.192-1.308-.192-.72 0-.888.024-1.308.192-1.236.516-1.98 1.608-1.98 2.904 0 .72.132 1.2.528 1.92.264.48.312.612.24.66-.3.204-.864.78-1.056 1.08-.48.744-.636 1.284-.636 2.22 0 .924.024 1.056.384 1.968.168.42.288.816.264.876-.048.168-1.32-.468-2.064-1.032-1.716-1.296-2.828-3.12-3.204-5.268-.12-.684-.12-2.292 0-2.88.352-1.776 1.04-3.12 2.268-4.392A8.862 8.862 0 0111.865 2.568zm-.072 3.072a4.384 4.384 0 00-3.396 2.1 4.467 4.467 0 00-.588 3.732c.3.948.852 1.74 1.668 2.4l.42.336-.336.456a4.065 4.065 0 00-.636 1.512c-.084.432-.084 1.272 0 1.716.156.816.468 1.464 1.14 2.376l.252.336-.444.852c-.552 1.056-.744 1.476-.864 1.86a3.187 3.187 0 00-.156.924c0 .54.072.744.504 1.452.384.624.624.852 1.284 1.2.84.444 1.464.552 2.064.36.42-.132.852-.42 1.38-.912l.444-.42.264.264c.48.48.792.624 1.368.624.576 0 .888-.144 1.368-.624l.264-.264.444.42c.528.492.96.78 1.38.912.6.192 1.224.084 2.064-.36.66-.348.9-.576 1.284-1.2.432-.708.504-.912.504-1.452 0-.324-.048-.564-.156-.924-.12-.384-.312-.804-.864-1.86l-.444-.852.252-.336c.672-.912.984-1.56 1.14-2.376.084-.444.084-1.284 0-1.716a4.065 4.065 0 00-.636-1.512l-.336-.456.42-.336a4.372 4.372 0 001.668-2.4 4.467 4.467 0 00-.588-3.732 4.384 4.384 0 00-3.396-2.1 4.476 4.476 0 00-3.468 1.452 4.436 4.436 0 00-1.26 3.12c0 .696.12 1.2.444 1.86.132.264.24.504.24.528 0 .024-.192.18-.42.348-.84.624-1.344 1.416-1.536 2.436-.072.372-.072 1.116 0 1.488.192 1.02.696 1.812 1.536 2.436.228.168.42.324.42.348 0 .024-.108.264-.24.528-.324.66-.444 1.164-.444 1.86 0 1.2.468 2.28 1.26 3.12a4.476 4.476 0 003.468 1.452z" />
      </svg>
    ),
  },
  {
    name: "Substack",
    href: "https://getthecheckpod.substack.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path d="M22.539 8.242H1.46V5.406h21.08v2.836zM1.46 10.812V24L12 18.11 22.54 24V10.812H1.46zM22.54 0H1.46v2.836h21.08V0z" />
      </svg>
    ),
  },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-sm border-b border-border">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-4 flex items-center justify-between">
        <Link href="/" className="font-heading text-xl font-bold uppercase tracking-wider text-brand-red">
          Get the Check
        </Link>

        <div className="hidden md:flex items-center gap-4">
          {socials.map((s) => (
            <a
              key={s.name}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground/60 hover:text-brand-red transition-colors"
              aria-label={s.name}
            >
              {s.icon}
            </a>
          ))}
          <Link
            href="/join"
            className="ml-4 bg-brand-red text-white px-4 py-2 rounded-lg font-medium text-sm hover:bg-brand-deep-red transition-colors"
          >
            Join the Community
          </Link>
        </div>

        <button
          className="md:hidden text-foreground"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden border-t border-border"
          >
            <div className="px-4 py-4 flex flex-col gap-4">
              <div className="flex items-center gap-4 justify-center">
                {socials.map((s) => (
                  <a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground/60 hover:text-brand-red transition-colors"
                    aria-label={s.name}
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
              <Link
                href="/join"
                className="bg-brand-red text-white px-4 py-2 rounded-lg font-medium text-sm text-center hover:bg-brand-deep-red transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                Join the Community
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
