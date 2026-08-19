import React from 'react';

export default function Button({ href, variant = "primary", children }) {
  const base =
    "inline-flex items-center justify-center rounded-full px-7 py-3 text-sm font-black transition";

  const styles =
    variant === "primary"
      ? "border border-violet-400/60 bg-violet-500/20 text-white shadow-[0_0_30px_rgba(139,92,246,0.55)] hover:bg-violet-500/40"
      : "border border-white/15 bg-white/5 text-white/80 hover:border-violet-400 hover:text-violet-300";

  return (
    <a href={href} className={`${base} ${styles}`}>
      {children}
    </a>
  );
}
