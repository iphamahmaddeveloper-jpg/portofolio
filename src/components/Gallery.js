import React, { useState } from 'react';
import Glow from './ui/Glow';

function GalleryCard({ item }) {
  const isCertification = item.type === "certification";

  const categoryBg = {
    Certification: "border-violet-400/30 bg-violet-500/20 text-violet-100",
    "Soft Skill": "border-indigo-400/30 bg-indigo-500/20 text-indigo-100",
    "Online Course": "border-emerald-400/30 bg-emerald-500/20 text-emerald-100",
    Presentation: "border-yellow-400/30 bg-yellow-500/15 text-yellow-100",
    Organization: "border-purple-400/30 bg-purple-500/15 text-purple-100",
    Leadership: "border-pink-400/30 bg-pink-500/15 text-pink-100",
    Social: "border-orange-400/30 bg-orange-500/15 text-orange-100",
    Academic: "border-blue-400/30 bg-blue-500/15 text-blue-100",
    Seminar: "border-teal-400/30 bg-teal-500/15 text-teal-100",
  };

  const badgeClass = categoryBg[item.category] || "border-violet-400/30 bg-violet-500/20 text-violet-100";

  return (
    <article className="group relative h-[430px] w-[310px] shrink-0 overflow-hidden rounded-[2rem] border border-white/10 bg-[#101014] shadow-[0_0_35px_rgba(139,92,246,0.08)] transition duration-300 hover:-translate-y-2 hover:border-violet-400/40 hover:shadow-[0_0_70px_rgba(139,92,246,0.22)]">
      <div className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-violet-600/20 blur-[65px] transition group-hover:bg-violet-500/40" />

      <div className="relative h-56 overflow-hidden border-b border-white/10 bg-black/30">
        {item.image ? (
          <img
            src={item.image}
            alt={item.title}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-violet-500/20 via-[#151020] to-black">
            <div className="text-center">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl border border-violet-400/30 bg-violet-500/10 text-xl font-black text-violet-100 shadow-[0_0_35px_rgba(139,92,246,0.35)]">
                {isCertification ? "CERT" : "ACT"}
              </div>
              <p className="mt-5 text-xs font-black uppercase tracking-[0.25em] text-violet-300">
                {item.category}
              </p>
            </div>
          </div>
        )}

        <div className="absolute left-5 top-5 rounded-full border border-white/10 bg-black/40 px-3 py-1 text-xs font-black text-white/75 backdrop-blur-md">
          {item.year}
        </div>

        <div className={`absolute right-5 top-5 rounded-full border px-3 py-1 text-xs font-black backdrop-blur-md ${badgeClass}`}>
          {item.category}
        </div>
      </div>

      <div className="relative z-10 p-6">
        <div className="mb-4 flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-violet-400 shadow-[0_0_14px_rgba(139,92,246,0.9)]" />
          <span className="text-xs font-black uppercase tracking-[0.22em] text-white/35">
            {isCertification ? "Certification" : "Achievement"}
          </span>
        </div>

        <h3 className="text-2xl font-black leading-tight tracking-tight">
          {item.title}
        </h3>

        <p className="mt-3 min-h-[60px] text-sm leading-relaxed text-white/50">
          {item.subtitle}
        </p>

        <a
          href={item.link}
          className="mt-5 inline-flex rounded-full border border-violet-400/35 bg-violet-500/10 px-5 py-2.5 text-sm font-black text-violet-100 transition hover:bg-violet-500/25"
        >
          {isCertification ? "View Credential" : "View Moment"} →
        </a>
      </div>
    </article>
  );
}

export default function Gallery() {
  const galleryItems = [
    // ===== DICODING CERTIFICATES =====
    {
      type: "certification",
      title: "Belajar Dasar AI",
      subtitle: "Sertifikat Dicoding: memahami konsep fundamental Artificial Intelligence dan penerapannya.",
      category: "Dicoding",
      year: "2024",
      image: "/Dicoding - Belajar Dasar AI.png",
      link: "#",
    },
    {
      type: "certification",
      title: "Dasar Data Science",
      subtitle: "Fondasi Data Science mulai dari statistik hingga pemodelan data.",
      category: "Online Course",
      year: "2024",
      image: "/Dicoding - Belajar Dasar Data Science.png",
      link: "#",
    },
    {
      type: "certification",
      title: "Machine Learning Pemula",
      subtitle: "Belajar machine learning dari supervised hingga unsupervised learning.",
      category: "Online Course",
      year: "2024",
      image: "/Dicoding - Belajar Machine Learning untuk Pemula.png",
      link: "#",
    },
    {
      type: "certification",
      title: "Pemrograman Python",
      subtitle: "Memulai pemrograman Python dari dasar hingga aplikasi data.",
      category: "Online Course",
      year: "2024",
      image: "/Dicoding - Memulai Pemrograman dengan Python.png",
      link: "#",
    },
    // ===== PROFESSIONAL CERTIFICATES =====
    {
      type: "certification",
      title: "Data Analyst MSIB 7",
      subtitle: "Sertifikat Studi Independen Data Analyst & Business Intelligence — Program Kemendikbud.",
      category: "Certification",
      year: "2024",
      image: "/SERTIFIKAT MSIB BATCH 7 STUDI INDEPENDENT DATA ANALYST DAN BUSINESS INTELEGENCE.jpeg",
      link: "#",
    },
    {
      type: "certification",
      title: "Penyelesaian MSIB 7",
      subtitle: "Sertifikat Penyelesaian resmi sebagai Partisipan MSIB Batch 7 Studi Independen.",
      category: "Certification",
      year: "2024",
      image: "/SERTIFIKAT PENYELESAIAN PARTISIPAN MSIB BATCH 7 STUDI INDEPENDENT DATA ANALYST DAN BUSINESS INTELLEGENCE.jpeg",
      link: "#",
    },
    {
      type: "certification",
      title: "Penyelesaian Pelatihan BNSP",
      subtitle: "Sertifikat bukti penyelesaian pelatihan sertifikasi kompetensi Digital Marketing dari BNSP.",
      category: "Certification",
      year: "2024",
      image: "/SERTIFIKAT PENYELESAIAN PESERTA BNSP.jpeg",
      link: "#",
    },
    {
      type: "certification",
      title: "Data Science Bootcamp",
      subtitle: "Sertifikat Magang & Bootcamp Data Science intensif di VINIX.",
      category: "Certification",
      year: "2024",
      image: "/SERTIFIKAT MAGANG BOOTCAMP DATA SCIENCE DI VINIX.jpeg",
      link: "#",
    },
    {
      type: "certification",
      title: "BNSP Digital Marketing",
      subtitle: "Sertifikasi Kompetensi Digital Marketing dari Badan Nasional Sertifikasi Profesi (BNSP).",
      category: "Certification",
      year: "2024",
      image: "/SERTIFIKAT BNSP DIGITAL MARKETING.jpeg",
      link: "#",
    },
    {
      type: "certification",
      title: "Asisten Praktikum",
      subtitle: "Sertifikat penghargaan sebagai Asisten Praktikum di Universitas Tadulako.",
      category: "Certification",
      year: "2024",
      image: "/SERTIFIKAT ASISTEN PRAKTIKUM.png",
      link: "#",
    },
    // ===== SOFT SKILLS =====
    {
      type: "certification",
      title: "Business Acumen",
      subtitle: "Sertifikasi pengembangan soft skill terkait pemahaman bisnis dan strategi.",
      category: "Soft Skill",
      year: "2024",
      image: "/SOFT SKILL SERTIFIKAT BUSINESS ACUMEN CLASS.jpeg",
      link: "#",
    },
    {
      type: "certification",
      title: "Public Speaking",
      subtitle: "Sertifikasi kemampuan berbicara di depan umum dan presentasi profesional.",
      category: "Soft Skill",
      year: "2024",
      image: "/SOFT SKILL SERTIFIKAT PUBLIC SPEAKING CLASS.jpeg",
      link: "#",
    },
    {
      type: "certification",
      title: "English Task Class",
      subtitle: "Sertifikasi peningkatan kemampuan bahasa Inggris dalam konteks profesional.",
      category: "Soft Skill",
      year: "2024",
      image: "/SOFT SKILL SERTIFIKAT ENGLISH TASK CLASS.jpeg",
      link: "#",
    },
    // ===== ACHIEVEMENTS =====
    {
      type: "achievement",
      title: "Narasumber IBM HMTI",
      subtitle: "Pemateri 'Tips & Trik Beasiswa Bank Indonesia dan Sistem Pembayaran'.",
      category: "Presentation",
      year: "2024",
      image: "/NARASUMBER DI IBM HMTI TIPS AND TRIK BEASISWA BANK INDONESIA DAN SISTEM PEMBAYARAN.jpeg",
      link: "#",
    },
    {
      type: "achievement",
      title: "Panitia QRIS Jelajah",
      subtitle: "Pengalaman kepanitiaan dalam event QRIS Jelajah 2024 bersama Bank Indonesia.",
      category: "Organization",
      year: "2024",
      image: "/PANITIA QRIS JELAJAH TAHUN 2024.jpeg",
      link: "#",
    },
    {
      type: "achievement",
      title: "GenBI Leadership",
      subtitle: "Peserta kegiatan GenBI Leadership Practice 2025.",
      category: "Leadership",
      year: "2025",
      image: "/FOTO KEGIATAN LEADERSHIP PRACTICE TAHUN 2025.jpeg",
      link: "#",
    },
    {
      type: "achievement",
      title: "Pengabdian Masyarakat",
      subtitle: "Kegiatan pengabdian masyarakat bersama GenBI Universitas Tadulako.",
      category: "Social",
      year: "2024",
      image: "/GENBI - KEGIATAN PENGABDIAN MASYARAKAT.jpeg",
      link: "#",
    },
    {
      type: "achievement",
      title: "Kegiatan Praktikum",
      subtitle: "Dokumentasi kegiatan saat menjadi Asisten Praktikum.",
      category: "Academic",
      year: "2024",
      image: "/FOTO KEGIATAN ASISTEN PRAKTIKUM.jpeg",
      link: "#",
    },
    {
      type: "achievement",
      title: "BI Goes To Campus",
      subtitle: "Kehadiran pada seminar Bank Indonesia Goes To Campus.",
      category: "Seminar",
      year: "2024",
      image: "/FOTO KEGIATAN BI - GOES TO CAMPUS.jpeg",
      link: "#",
    },
    {
      type: "achievement",
      title: "Graduation Moment",
      subtitle: "Momen kelulusan Sarjana Komputer (S.Kom) dari Universitas Tadulako.",
      category: "Academic",
      year: "2024",
      image: "/FOTO GRADUATION.jpeg",
      link: "#",
    },
  ];

  const [activeFilter, setActiveFilter] = useState("all");

  const filters = [
    { label: "All", value: "all" },
    { label: "Certifications", value: "certification" },
    { label: "Achievements", value: "achievement" },
  ];

  const filteredItems =
    activeFilter === "all"
      ? galleryItems
      : galleryItems.filter((item) => item.type === activeFilter);

  const marqueeItems = [...filteredItems, ...filteredItems];

  return (
    <section
      id="gallery"
      className="relative overflow-hidden px-6 py-24 md:py-32"
    >
      <Glow className="-left-20 top-24 h-96 w-96 opacity-20" />
      <Glow className="right-0 bottom-20 h-96 w-96 opacity-20" />

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="mb-14 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.3em] text-violet-400">
              Activity Gallery
            </p>

            <h2 className="text-5xl font-black leading-tight tracking-tight md:text-6xl">
              My Journey <br />
              <span className="text-violet-400">&amp; Milestones</span>
            </h2>
          </div>

          <div>
            <p className="max-w-2xl text-lg leading-relaxed text-white/55">
              Dokumentasi perjalanan belajar, sertifikasi, workshop, presentasi,
              kegiatan kampus, dan pencapaian yang membentuk saya menjadi
              profesional muda yang siap berkontribusi.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              {filters.map((filter) => (
                <button
                  key={filter.value}
                  type="button"
                  onClick={() => setActiveFilter(filter.value)}
                  className={`rounded-full border px-5 py-2.5 text-sm font-black transition ${
                    activeFilter === filter.value
                      ? "border-violet-400 bg-violet-500/25 text-white shadow-[0_0_25px_rgba(139,92,246,0.35)]"
                      : "border-white/10 bg-white/5 text-white/55 hover:border-violet-400/50 hover:text-white"
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="relative overflow-hidden">
          <div className="pointer-events-none absolute left-0 top-0 z-20 h-full w-24 bg-gradient-to-r from-[#03020a] to-transparent" />
          <div className="pointer-events-none absolute right-0 top-0 z-20 h-full w-24 bg-gradient-to-l from-[#03020a] to-transparent" />

          <div
            key={activeFilter}
            className="gallery-marquee flex w-max gap-5"
          >
            {marqueeItems.map((item, index) => (
              <GalleryCard
                key={`${item.title}-${activeFilter}-${index}`}
                item={item}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
