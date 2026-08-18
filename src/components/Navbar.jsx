import { useEffect, useState } from "react";
import { Instagram, Sparkles, Menu, X } from "lucide-react";
import { CLASS_INFO } from "../data/dummyData";

const NAV_LINKS = [
  { label: "Beranda", id: "beranda" },
  { label: "Profil Kelas", id: "profil" },
  { label: "Galeri", id: "galeri" },
  { label: "Siswa", id: "siswa" },
  { label: "Kegiatan", id: "kegiatan" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("beranda");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(
      Boolean
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((s) => observer.observe(s));

    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="fixed inset-x-4 top-0 z-50 pt-4 sm:inset-x-8">
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-3 py-3 backdrop-blur-xl transition-shadow duration-500 sm:px-5 ${
          scrolled
            ? "shadow-[0_0_50px_-12px_rgba(139,92,246,0.65)]"
            : "shadow-[0_0_40px_-15px_rgba(139,92,246,0.5)]"
        }`}
      >
        <a
          href="#beranda"
          onClick={(e) => handleNavClick(e, "beranda")}
          className="group min-w-0 flex items-center gap-2 sm:gap-3"
        >
          <div className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-fuchsia-500 shadow-lg shadow-violet-900/40 transition-transform duration-300 ease-out group-hover:-rotate-6 group-hover:scale-110">
            <span className="absolute inset-0 rounded-xl bg-white/0 transition group-hover:bg-white/10" />
            <Sparkles className="h-5 w-5 text-white transition-transform duration-500 group-hover:rotate-12" />
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold leading-tight tracking-wide transition-colors group-hover:text-violet-200">
              {CLASS_INFO.name}
            </p>
            <p className="truncate text-[10px] uppercase tracking-wider text-white/50">
              {CLASS_INFO.school}
            </p>
          </div>
        </a>

        <nav className="hidden items-center gap-1 text-sm text-white/70 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => handleNavClick(e, link.id)}
              className={`group relative rounded-lg px-3 py-2 transition-colors duration-300 hover:text-white ${
                active === link.id ? "text-white" : ""
              }`}
            >
              <span className="relative z-10 inline-block transition-transform duration-300 ease-out group-hover:-translate-y-0.5">
                {link.label}
              </span>

              {/* soft hover glow pill */}
              <span className="absolute inset-0 -z-0 scale-90 rounded-lg bg-white/0 opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:bg-white/5 group-hover:opacity-100" />

              {/* animated underline: always mounted, scales from 0 on hover; stays full when active */}
              <span
                className={`pointer-events-none absolute bottom-0.5 left-3 right-3 h-[2px] origin-left scale-x-0 rounded-full bg-gradient-to-r from-violet-400 to-fuchsia-400 transition-transform duration-300 ease-out group-hover:scale-x-100 ${
                  active === link.id ? "scale-x-100" : ""
                }`}
              />
            </a>
          ))}
        </nav>

        <a
          href={`https://instagram.com/${CLASS_INFO.instagram.replace("@", "")}`}
          target="_blank"
          rel="noreferrer"
          className="group hidden items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-white ring-1 ring-white/15 transition-all duration-300 hover:-translate-y-0.5 hover:bg-gradient-to-r hover:from-violet-600 hover:to-fuchsia-500 hover:shadow-lg hover:shadow-fuchsia-900/30 hover:ring-transparent sm:flex"
        >
          <Instagram className="h-4 w-4 transition-transform duration-300 group-hover:rotate-[360deg]" />
          IG Kelas
        </a>

        <button
          onClick={() => setOpen(!open)}
          className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 ring-1 ring-white/10 transition-colors duration-300 hover:bg-white/10 lg:hidden"
          aria-label="Buka menu"
        >
          <Menu
            className={`absolute h-5 w-5 transition-all duration-300 ${
              open ? "rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100"
            }`}
          />
          <X
            className={`absolute h-5 w-5 transition-all duration-300 ${
              open ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0"
            }`}
          />
        </button>
      </div>

      <div
        className={`mx-auto max-w-7xl overflow-hidden transition-all duration-300 ease-out lg:hidden ${
          open ? "mt-2 max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="rounded-2xl border border-white/10 bg-[#150b2b]/95 p-4 backdrop-blur-xl">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((link, i) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleNavClick(e, link.id)}
                className={`rounded-lg px-4 py-3 text-sm transition-all duration-300 ${
                  active === link.id
                    ? "bg-violet-600/20 text-white"
                    : "text-white/70 hover:translate-x-1 hover:bg-white/5 hover:text-white"
                }`}
                style={{
                  transitionDelay: open ? `${i * 40}ms` : "0ms",
                }}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
