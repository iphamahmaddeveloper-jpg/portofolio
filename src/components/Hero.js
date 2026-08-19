import React, { useEffect, useState } from 'react';
import Glow from './ui/Glow';
import Pill from './ui/Pill';
import Button from './ui/Button';

const profileImage = "/PROFIL UTAMA.png";
const cvFile = "/CV_IPHAM AHMAD FAHREZY FARID.pdf";

function AnimatedCounter({ target, suffix = "" }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1800;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [target]);

  return <span>{count}{suffix}</span>;
}

const titles = [
  "Information Systems",
  "Data Enthusiast",
  "Problem Solver",
  "Fast Learner",
];

export default function Hero() {
  const [titleIndex, setTitleIndex] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setTitleIndex((i) => (i + 1) % titles.length);
        setFade(true);
      }, 350);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const stats = [
    { value: 5, suffix: "+", label: "Projects" },
    { value: 11, suffix: "+", label: "Certifications" },
    { value: 2, suffix: "+", label: "Organizations" },
    { value: 2024, suffix: "", label: "Graduated" },
  ];

  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center px-6 pt-28 pb-16"
    >
      <Glow className="-left-24 top-20 h-80 w-80 opacity-40" />
      <Glow className="bottom-20 left-1/2 h-[520px] w-[520px] -translate-x-1/2 opacity-50" />
      <Glow className="right-0 top-1/3 h-96 w-96 opacity-40" />

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <div className="grid items-center gap-12 md:grid-cols-[0.9fr_1.15fr_0.95fr]">

          {/* Left */}
          <div className="order-2 md:order-1">
            {/* Open to Work Badge */}
            <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-4 py-2">
              <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_14px_rgba(52,211,153,0.9)]" />
              <span className="text-xs font-black text-emerald-200 tracking-wide">Open to Work</span>
            </div>

            <p className="text-2xl font-bold tracking-widest text-violet-400 uppercase">
              Hello, I'm
            </p>

            <h1 className="mt-2 text-5xl font-black leading-[0.95] tracking-tight md:text-6xl">
              Ipham <br />
              Ahmad
            </h1>

            <p className="mt-6 max-w-sm text-lg leading-relaxed text-white/65 font-light">
              Lulusan Sistem Informasi yang passionate terhadap teknologi, data, dan
              menciptakan solusi digital yang bermakna.
            </p>

            {/* Social Links */}
            <div className="mt-8 hidden flex-col gap-4 md:flex">
              <a
                href="https://www.linkedin.com/in/iphamahmadff"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 text-white/55 transition hover:text-violet-400"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-xs font-black transition group-hover:border-violet-400/50 group-hover:bg-violet-500/15">in</span>
                <span className="text-sm font-bold">LinkedIn</span>
              </a>
              <a
                href="mailto:iphamaf8@gmail.com"
                className="group flex items-center gap-3 text-white/55 transition hover:text-violet-400"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-xs font-black transition group-hover:border-violet-400/50 group-hover:bg-violet-500/15">@</span>
                <span className="text-sm font-bold">Email</span>
              </a>
              <a
                href="https://wa.me/6282196985531"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 text-white/55 transition hover:text-violet-400"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-xs font-black transition group-hover:border-violet-400/50 group-hover:bg-violet-500/15">wa</span>
                <span className="text-sm font-bold">WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Center — Profile Image */}
          <div className="order-1 flex justify-center md:order-2">
            <div className="relative">
              <div className="absolute inset-8 -z-10 rounded-full bg-violet-600 blur-[100px]" />
              <div className="absolute -bottom-8 left-1/2 -z-10 h-32 w-72 -translate-x-1/2 rounded-full bg-violet-500/40 blur-[60px]" />
              <div className="relative flex h-[420px] w-[310px] items-end justify-center overflow-hidden rounded-b-[130px] rounded-t-[2rem] border border-violet-400/20 bg-gradient-to-b from-violet-500/20 via-[#120822] to-[#03020a] shadow-[0_0_70px_rgba(139,92,246,0.35)] md:h-[540px] md:w-[390px]">
                <img
                  src={profileImage}
                  alt="Ipham Ahmad Fahrezy Farid"
                  className="h-[420px] w-[310px] scale-125 object-contain object-bottom md:h-[540px] md:w-[390px]"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#03020a] to-transparent" />
              </div>
            </div>
          </div>

          {/* Right */}
          <div className="order-3">
            {/* Animated rotating title */}
            <div className="h-9 overflow-hidden">
              <p
                className="text-2xl font-semibold text-violet-400 transition-opacity duration-350"
                style={{ opacity: fade ? 1 : 0 }}
              >
                {titles[titleIndex]}
              </p>
            </div>

            <h2 className="mt-1 text-5xl font-black leading-[0.9] tracking-tight md:text-6xl">
              Graduate <br />
              <span className="text-violet-400">S.Kom</span>
            </h2>

            <p className="mt-6 max-w-sm text-lg leading-relaxed text-white/60">
              Memiliki keahlian luas dari analisis data, UI/UX, hingga pengembangan web —
              siap berkontribusi di berbagai peran teknologi.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Button href="#projects">View Projects</Button>
              <a
                href={cvFile}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-black text-white/80 transition hover:border-violet-400/60 hover:bg-violet-500/20 hover:text-white"
              >
                <span>View CV</span>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Pill>Data Analysis</Pill>
              <Pill>UI/UX Design</Pill>
              <Pill>Python</Pill>
              <Pill>SQL</Pill>
            </div>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-4">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-5 text-center transition hover:border-violet-400/40 hover:bg-violet-500/10"
            >
              <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-violet-600/15 blur-[40px] transition group-hover:bg-violet-500/35" />
              <p className="relative text-3xl font-black text-white">
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              </p>
              <p className="relative mt-1 text-xs font-bold uppercase tracking-[0.2em] text-white/45">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
