import React, { useState } from 'react';
import Glow from './ui/Glow';

const certGroups = [
  {
    groupTitle: "Professional & Industry",
    groupIcon: "🏆",
    color: "violet",
    certs: [
      {
        title: "MSIB Data Analyst Batch 7",
        issuer: "Kemendikbud — Studi Independen",
        year: "2024",
        desc: "Data Analyst & Business Intelligence. Program bergengsi Kemendikbud setara pengalaman kerja.",
        image: "/SERTIFIKAT MSIB BATCH 7 STUDI INDEPENDENT DATA ANALYST DAN BUSINESS INTELEGENCE.jpeg",
        badge: "Professional",
      },
      {
        title: "Penyelesaian MSIB Batch 7",
        issuer: "Kemendikbudristek",
        year: "2024",
        desc: "Sertifikat penyelesaian resmi program Magang dan Studi Independen Bersertifikat Batch 7.",
        image: "/SERTIFIKAT PENYELESAIAN PARTISIPAN MSIB BATCH 7 STUDI INDEPENDENT DATA ANALYST DAN BUSINESS INTELLEGENCE.jpeg",
        badge: "Completion",
      },
      {
        title: "BNSP Digital Marketing",
        issuer: "Badan Nasional Sertifikasi Profesi",
        year: "2024",
        desc: "Sertifikasi kompetensi nasional Digital Marketing diakui pemerintah Indonesia.",
        image: "/SERTIFIKAT BNSP DIGITAL MARKETING.jpeg",
        badge: "National Cert",
      },
      {
        title: "Penyelesaian Pelatihan BNSP",
        issuer: "LSP / BNSP",
        year: "2024",
        desc: "Sertifikat bukti penyelesaian pelatihan sertifikasi kompetensi Digital Marketing dari BNSP.",
        image: "/SERTIFIKAT PENYELESAIAN PESERTA BNSP.jpeg",
        badge: "Completion",
      },
      {
        title: "Data Science Bootcamp",
        issuer: "VINIX",
        year: "2024",
        desc: "Bootcamp intensif Data Science mencakup machine learning, Python, dan analisis data.",
        image: "/SERTIFIKAT MAGANG BOOTCAMP DATA SCIENCE DI VINIX.jpeg",
        badge: "Internship",
      },
    ],
  },
  {
    groupTitle: "Online Courses & Self-Learning",
    groupIcon: "📖",
    color: "emerald",
    certs: [
      {
        title: "Belajar Dasar AI",
        issuer: "Online Learning Platform",
        year: "2024",
        desc: "Konsep fundamental Artificial Intelligence: supervised, unsupervised, dan penerapannya.",
        image: "/Dicoding - Belajar Dasar AI.png",
        badge: "AI",
      },
      {
        title: "Belajar Dasar Data Science",
        issuer: "Online Learning Platform",
        year: "2024",
        desc: "Fondasi Data Science: statistik deskriptif, EDA, dan pipeline analisis data.",
        image: "/Dicoding - Belajar Dasar Data Science.png",
        badge: "Data Science",
      },
      {
        title: "Machine Learning untuk Pemula",
        issuer: "Online Learning Platform",
        year: "2024",
        desc: "Algoritma Machine Learning: klasifikasi, regresi, clustering, dan evaluasi model.",
        image: "/Dicoding - Belajar Machine Learning untuk Pemula.png",
        badge: "Machine Learning",
      },
      {
        title: "Memulai Pemrograman dengan Python",
        issuer: "Online Learning Platform",
        year: "2024",
        desc: "Dasar pemrograman Python: sintaks, struktur data, fungsi, dan OOP.",
        image: "/Dicoding - Memulai Pemrograman dengan Python.png",
        badge: "Python",
      },
    ],
  },
  {
    groupTitle: "Academic & Soft Skills",
    groupIcon: "📚",
    color: "indigo",
    certs: [
      {
        title: "Asisten Praktikum",
        issuer: "Universitas Tadulako",
        year: "2023–2024",
        desc: "Pengakuan resmi atas kontribusi sebagai Asisten Praktikum Sistem Informasi.",
        image: "/SERTIFIKAT ASISTEN PRAKTIKUM.png",
        badge: "Academic",
      },
      {
        title: "Business Acumen Class",
        issuer: "Soft Skill Development",
        year: "2024",
        desc: "Memahami prinsip bisnis, finansial, dan pengambilan keputusan strategis.",
        image: "/SOFT SKILL SERTIFIKAT BUSINESS ACUMEN CLASS.jpeg",
        badge: "Soft Skill",
      },
      {
        title: "Public Speaking Class",
        issuer: "Soft Skill Development",
        year: "2024",
        desc: "Kemampuan presentasi, komunikasi persuasif, dan berbicara di hadapan publik.",
        image: "/SOFT SKILL SERTIFIKAT PUBLIC SPEAKING CLASS.jpeg",
        badge: "Soft Skill",
      },
      {
        title: "English Task Class",
        issuer: "Soft Skill Development",
        year: "2024",
        desc: "Peningkatan kemampuan bahasa Inggris dalam konteks akademik dan profesional.",
        image: "/SOFT SKILL SERTIFIKAT ENGLISH TASK CLASS.jpeg",
        badge: "Soft Skill",
      },
    ],
  },
];

