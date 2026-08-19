import React from 'react';

export default function Glow({ className = "" }) {
  return (
    <div
      className={`pointer-events-none absolute rounded-full bg-violet-600 blur-[100px] ${className}`}
    />
  );
}
