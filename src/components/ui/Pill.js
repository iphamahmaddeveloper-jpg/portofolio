import React from 'react';

export default function Pill({ children }) {
  return (
    <span className="inline-flex rounded-full border border-violet-400/30 bg-violet-500/10 px-4 py-2 text-sm font-semibold text-violet-100">
      {children}
    </span>
  );
}
