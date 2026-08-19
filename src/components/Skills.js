import React, { useState, useEffect } from 'react';
import Glow from './ui/Glow';

export default function Skills() {
  const skills = [
    {
      name: "Power BI",
      label: "Dashboarding",
      level: "88%",
      levelNum: 88,
      icon: "BI",
      desc: "Membuat dashboard interaktif, report visual, dan insight bisnis yang mudah dipahami oleh stakeholder non-teknis.",
      badge: "Expert",
    },
    {
      name: "SQL",
      label: "Database Query",
      level: "85%",
      levelNum: 85,
      icon: "SQL",
      desc: "Mengambil, mengolah, dan menganalisis data dari MySQL, PostgreSQL dan database lainnya. ETL pipeline dan data modeling.",
      badge: "Advanced",
    },
    {
      name: "Python",
      label: "Data Processing & ML",
      level: "78%",
      levelNum: 78,
      icon: "PY",
      desc: "Membersihkan data, EDA, visualisasi, dan machine learning menggunakan Pandas, Dask, Scikit-learn, dan Matplotlib.",
      badge: "Advanced",
    },
    {
      name: "Tableau",
      label: "Data Storytelling",
      level: "80%",
      levelNum: 80,
      icon: "TB",
      desc: "Membangun visualisasi data interaktif untuk menyampaikan pola, tren, dan cerita dari data secara menarik.",
      badge: "Advanced",
    },
    {
      name: "Machine Learning",
      label: "ML & AI",
      level: "72%",
      levelNum: 72,
      icon: "ML",
      desc: "Menerapkan algoritma ML untuk klasifikasi, regresi, dan clustering. Memiliki pemahaman konsep supervised dan unsupervised learning.",
      badge: "Certified",
    },
    {
      name: "Figma",
      label: "UI/UX Design",
      level: "82%",
      levelNum: 82,
      icon: "FG",
      desc: "Membuat prototipe interaktif, wireframe, mockup, dan desain akhir antarmuka pengguna yang user-friendly.",
      badge: "Advanced",
    },
    {
      name: "Data Science",
      label: "Analytics Pipeline",
      level: "76%",
      levelNum: 76,
      icon: "DS",
      desc: "End-to-end data science pipeline: data collection, wrangling, EDA, modeling, dan storytelling untuk berbagai kebutuhan bisnis.",
      badge: "Certified",
    },
  ];

  const badgeColor = {
    Expert: "text-yellow-300 border-yellow-400/30 bg-yellow-400/10",
    Advanced: "text-violet-200 border-violet-400/30 bg-violet-500/10",
    Certified: "text-emerald-300 border-emerald-400/30 bg-emerald-400/10",
  };

  const [activeSkill, setActiveSkill] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSkill((current) => (current + 1) % skills.length);
    }, 2600);
    return () => clearInterval(timer);
  }, [skills.length]);

  const currentSkill = skills[activeSkill];

  return (
    <section
      id="skills"
      className="relative overflow-hidden px-6 py-24 md:py-28"
    >
      <Glow className="-left-24 top-24 h-96 w-96 opacity-25" />
      <Glow className="right-0 bottom-10 h-96 w-96 opacity-25" />

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[0.95fr_1.05fr]">
        <div>
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.3em] text-violet-400">
            Skills
          </p>

          <h2 className="text-5xl font-black leading-tight tracking-tight md:text-6xl">
            My Skills <br />
            &amp; Tools
          </h2>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/60">
            Beragam teknologi dan tools yang saya kuasai — dari analisis data, desain
            antarmuka, pengembangan web, hingga machine learning.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {skills.map((skill, index) => (
              <button
                key={skill.name}
                type="button"
                onClick={() => setActiveSkill(index)}
                className={`rounded-full border px-4 py-2 text-sm font-bold transition ${
                  activeSkill === index
                    ? "border-violet-400 bg-violet-500/25 text-white shadow-[0_0_25px_rgba(139,92,246,0.35)]"
                    : "border-white/10 bg-white/5 text-white/55 hover:border-violet-400/50 hover:text-white"
                }`}
              >
                {skill.name}
              </button>
            ))}
          </div>

          <div className="mt-10 max-w-xl rounded-[2rem] border border-violet-400/25 bg-[#101014]/90 p-7 shadow-[0_0_70px_rgba(139,92,246,0.16)] backdrop-blur-xl">
            <div className="flex items-start justify-between gap-5">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-violet-400/40 bg-violet-500/15 text-lg font-black text-violet-100 shadow-[0_0_30px_rgba(139,92,246,0.3)]">
                {currentSkill.icon}
              </div>

              <div className="flex flex-col items-end gap-2">
                <span className="rounded-full border border-violet-400/30 bg-violet-500/10 px-4 py-1.5 text-sm font-black text-violet-100">
                  {currentSkill.level}
                </span>
                <span className={`rounded-full border px-3 py-1 text-xs font-black ${badgeColor[currentSkill.badge]}`}>
                  {currentSkill.badge}
                </span>
              </div>
            </div>

            <p className="mt-7 text-sm font-black uppercase tracking-[0.25em] text-violet-300">
              {currentSkill.label}
            </p>

            <h3 className="mt-3 text-4xl font-black tracking-tight">
              {currentSkill.name}
            </h3>

            <p className="mt-4 min-h-[72px] text-base leading-relaxed text-white/55">
              {currentSkill.desc}
            </p>

            <div className="mt-6">
              <div className="mb-2 flex items-center justify-between text-xs font-bold text-white/40">
                <span>Proficiency</span>
                <span>{currentSkill.level}</span>
              </div>

              <div className="h-2 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-violet-500 to-indigo-400 shadow-[0_0_20px_rgba(139,92,246,0.9)] transition-all duration-700"
                  style={{ width: currentSkill.level }}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="relative mx-auto h-[430px] w-full max-w-[520px]">
          <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full border border-violet-400/15" />
          <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full border border-violet-400/10" />

          <div className="absolute left-1/2 top-1/2 flex h-36 w-36 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-violet-400/35 bg-violet-500/10 shadow-[0_0_80px_rgba(139,92,246,0.35)] backdrop-blur-xl">
            <div className="text-center">
              <p className="text-xs font-black uppercase tracking-[0.25em] text-violet-300">
                Data
              </p>
              <p className="mt-1 text-3xl font-black">Stack</p>
            </div>
          </div>

          <div className="skills-orbit skills-orbit-slow absolute inset-0">
            {skills.map((skill, index) => {
              const degree = index * (360 / skills.length);
              return (
                <button
                  key={skill.name}
                  type="button"
                  onClick={() => setActiveSkill(index)}
                  className={`skill-orbit-item absolute left-1/2 top-1/2 flex h-20 w-20 items-center justify-center rounded-3xl border text-sm font-black transition hover:scale-110 ${
                    activeSkill === index
                      ? "border-violet-300 bg-violet-500/30 text-white shadow-[0_0_35px_rgba(139,92,246,0.65)]"
                      : "border-white/10 bg-white/[0.06] text-white/65 shadow-[0_0_20px_rgba(139,92,246,0.12)] hover:border-violet-400/50 hover:text-white"
                  }`}
                  style={{
                    transform: `rotate(${degree}deg) translateX(190px) rotate(-${degree}deg)`,
                  }}
                >
                  {skill.icon}
                </button>
              );
            })}
          </div>

          <div className="skills-orbit skills-orbit-reverse absolute inset-12 opacity-50">
            {skills.slice(0, 4).map((skill, index) => {
              const degree = index * 90 + 45;
              return (
                <div
                  key={`${skill.name}-dot`}
                  className="skill-orbit-item absolute left-1/2 top-1/2 h-3 w-3 rounded-full bg-violet-300 shadow-[0_0_20px_rgba(139,92,246,0.8)]"
                  style={{
                    transform: `rotate(${degree}deg) translateX(145px) rotate(-${degree}deg)`,
                  }}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
