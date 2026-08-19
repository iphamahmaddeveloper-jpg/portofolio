import React, { useState } from 'react';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { label: "About Me", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Certifications", href: "#certifications" },
    { label: "Gallery", href: "#gallery" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header className="fixed left-0 top-0 z-50 w-full bg-[#03020a]/70 backdrop-blur-xl border-b border-white/[0.06]">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="group flex items-center gap-4">
          <div className="relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl bg-[#101014] shadow-[0_0_25px_rgba(139,92,246,0.35)] transition duration-300 group-hover:scale-105 group-hover:shadow-[0_0_35px_rgba(139,92,246,0.5)]">
            <div className="absolute inset-0 bg-gradient-to-br from-violet-600 to-indigo-600 opacity-80" />
            <div className="absolute inset-1 rounded-xl bg-[#03020a] z-10" />
            <span className="relative z-20 bg-gradient-to-r from-violet-300 to-white bg-clip-text text-lg font-black text-transparent">IF</span>
          </div>

          <div className="leading-tight">
            <p className="text-base font-black tracking-tight text-white/90">
              Ipham Ahmad
            </p>
            <p className="text-xs font-medium text-violet-300/80">
              S.Kom · Information Systems
            </p>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 text-sm font-bold text-white/70 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              className="transition hover:text-violet-400"
              href={link.href}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA Buttons */}
        <div className="hidden items-center gap-3 md:flex">
          <a
            href="/CV_IPHAM AHMAD FAHREZY FARID.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-black text-white/75 transition hover:border-violet-400/40 hover:text-violet-300"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            View CV
          </a>
          <a
            href="#contact"
            className="rounded-full border border-violet-400/50 bg-violet-500/20 px-5 py-2.5 text-sm font-black shadow-[0_0_20px_rgba(139,92,246,0.35)] transition hover:bg-violet-500/40"
          >
            Hire Me
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          className="flex md:hidden h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/70 transition hover:border-violet-400/40 hover:text-violet-300"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className="text-xl">{menuOpen ? "✕" : "☰"}</span>
        </button>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="border-t border-white/10 bg-[#03020a]/95 px-6 py-4 backdrop-blur-xl md:hidden">
          <nav className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-sm font-bold text-white/70 transition hover:text-violet-400"
              >
                {link.label}
              </a>
            ))}
            <a
              href="/CV_IPHAM AHMAD FAHREZY FARID.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="mt-2 inline-flex justify-center rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-black text-white/75 transition hover:border-violet-400/40 hover:text-violet-300"
            >
              View CV
            </a>
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="mt-1 inline-flex justify-center rounded-full border border-violet-400/50 bg-violet-500/20 px-5 py-2.5 text-sm font-black shadow-[0_0_20px_rgba(139,92,246,0.35)] transition hover:bg-violet-500/40"
            >
              Hire Me
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
