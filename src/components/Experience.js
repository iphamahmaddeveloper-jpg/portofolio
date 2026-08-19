import React, { useState, useEffect } from 'react';
import Glow from './ui/Glow';

export default function Experience() {
  const experiences = [
    {
      number: "01",
      status: "Internship",
      title: "Data Science Intern",
      company: "VINIX (Bootcamp)",
      year: "2024",
      desc: "Menyelesaikan program magang dan bootcamp Data Science intensif, mencakup data preprocessing, analisis statistik, dan pembangunan model machine learning.",
      points: ["Data Science", "Machine Learning", "Python"],
      color: "emerald",
    },
    {
      number: "02",
      status: "Internship",
      title: "Data Analyst — MSIB Batch 7",
      company: "Studi Independen (Kemendikbud)",
      year: "2024",
      desc: "Program Studi Independen Bersertifikat Kemendikbud Batch 7 sebagai Data Analyst & Business Intelligence. Terlibat aktif dalam program edukasi Jasa Raharja dan Pasar Modal.",
      points: ["Data Analytics", "Business Intelligence", "Reporting"],
      color: "violet",
    },
    {
      number: "03",
      status: "Academic",
      title: "Asisten Praktikum",
      company: "Univ. Tadulako",
      year: "2023 – 2024",
      desc: "Membimbing mahasiswa dalam praktikum Sistem Informasi, menjelaskan materi teknis, dan memberikan umpan balik konstruktif terhadap tugas mahasiswa.",
      points: ["Teaching", "Mentoring", "Technical"],
      color: "indigo",
    },
    {
      number: "04",
      status: "Organization",
      title: "Koordinator Divisi",
      company: "GenBI Univ. Tadulako",
      year: "2025",
      desc: "Memimpin inisiatif pengembangan anggota, menyelenggarakan program pelatihan kepemimpinan, Literasi Keuangan Syariah, Digital Marketing, dan mengelola kegiatan pengabdian masyarakat.",
      points: ["Leadership", "Training", "Community"],
      color: "purple",
    },
    {
      number: "05",
      status: "Organization",
      title: "Anggota & Pemateri",
      company: "HMTI Univ. Tadulako",
      year: "2023 – Now",
      desc: "Aktif kepanitiaan, PJ lomba IT, dan menjadi narasumber talkshow tentang 'Peran GenBI dalam Digitalisasi Sistem Pembayaran' untuk anggota Himpunan Mahasiswa Teknik Informatika.",
      points: ["Event Mgt", "Public Speaking", "Teamwork"],
      color: "pink",
    },
  ];

  const colorMap = {
    emerald: {
      badge: "border-emerald-400/30 bg-emerald-400/10 text-emerald-200",
      active: "border-emerald-300 bg-emerald-500 text-white shadow-[0_0_45px_rgba(52,211,153,0.7)]",
      card: "border-emerald-400/50 bg-[#0d1a14] shadow-[0_0_80px_rgba(52,211,153,0.15)]",
      glow: "bg-emerald-500/40",
      pill: "border-emerald-400/25 bg-emerald-500/10 text-emerald-100",
      bar: "bg-emerald-400",
    },
    violet: {
      badge: "border-violet-400/30 bg-violet-500/10 text-violet-200",
      active: "border-violet-300 bg-violet-500 text-white shadow-[0_0_45px_rgba(139,92,246,0.9)]",
      card: "border-violet-400/50 bg-[#14111f] shadow-[0_0_80px_rgba(139,92,246,0.26)]",
      glow: "bg-violet-500/40",
      pill: "border-violet-400/25 bg-violet-500/10 text-violet-100",
      bar: "bg-violet-400",
    },
    indigo: {
      badge: "border-indigo-400/30 bg-indigo-400/10 text-indigo-200",
      active: "border-indigo-300 bg-indigo-500 text-white shadow-[0_0_45px_rgba(99,102,241,0.7)]",
      card: "border-indigo-400/50 bg-[#10111f] shadow-[0_0_80px_rgba(99,102,241,0.15)]",
      glow: "bg-indigo-500/40",
      pill: "border-indigo-400/25 bg-indigo-500/10 text-indigo-100",
      bar: "bg-indigo-400",
    },
    purple: {
      badge: "border-purple-400/30 bg-purple-400/10 text-purple-200",
      active: "border-purple-300 bg-purple-500 text-white shadow-[0_0_45px_rgba(168,85,247,0.7)]",
      card: "border-purple-400/50 bg-[#130f1f] shadow-[0_0_80px_rgba(168,85,247,0.15)]",
      glow: "bg-purple-500/40",
      pill: "border-purple-400/25 bg-purple-500/10 text-purple-100",
      bar: "bg-purple-400",
    },
    pink: {
      badge: "border-pink-400/30 bg-pink-400/10 text-pink-200",
      active: "border-pink-300 bg-pink-500 text-white shadow-[0_0_45px_rgba(236,72,153,0.7)]",
      card: "border-pink-400/50 bg-[#1a0f15] shadow-[0_0_80px_rgba(236,72,153,0.15)]",
      glow: "bg-pink-500/40",
      pill: "border-pink-400/25 bg-pink-500/10 text-pink-100",
      bar: "bg-pink-400",
    },
  };

  const [activeJourney, setActiveJourney] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveJourney((current) => (current + 1) % experiences.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [experiences.length]);

  const active = experiences[activeJourney];
  const c = colorMap[active.color];

  return (
    <section
      id="experience"
      className="relative overflow-hidden px-6 py-24 md:py-28"
    >
      <Glow className="-left-20 top-32 h-96 w-96 opacity-20" />
      <Glow className="right-0 bottom-20 h-96 w-96 opacity-20" />

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="mb-14 grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.3em] text-violet-400">
              Journey
            </p>

            <h2 className="text-5xl font-black leading-tight tracking-tight md:text-6xl">
              My Growth <br />
              <span className="text-violet-400">Timeline</span>
            </h2>
          </div>

          <p className="max-w-2xl text-lg leading-relaxed text-white/55">
            Perjalanan profesional saya mencakup internship, pengalaman akademik, dan
            kepemimpinan organisasi — semua membentuk saya menjadi Data Analyst yang
            siap berkontribusi nyata.
          </p>
        </div>

        {/* Timeline bar */}
        <div className="relative">
          <div className="absolute left-0 top-[38px] hidden h-px w-full bg-white/10 md:block" />
          <div
            className={`absolute left-0 top-[38px] hidden h-px shadow-[0_0_25px_rgba(139,92,246,0.9)] transition-all duration-700 md:block ${c.bar}`}
            style={{
              width: `${((activeJourney + 1) / experiences.length) * 100}%`,
            }}
          />

          <div className="grid gap-5 md:grid-cols-5">
            {experiences.map((item, index) => {
              const col = colorMap[item.color];
              const isActive = activeJourney === index;
              return (
                <button
                  key={item.number}
                  type="button"
                  onClick={() => setActiveJourney(index)}
                  className="group text-left"
                >
                  <div className="relative mb-7 hidden md:block">
                    <div
                      className={`relative z-10 flex h-20 w-20 items-center justify-center rounded-full border text-lg font-black transition-all duration-500 ${
                        isActive
                          ? col.active
                          : "border-white/10 bg-[#101014] text-white/40 group-hover:border-violet-400/40 group-hover:text-white"
                      }`}
                    >
                      {item.number}
                    </div>
                  </div>

                  <div
                    className={`relative overflow-hidden rounded-[2rem] border p-5 transition-all duration-500 ${
                      isActive
                        ? `translate-y-[-8px] ${col.card}`
                        : "border-white/10 bg-[#101014] opacity-70 shadow-[0_0_35px_rgba(139,92,246,0.06)] hover:opacity-100"
                    }`}
                  >
                    <div
                      className={`absolute -right-14 -top-14 h-40 w-40 rounded-full blur-[60px] transition ${
                        isActive ? col.glow : "bg-violet-600/15"
                      }`}
                    />

                    <div className="relative z-10 flex items-center justify-between gap-4">
                      <span className={`rounded-full border px-3 py-1 text-xs font-black uppercase tracking-[0.18em] ${
                        isActive ? col.badge : "border-white/10 bg-white/[0.04] text-white/40"
                      }`}>
                        {item.status}
                      </span>

                      <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-bold text-white/55">
                        {item.year}
                      </span>
                    </div>

                    <div className="relative z-10 mt-5">
                      <p className={`text-sm font-bold ${isActive ? col.badge.split(" ").pop() : "text-white/40"}`}>
                        {item.company}
                      </p>

                      <h3 className="mt-2 text-xl font-black leading-tight tracking-tight">
                        {item.title}
                      </h3>

                      <p className="mt-3 min-h-[80px] text-xs leading-relaxed text-white/50">
                        {item.desc}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {item.points.map((point) => (
                          <span
                            key={point}
                            className={`rounded-full border px-2.5 py-1 text-xs font-bold ${
                              isActive ? col.pill : "border-white/10 bg-white/[0.03] text-white/40"
                            }`}
                          >
                            {point}
                          </span>
                        ))}
                      </div>
                    </div>

                    {isActive && (
                      <div className="journey-shine pointer-events-none absolute inset-0" />
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-10 flex justify-center gap-2">
            {experiences.map((item, index) => (
              <button
                key={item.number}
                type="button"
                onClick={() => setActiveJourney(index)}
                className={`h-2.5 rounded-full transition-all ${
                  activeJourney === index
                    ? "w-9 bg-violet-400"
                    : "w-2.5 bg-white/20 hover:bg-violet-300/60"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
