import React, { useState, useEffect } from 'react';
import Glow from './ui/Glow';

function Project3DCard({ project, position, isActive }) {
  const visualClasses = {
    active: "z-30 opacity-100",
    left: "z-20 opacity-75",
    right: "z-20 opacity-75",
    "far-left": "z-10 opacity-30",
    "far-right": "z-10 opacity-30",
    hidden: "pointer-events-none z-0 opacity-0",
  };

  const transformStyles = {
    active:
      "translateX(-50%) translateY(0px) translateZ(0px) scale(1) rotateY(0deg)",
    left:
      "translateX(-118%) translateY(46px) translateZ(-80px) scale(0.86) rotateY(-28deg)",
    right:
      "translateX(18%) translateY(46px) translateZ(-80px) scale(0.86) rotateY(28deg)",
    "far-left":
      "translateX(-158%) translateY(86px) translateZ(-180px) scale(0.68) rotateY(-38deg)",
    "far-right":
      "translateX(58%) translateY(86px) translateZ(-180px) scale(0.68) rotateY(38deg)",
    hidden:
      "translateX(-50%) translateY(120px) translateZ(-260px) scale(0.5) rotateY(0deg)",
  };

  const filterStyles = {
    active: "blur(0px) brightness(1) saturate(1)",
    left: "blur(0.8px) brightness(0.78) saturate(0.9)",
    right: "blur(0.8px) brightness(0.78) saturate(0.9)",
    "far-left": "blur(2px) brightness(0.48) saturate(0.7)",
    "far-right": "blur(2px) brightness(0.48) saturate(0.7)",
    hidden: "blur(4px) brightness(0.35) saturate(0.6)",
  };

  const techList = project.tech.split(",").map((item) => item.trim());

  return (
    <div
      className={`absolute left-1/2 top-0 h-[540px] w-[370px] transform-gpu transition-all duration-700 ease-out preserve-3d md:w-[420px] ${visualClasses[position]}`}
      style={{
        transform: transformStyles[position],
        filter: filterStyles[position],
      }}
    >
      <article
        className={`group relative h-full overflow-hidden rounded-[2rem] border bg-[#0f0d15] p-5 transition-all duration-500 ${
          isActive
            ? "border-violet-400/45 shadow-[0_0_70px_rgba(139,92,246,0.28)]"
            : "border-white/10 shadow-[0_0_35px_rgba(139,92,246,0.08)]"
        }`}
      >
        <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-violet-600/20 blur-[75px]" />

        <div className="relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-black/30">
          <div className="absolute inset-0 bg-gradient-to-br from-violet-500/20 via-transparent to-black/30" />

          <div className="relative h-52 p-5">
            <div className="mb-4 flex items-center justify-between">
              <span className="rounded-full border border-white/10 bg-black/30 px-3 py-1 text-xs font-black text-white/70">
                Project {project.number}
              </span>
              <span className="rounded-full border border-violet-400/25 bg-violet-500/10 px-3 py-1 text-xs font-black text-violet-200">
                {project.tag}
              </span>
            </div>

            <div className="mt-6 rounded-2xl border border-white/10 bg-[#151020]/80 p-4 shadow-[0_18px_60px_rgba(0,0,0,0.35)]">
              <div className="mb-3 flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-violet-300" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
              </div>

              <div className="space-y-3">
                <div className="h-3 w-3/4 rounded-full bg-white/20" />
                <div className="h-3 w-1/2 rounded-full bg-violet-400/50" />
                <div className="grid grid-cols-3 gap-2 pt-2">
                  <div className="h-12 rounded-xl bg-white/10" />
                  <div className="h-12 rounded-xl bg-violet-400/20" />
                  <div className="h-12 rounded-xl bg-white/10" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 mt-5">
          <h3 className="text-2xl font-black leading-tight tracking-tight">
            {project.title}
          </h3>

          {/* Impact badge */}
          {project.impact && (
            <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <span className="text-xs font-black text-emerald-300">{project.impact}</span>
            </div>
          )}

          <p className="mt-3 min-h-[60px] text-sm leading-relaxed text-white/55">
            {project.desc}
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {techList.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-bold text-white/55"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-5 flex items-center justify-between gap-3">
            <a
              href={project.link}
              className="inline-flex rounded-full border border-violet-400/45 bg-violet-500/15 px-5 py-2.5 text-sm font-black text-violet-100 transition hover:bg-violet-500/30"
            >
              View Case Study
            </a>

            <a
              href={project.link}
              className="inline-flex rounded-full border border-white/10 bg-white/[0.04] px-5 py-2.5 text-sm font-black text-white/55 transition hover:border-violet-400/40 hover:text-white"
            >
              Preview →
            </a>
          </div>
        </div>
      </article>
    </div>
  );
}

export default function Projects() {
  const projects = [
    {
      number: "01",
      title: "Data Visualization & ETL",
      desc: "Merancang ERD dan skema Bintang, menerapkan pipeline ETL menggunakan Pentaho untuk transformasi data, dan memvisualisasikan insight menggunakan Python Dask untuk dataset berskala besar.",
      tag: "Data Engineering",
      tech: "Pentaho, Python Dask, Draw.io, SQL",
      link: "#",
      impact: "Data pipeline automation",
    },
    {
      number: "02",
      title: "UX Evaluation — Siakad",
      desc: "Mengumpulkan 50+ responden dan menganalisis pengalaman pengguna sistem akademik menggunakan User Experience Questionnaire (UEQ), menghasilkan rekomendasi perbaikan berbasis data.",
      tag: "UX Research",
      tech: "UEQ, SPSS, UX Analysis, Figma",
      link: "#",
      impact: "50+ responden dianalisis",
    },
    {
      number: "03",
      title: "Northwind Sales Dashboard",
      desc: "Membangun dashboard Business Intelligence komprehensif untuk analisis kinerja penjualan, demografi pelanggan, profitabilitas produk, dan tren seasonal menggunakan Power BI.",
      tag: "BI Dashboard",
      tech: "Power BI, SQL, DAX, Data Modeling",
      link: "#",
      impact: "Real-time sales insights",
    },
    {
      number: "04",
      title: "Complaint Analytics Dashboard",
      desc: "Menganalisis pola keluhan dan sentimen pelanggan menggunakan SQL, lalu merancang dashboard interaktif di Tableau untuk membantu tim CS memantau SLA penyelesaian keluhan secara real-time.",
      tag: "Data Analytics",
      tech: "Tableau, SQL, Sentiment Analysis",
      link: "#",
      impact: "Customer satisfaction tracking",
    },
    {
      number: "05",
      title: "USDA Nutrient Analysis",
      desc: "Membangun dashboard analisis nutrisi berbasis 8.000+ data USDA Food Composition, menampilkan perbandingan kandungan gizi per kategori makanan dan rekomendasi diet visual.",
      tag: "Data Analytics",
      tech: "Tableau, SQL, Data Viz",
      link: "#",
      impact: "8.000+ data points dianalisis",
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((current) => (current + 1) % projects.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [projects.length]);

  const goToPrevious = () => {
    setActiveIndex((current) =>
      current === 0 ? projects.length - 1 : current - 1
    );
  };

  const goToNext = () => {
    setActiveIndex((current) => (current + 1) % projects.length);
  };

  const getCardPosition = (index) => {
    const diff = (index - activeIndex + projects.length) % projects.length;
    if (diff === 0) return "active";
    if (diff === 1) return "right";
    if (diff === 2) return "far-right";
    if (diff === projects.length - 1) return "left";
    if (diff === projects.length - 2) return "far-left";
    return "hidden";
  };

  return (
    <section
      id="projects"
      className="relative overflow-hidden px-6 py-24 md:py-32"
    >
      <Glow className="-right-20 top-24 h-96 w-96 opacity-30" />
      <Glow className="-left-20 bottom-20 h-96 w-96 opacity-20" />

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.3em] text-violet-400">
            Portfolio
          </p>
          <h2 className="text-4xl font-black leading-tight tracking-tight md:text-6xl">
            I Make Incredible <br />
            <span className="text-violet-400">Projects</span>
          </h2>
          <p className="mt-5 mx-auto max-w-2xl text-lg text-white/55 leading-relaxed">
            Setiap project mencerminkan kemampuan end-to-end: dari data wrangling, pemodelan,
            hingga visualisasi yang menceritakan insight bisnis yang actionable.
          </p>
        </div>

        <div className="relative mx-auto h-[700px] max-w-6xl perspective-carousel">
          <div className="pointer-events-none absolute bottom-20 left-1/2 h-24 w-[680px] -translate-x-1/2 rounded-full bg-violet-500/15 blur-3xl" />
          <div className="pointer-events-none absolute bottom-16 left-1/2 h-10 w-[560px] -translate-x-1/2 rounded-full border border-violet-400/10 bg-white/[0.03]" />

          {projects.map((project, index) => (
            <Project3DCard
              key={project.number}
              project={project}
              position={getCardPosition(index)}
              isActive={index === activeIndex}
            />
          ))}
        </div>

        <div className="mt-2 flex items-center justify-center gap-5">
          <button
            type="button"
            onClick={goToPrevious}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-violet-400/40 bg-violet-500/10 text-xl font-black text-white shadow-[0_0_20px_rgba(139,92,246,0.25)] transition hover:bg-violet-500/30"
          >
            ‹
          </button>

          <div className="flex gap-2">
            {projects.map((project, index) => (
              <button
                key={project.number}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Go to project ${project.number}`}
                className={`h-2.5 rounded-full transition-all ${
                  index === activeIndex
                    ? "w-8 bg-violet-400"
                    : "w-2.5 bg-white/20 hover:bg-violet-300/60"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={goToNext}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-violet-400/40 bg-violet-500/10 text-xl font-black text-white shadow-[0_0_20px_rgba(139,92,246,0.25)] transition hover:bg-violet-500/30"
          >
            ›
          </button>
        </div>
      </div>
    </section>
  );
}
