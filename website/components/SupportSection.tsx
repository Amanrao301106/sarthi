import { PRODUCT_NAME } from "@/lib/branding";

const cards = [
  {
    icon: "Docs",
    bg: "bg-[#c0c1ff]/15",
    title: "Documentation",
    desc: `Guides, setup steps, and recovery notes for getting the most out of ${PRODUCT_NAME}.`,
    link: "Browse docs",
  },
  {
    icon: "Chat",
    bg: "bg-sky-400/12",
    title: "Live Help",
    desc: "Talk directly with support when sync setup or recovery needs a second pair of eyes.",
    link: "Start a chat",
  },
  {
    icon: "Forum",
    bg: "bg-emerald-400/12",
    title: "Community",
    desc: "See how other developers structure projects, ignore paths, and restore backups.",
    link: "Join community",
  },
  {
    icon: "Video",
    bg: "bg-orange-400/12",
    title: "Walkthroughs",
    desc: "Short videos covering setup, syncing, backup configuration, and file recovery.",
    link: "Watch tutorials",
  },
  {
    icon: "Bug",
    bg: "bg-pink-400/12",
    title: "Bug Reports",
    desc: "Found something broken? Send a reproducible report so engineering can trace it quickly.",
    link: "Report a bug",
  },
  {
    icon: "Ideas",
    bg: "bg-teal-400/12",
    title: "Feature Requests",
    desc: "Share improvements that would make your sync workflow safer or faster.",
    link: "Submit idea",
  },
];

export default function SupportSection() {
  return (
    <section id="support" className="mx-auto max-w-6xl px-12 py-24">
      <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#c0c1ff]/25 bg-[#c0c1ff]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#c0c1ff]">
        <span className="h-2 w-2 rounded-full bg-[#c0c1ff] shadow-[0_0_6px_#c0c1ff]" />
        Support Center
      </div>

      <div className="mb-14 flex flex-wrap items-end justify-between gap-8">
        <h2 className="text-5xl font-extrabold leading-tight text-white">
          We&apos;ve got your
          <br />
          <span className="bg-gradient-to-r from-[#c0c1ff] to-[#4ae176] bg-clip-text text-transparent">
            back, always.
          </span>
        </h2>
        <p className="max-w-sm text-sm leading-relaxed text-slate-500">
          Whether you&apos;re getting started or debugging a failed sync batch, the
          product and support paths should be easy to follow.
        </p>
      </div>

      <div className="mb-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => (
          <div
            key={card.title}
            className="rounded-2xl border border-white/7 bg-[#131922] p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[#c0c1ff]/40"
          >
            <div
              className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl text-xs font-bold uppercase tracking-wide text-white ${card.bg}`}
            >
              {card.icon}
            </div>
            <h3 className="mb-2 text-lg font-bold text-white">{card.title}</h3>
            <p className="mb-5 text-sm leading-relaxed text-slate-500">{card.desc}</p>
            <a
              href="#"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#c0c1ff] transition-all hover:gap-3"
            >
              {card.link} {"->"}
            </a>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-8 rounded-2xl border border-[#c0c1ff]/20 bg-gradient-to-br from-[#1a1f2e] to-[#151b2a] px-14 py-12">
        <div>
          <h3 className="mb-2 text-2xl font-extrabold text-white">
            Still need help? Reach out directly.
          </h3>
          <p className="text-sm text-slate-500">
            The support team responds to every ticket within 24 hours.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button className="rounded-xl bg-[#c0c1ff] px-6 py-3 text-sm font-semibold text-[#0d0096] transition hover:brightness-110">
            Email Support
          </button>
          <button className="rounded-xl border border-white/15 px-6 py-3 text-sm text-slate-200 transition hover:border-[#c0c1ff]/50">
            View Status Page
          </button>
        </div>
      </div>
    </section>
  );
}
