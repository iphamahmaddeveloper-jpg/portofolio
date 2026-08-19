import React, { useEffect, useRef, useState } from 'react';
import Glow from './ui/Glow';
import Pill from './ui/Pill';

const profileImage = "/PROFIL UTAMA.png";
const cvFile = "/CV_IPHAM AHMAD FAHREZY FARID.pdf";

function StatItem({ value, suffix = "", label, color = "text-violet-400" }) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting && !started) setStarted(true); },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    let start = 0;
    const duration = 1600;
    const step = value / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= value) { setCount(value); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [started, value]);

  return (
    <div ref={ref} className="text-center">
      <p className={`text-4xl font-black ${color}`}>{count}{suffix}</p>
      <p className="mt-1 text-xs font-bold uppercase tracking-[0.2em] text-white/40">{label}</p>
    </div>
  );
}

export default function About() {
  return (
    <section
      id="about"
      className="relative mx-auto grid min-h-screen max-w-6xl items-center gap-14 px-6 py-24 md:grid-cols-[1fr_1.1fr]"
    >
      <Glow className="left-10 top-1/3 h-96 w-96 opacity-35" />

      {/* Profile Photo - Enlarged */}
      <div className="relative flex justify-center">
        <div className="absolute inset-10 -z-10 rounded-full bg-violet-600 blur-[100px]" />
        <div className="relative w-full max-w-[420px]">
          <img
            src={profileImage}
            alt="Ipham Ahmad Fahrezy Farid"
            className="w-full h-[550px] rounded-t-[2.5rem] rounded-b-[140px] object-cover object-top border border-white/10 shadow-[0_0_50px_rgba(139,92,246,0.25)] animate-pulse-slow"
          />
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[300px] rounded-2xl border border-violet-400/30 bg-[#101014]/95 p-4 backdrop-blur-xl shadow-[0_0_40px_rgba(139,92,246,0.35)]">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/25 text-xs font-black text-violet-100 border border-violet-400/30">
                S.Kom
              </div>
              <div>
                <p className="text-sm font-black text-white">Sarjana Komputer</p>
                <p className="text-xs text-white/45">Sistem Informasi · Univ. Tadulako</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content - Shortened & Focused */}
      <div>
        <p className="mb-3 text-sm font-bold uppercase tracking-[0.3em] text-violet-400">
          About Me
        </p>

        <h2 className="text-5xl font-black leading-tight tracking-tight md:text-6xl">
          <span className="text-violet-400">Tech</span> <br />
          Is My World
        </h2>

        <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/60 font-light">
          Sebagai lulusan Sistem Informasi, saya menggabungkan analisis data, desain antarmuka (UI/UX), dan pengembangan web untuk menghadirkan solusi teknologi yang fungsional dan berdampak nyata.
          <br /><br />
          Berbekal pengalaman magang, kepanitiaan, dan sertifikasi profesional, saya siap berkolaborasi dalam tim dinamis untuk memecahkan berbagai tantangan digital.
        </p>

        {/* Stats Row */}
        <div className="mt-8 grid grid-cols-3 gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
          <StatItem value={5} suffix="+" label="Projects" color="text-violet-400" />
          <StatItem value={11} suffix="+" label="Certifications" color="text-indigo-400" />
          <StatItem value={2} suffix="+" label="Organizations" color="text-purple-400" />
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <Pill>Data Analysis</Pill>
          <Pill>UI/UX Design</Pill>
          <Pill>Web Development</Pill>
          <Pill>Digital Marketing</Pill>
          <Pill>Problem Solving</Pill>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#contact"
            className="inline-flex rounded-full border border-violet-400/60 bg-violet-500/20 px-8 py-4 text-sm font-black shadow-[0_0_30px_rgba(139,92,246,0.55)] transition hover:bg-violet-500/40"
          >
            Hire Me
          </a>
          <a
            href={cvFile}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-8 py-4 text-sm font-black transition hover:border-violet-400/40 hover:text-violet-300"
          >
            <span>View CV</span>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
