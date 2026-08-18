import { ArrowRight } from "lucide-react";

export function SectionHeader({ eyebrow, title, action }) {
  return (
    <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
      <div>
        {eyebrow && (
          <p className="mb-1 text-xs font-semibold uppercase tracking-[0.2em] text-violet-300">
            {eyebrow}
          </p>
        )}
        <h2 className="text-2xl font-bold sm:text-4xl">{title}</h2>
      </div>
      {action && (
        <a
          href={action.href}
          className="flex items-center gap-1 rounded-full bg-white/5 px-4 py-2 text-sm text-white/70 ring-1 ring-white/10 transition hover:text-white"
        >
          {action.label}
          <ArrowRight className="h-3.5 w-3.5" />
        </a>
      )}
    </div>
  );
}

export function GlassPanel({ children, className = "" }) {
  return (
    <div
      className={`rounded-[2rem] border border-white/10 bg-white/[0.03] backdrop-blur-xl ${className}`}
    >
      {children}
    </div>
  );
}

export function PageHero({ eyebrow, title, description }) {
  return (
    <section className="px-4 pb-10 pt-14 sm:px-8 sm:pt-20">
      <div className="mx-auto max-w-7xl">
        {eyebrow && (
          <p className="mb-3 font-serif text-xl italic text-violet-300 sm:text-2xl">
            {eyebrow}
          </p>
        )}
        <h1 className="text-4xl font-black leading-[0.95] tracking-tight sm:text-6xl">
          <span className="bg-gradient-to-br from-white via-violet-100 to-violet-300 bg-clip-text text-transparent">
            {title}
          </span>
        </h1>
        {description && (
          <p className="mt-5 max-w-xl text-white/60">{description}</p>
        )}
      </div>
    </section>
  );
}