const colorMap = {
  violet: {
    badge: "border-violet-400/30 bg-violet-500/15 text-violet-200",
    glow: "bg-violet-500/40",
    header: "from-violet-500/20 to-transparent",
    border: "border-violet-400/30",
    tag: "border-violet-400/20 bg-violet-500/10 text-violet-200",
  },
  emerald: {
    badge: "border-emerald-400/30 bg-emerald-500/15 text-emerald-200",
    glow: "bg-emerald-500/30",
    header: "from-emerald-500/20 to-transparent",
    border: "border-emerald-400/30",
    tag: "border-emerald-400/20 bg-emerald-500/10 text-emerald-200",
  },
  indigo: {
    badge: "border-indigo-400/30 bg-indigo-500/15 text-indigo-200",
    glow: "bg-indigo-500/30",
    header: "from-indigo-500/20 to-transparent",
    border: "border-indigo-400/30",
    tag: "border-indigo-400/20 bg-indigo-500/10 text-indigo-200",
  },
};

function CertCard({ cert, color }) {
  const c = colorMap[color];
  const [imgError, setImgError] = useState(false);

  return (
    <article className="group relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#0f0d15] transition duration-300 hover:-translate-y-1.5 hover:border-violet-400/35 hover:shadow-[0_0_60px_rgba(139,92,246,0.18)]">
      <div className={`absolute -right-12 -top-12 h-32 w-32 rounded-full blur-[55px] transition group-hover:opacity-100 opacity-60 ${c.glow}`} />

      {/* Image */}
      <div className="relative h-44 overflow-hidden border-b border-white/10">
        {cert.image && !imgError ? (
          <img
            src={cert.image}
            alt={cert.title}
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${c.header} via-[#151020] to-black`}>
            <div className="text-center">
              <div className={`mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border ${c.border} bg-black/30 text-lg font-black text-white/70`}>
                CERT
              </div>
            </div>
          </div>
        )}
        <div className={`absolute right-3 top-3 rounded-full border px-2.5 py-1 text-xs font-black backdrop-blur-md ${c.tag}`}>
          {cert.badge}
        </div>
        <div className="absolute left-3 top-3 rounded-full border border-white/10 bg-black/40 px-2.5 py-1 text-xs font-bold text-white/65 backdrop-blur-md">
          {cert.year}
        </div>
      </div>

      <div className="relative z-10 p-5">
        <p className={`text-xs font-bold uppercase tracking-[0.2em] ${c.badge.split(" ").pop()}`}>
          {cert.issuer}
        </p>
        <h4 className="mt-2 text-lg font-black leading-tight tracking-tight">{cert.title}</h4>
        <p className="mt-2 text-sm leading-relaxed text-white/50">{cert.desc}</p>
        <a
          href="button"
          className={`mt-4 inline-flex rounded-full border px-4 py-2 text-xs font-black transition hover:opacity-80 ${c.badge}`}
        >
          View Credential →
        </a>
      </div>
    </article>
  );
}

export default function Certifications() {
  const [activeGroup, setActiveGroup] = useState(null);

  const displayed = activeGroup !== null
    ? certGroups.filter((_, i) => i === activeGroup)
    : certGroups;

  return (
    <section
      id="certifications"
      className="relative overflow-hidden px-6 py-24 md:py-32"
    >
      <Glow className="-left-20 top-24 h-96 w-96 opacity-20" />
      <Glow className="right-0 bottom-20 h-96 w-96 opacity-25" />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-14 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.3em] text-violet-400">
              Certifications
            </p>
            <h2 className="text-5xl font-black leading-tight tracking-tight md:text-6xl">
              Verified <br />
              <span className="text-violet-400">Expertise</span>
            </h2>
          </div>

          <div>
            <p className="max-w-2xl text-lg leading-relaxed text-white/55">
              Koleksi sertifikasi profesional dan teknis yang membuktikan kompetensi saya
              di bidang Data Analysis, Machine Learning, AI, dan Business Intelligence.
            </p>

            {/* Summary Stats */}
            <div className="mt-6 flex flex-wrap gap-4">
              <div className="rounded-2xl border border-violet-400/20 bg-violet-500/10 px-6 py-3 text-center">
                <p className="text-2xl font-black text-violet-300">13+</p>
                <p className="text-xs font-bold uppercase tracking-widest text-white/45">Total Certifications</p>
              </div>
            </div>

            {/* Group Filters */}
            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setActiveGroup(null)}
                className={`rounded-full border px-4 py-2 text-sm font-black transition ${
                  activeGroup === null
                    ? "border-violet-400 bg-violet-500/25 text-white shadow-[0_0_20px_rgba(139,92,246,0.35)]"
                    : "border-white/10 bg-white/5 text-white/55 hover:border-violet-400/50 hover:text-white"
                }`}
              >
                All Groups
              </button>
              {certGroups.map((group, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setActiveGroup(i)}
                  className={`rounded-full border px-4 py-2 text-sm font-black transition ${
                    activeGroup === i
                      ? "border-violet-400 bg-violet-500/25 text-white shadow-[0_0_20px_rgba(139,92,246,0.35)]"
                      : "border-white/10 bg-white/5 text-white/55 hover:border-violet-400/50 hover:text-white"
                  }`}
                >
                  {group.groupIcon} {group.groupTitle.split(" ")[0]}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Cert Groups */}
        <div className="space-y-14">
          {displayed.map((group, gi) => (
            <div key={gi}>
              <div className="mb-6 flex items-center gap-4">
                <span className="text-2xl">{group.groupIcon}</span>
                <h3 className="text-xl font-black tracking-tight">{group.groupTitle}</h3>
                <div className="flex-1 h-px bg-white/10" />
                <span className={`rounded-full border px-3 py-1 text-xs font-black ${colorMap[group.color].badge}`}>
                  {group.certs.length} certs
                </span>
              </div>

              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {group.certs.map((cert, ci) => (
                  <CertCard key={ci} cert={cert} color={group.color} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
