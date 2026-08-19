import React from 'react';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 px-6 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
        <p className="text-sm text-white/45">
          © {new Date().getFullYear()} Ipham Ahmad Fahrezy. All rights reserved.
        </p>

        <p className="text-sm text-white/35">Built with React + Tailwind CSS</p>
      </div>
    </footer>
  );
}
