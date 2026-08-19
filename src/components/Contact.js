import React from 'react';
import Glow from './ui/Glow';

function ContactCard({ item, index }) {
  return (
    <a
      href={item.href}
      target={item.href.startsWith("http") ? "_blank" : undefined}
      rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
      className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#101014] p-6 transition duration-300 hover:-translate-y-1 hover:border-violet-400/40 hover:shadow-[0_0_55px_rgba(139,92,246,0.18)]"
    >
      <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-violet-600/20 blur-[55px] transition group-hover:bg-violet-500/40" />

      <div className="relative z-10 flex items-center justify-between gap-5">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-violet-400/30 bg-violet-500/10 text-sm font-black text-violet-100 shadow-[0_0_24px_rgba(139,92,246,0.2)]">
            0{index + 1}
          </div>

          <div>
            <p className="text-sm font-bold text-violet-300">{item.label}</p>
            <p className="mt-1 break-all text-base font-black text-white/80">
              {item.value}
            </p>
          </div>
        </div>

        <span className="hidden rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-black text-white/55 transition group-hover:border-violet-400/40 group-hover:text-violet-200 sm:inline-flex">
          {item.action} →
        </span>
      </div>
    </a>
  );
}

export default function Contact() {
  const contacts = [
    {
      label: "Email",
      value: "iphamaf8@gmail.com",
      href: "mailto:iphamaf8@gmail.com",
      action: "Send Mail",
    },
    {
      label: "LinkedIn",
      value: "linkedin.com/in/iphamahmadff",
      href: "https://www.linkedin.com/in/iphamahmadff",
      action: "Connect",
    },
    {
      label: "WhatsApp",
      value: "+62 821 9698 5531",
      href: "https://wa.me/6282196985531",
      action: "Chat",
    },
  ];

  const quickLinks = ["LinkedIn", "GitHub", "Portfolio", "Resume"];

  const copyEmail = () => {
    navigator.clipboard.writeText("iphamaf8@gmail.com");
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden px-6 py-24 md:py-32"
    >
      <Glow className="-left-20 top-24 h-96 w-96 opacity-20" />
      <Glow className="right-0 bottom-10 h-[520px] w-[520px] opacity-25" />

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="mb-14 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.3em] text-violet-400">
              Contact
            </p>

            <h2 className="text-5xl font-black leading-tight tracking-tight md:text-6xl">
              Let's Build <br />
              Something <br />
              <span className="text-violet-400">With Data</span>
            </h2>
          </div>

          <p className="max-w-2xl text-lg leading-relaxed text-white/55">
            Kalau kamu punya project, lowongan kerja, atau ingin berkolaborasi
            dalam bidang teknologi, silakan hubungi saya — saya terbuka
            untuk berbagai peluang menarik.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="group relative overflow-hidden rounded-[2.5rem] border border-violet-400/20 bg-[#101014] p-8 shadow-[0_0_80px_rgba(139,92,246,0.12)] md:p-10">
            <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-violet-600/35 blur-[90px] transition group-hover:bg-violet-500/50" />
            <div className="absolute bottom-0 left-0 h-52 w-96 rounded-tr-full bg-gradient-to-tr from-violet-500/25 to-transparent blur-2xl" />

            <div className="relative z-10">
              <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2">
                <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_18px_rgba(52,211,153,0.9)]" />
                <span className="text-sm font-bold text-emerald-200">
                  Available for opportunities
                </span>
              </div>

              <h3 className="max-w-xl text-4xl font-black leading-tight tracking-tight md:text-5xl">
                Punya project atau lowongan yang cocok?
              </h3>

              <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/55">
                Saya terbuka untuk berbagai peluang profesional — dari bidang
                teknologi, data, desain, hingga peran yang membutuhkan kemampuan
                analitis, komunikasi, dan kolaborasi yang kuat.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="mailto:iphamaf8@gmail.com"
                  className="inline-flex items-center justify-center rounded-full border border-violet-400/60 bg-violet-500/20 px-7 py-3 text-sm font-black text-white shadow-[0_0_30px_rgba(139,92,246,0.45)] transition hover:bg-violet-500/40"
                >
                  Kirim Email
                </a>

                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-7 py-3 text-sm font-black text-white/80 transition hover:border-violet-400 hover:text-violet-300"
                >
                  Copy Email
                </button>
              </div>

              <div className="mt-10 grid gap-3 sm:grid-cols-4">
                {quickLinks.map((item) => (
                  <a
                    key={item}
                    href="#contact"
                    className="rounded-2xl border border-white/10 bg-black/20 p-4 text-center text-sm font-black text-white/65 transition hover:-translate-y-1 hover:border-violet-400/40 hover:bg-violet-500/10 hover:text-white"
                  >
                    {item}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="grid gap-4">
            {contacts.map((item, index) => (
              <ContactCard key={item.label} item={item} index={index} />
            ))}

            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl">
              <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-violet-600/20 blur-[60px]" />

              <p className="relative z-10 text-sm font-bold uppercase tracking-[0.25em] text-violet-300">
                Response
              </p>

              <h4 className="relative z-10 mt-3 text-2xl font-black">
                Fast & Clear Communication
              </h4>

              <p className="relative z-10 mt-3 text-sm leading-relaxed text-white/50">
                Kirim pesan singkat tentang kebutuhan project, role, atau
                kolaborasi. Saya akan merespons dengan jelas dan terarah.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
