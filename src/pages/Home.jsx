import { useRef } from "react";
import {
  CalendarDays,
  Play,
  Instagram,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
} from "lucide-react";
import { GlassPanel, SectionHeader } from "../components/UI";
import {
  CLASS_INFO,
  STATS,
  STUDENTS,
  GALLERY_IMAGES,
  ACTIVITIES,
  ANNOUNCEMENTS,
} from "../data/dummyData";

export default function Home() {
  const scrollerRef = useRef(null);
  const scroll = (dir) =>
    scrollerRef.current?.scrollBy({ left: dir * 300, behavior: "smooth" });

  return (
    <>
      <Hero scrollerRef={scrollerRef} />
      <StudentsPreview scrollerRef={scrollerRef} onScroll={scroll} />
      <InstagramSection />
      <BottomGrid />
    </>
  );
}

function Hero({ scrollerRef }) {
  return (
    <section className="relative px-4 pb-16 pt-16 sm:px-8 sm:pt-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        <div>
          <p className="mb-3 font-serif text-2xl italic text-violet-300 sm:text-3xl">
            Welcome to
          </p>
          <h1 className="text-5xl font-black leading-[0.95] tracking-tight sm:text-7xl">
            <span className="bg-gradient-to-br from-white via-violet-100 to-violet-300 bg-clip-text text-transparent">
              {CLASS_INFO.name}
            </span>
          </h1>
          <p className="mt-6 max-w-md text-white/60">{CLASS_INFO.tagline}</p>

          <div className="mt-8 flex flex-wrap items-center gap-5">
            <a
              href="#profil"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("profil")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="group flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-500 px-6 py-3 text-sm font-semibold shadow-lg shadow-violet-900/40 transition hover:shadow-violet-700/50"
            >
              Lihat Profil Kelas
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </a>
            <button className="flex items-center gap-3 text-sm text-white/70 transition hover:text-white">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/5">
                <Play className="h-4 w-4 fill-white" />
              </span>
              Watch Our Story
            </button>
          </div>

        </div>

        <div className="relative">
          <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 shadow-2xl shadow-violet-950/50">
            <img
              src={CLASS_INFO.heroImage}
              alt={`Foto kelas ${CLASS_INFO.name}`}
              className="aspect-[4/3] w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0518]/60 via-transparent to-transparent" />
          </div>

                <div className="relative mt-3 w-full max-w-full rounded-2xl border border-white/10 bg-violet-950/70 p-4 text-[13px] italic leading-relaxed text-white/80 shadow-xl backdrop-blur-xl sm:absolute sm:-bottom-8 sm:left-0 sm:mt-0 sm:max-w-xs sm:p-5 lg:-left-10">
            <span className="mb-1 block text-2xl font-serif text-fuchsia-300">&ldquo;</span>
                  <span className="break-words">{CLASS_INFO.motto}</span>
            <p className="mt-3 text-xs not-italic text-white/40">— {CLASS_INFO.name} —</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function StudentsPreview({ scrollerRef, onScroll }) {
  return (
    <section className="relative px-4 py-16 sm:px-8">
      <GlassPanel className="mx-auto max-w-7xl p-6 sm:p-10">
        <SectionHeader
          eyebrow="Kenali teman-teman kita"
          title={`Siswa ${CLASS_INFO.name}`}
          action={{ href: "#siswa", label: "Lihat Semua Siswa" }}
        />

        <div className="relative">
          <button
            onClick={() => onScroll(-1)}
            aria-label="Sebelumnya"
            className="absolute -left-3 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#150b2b] shadow-lg sm:flex"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div
            ref={scrollerRef}
            className="flex gap-5 overflow-x-auto scroll-smooth pb-2 no-scrollbar"
          >
            {STUDENTS.slice(0, 6).map((s) => (
              <div
                key={s.id}
                className="group relative w-52 flex-shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-violet-900/30 to-transparent p-5 text-center transition hover:border-violet-400/40"
              >
                <img
                  src={s.photo}
                  alt={s.name}
                  className="mx-auto mb-4 h-28 w-28 rounded-full border-2 border-white/10 object-cover"
                />
                <p className="font-semibold">{s.name}</p>
                <p className="mt-1 flex items-center justify-center gap-1 text-xs text-white/50">
                  <Instagram className="h-3 w-3" />
                  {s.ig}
                </p>
              </div>
            ))}
          </div>

          <button
            onClick={() => onScroll(1)}
            aria-label="Selanjutnya"
            className="absolute -right-3 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#150b2b] shadow-lg sm:flex"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </GlassPanel>
    </section>
  );
}

function InstagramSection() {
  return (
    <section className="relative px-4 py-4 sm:px-8">
      <div className="mx-auto max-w-7xl rounded-[2rem] border border-white/10 bg-gradient-to-br from-fuchsia-950/40 via-violet-950/30 to-transparent p-6 backdrop-blur-xl sm:p-8">
          <div className="flex min-w-0 flex-col gap-8 lg:flex-row lg:items-center">
          <div className="flex-shrink-0 lg:w-72">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-fuchsia-500 via-pink-500 to-amber-400">
              <Instagram className="h-7 w-7 text-white" />
            </div>
            <h3 className="text-xl font-bold">Instagram Kelas</h3>
            <p className="mt-1 text-sm text-violet-300">{CLASS_INFO.instagram}</p>
            <p className="mt-3 text-sm text-white/50">
              Follow akun Instagram kelas untuk melihat kegiatan seru kami setiap hari!
            </p>
            <a
              href={`https://instagram.com/${CLASS_INFO.instagram.replace("@", "")}`}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-2.5 text-sm font-medium ring-1 ring-white/15 transition hover:bg-white/15"
            >
              Kunjungi Instagram
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="grid min-w-0 flex-1 grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {GALLERY_IMAGES.slice(0, 4).map((img) => (
              <img
                key={img.id}
                src={img.src}
                alt={img.caption}
                className="aspect-square w-full rounded-xl object-cover transition duration-300 hover:scale-[1.03]"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function BottomGrid() {
  return (
    <section className="relative px-4 py-16 sm:px-8">
      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-3">
        <ListCard title="Kegiatan Terbaru" href="#kegiatan" items={ACTIVITIES} />
        <ListCard title="Pengumuman" href="#kegiatan" items={ANNOUNCEMENTS} />

        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-violet-800/40 to-fuchsia-900/20 p-8">
          <span className="mb-2 block font-serif text-4xl italic text-fuchsia-300">&ldquo;</span>
          <p className="font-serif text-3xl italic leading-snug text-white/90">
            Together
            <br />
            We Learn,
            <br />
            We Grow,
            <br />
            <span className="underline decoration-fuchsia-400/60 decoration-2 underline-offset-4">
              We Achieve
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}

function ListCard({ title, href, items }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-semibold">{title}</h3>
        <a
          href={href}
          onClick={(e) => {
            e.preventDefault();
            document.getElementById(href.replace("#", ""))?.scrollIntoView({ behavior: "smooth" });
          }}
          className="flex items-center gap-1 text-xs text-violet-300 hover:text-violet-200"
        >
          Lihat Semua
          <ArrowRight className="h-3 w-3" />
        </a>
      </div>
      <ul className="space-y-4">
        {items.map((item) => (
          <li key={item.id} className="flex items-center gap-3 border-b border-white/5 pb-4 last:border-0 last:pb-0">
            <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-violet-500/15 text-violet-300">
              <CalendarDays className="h-4 w-4" />
            </span>
            <div>
              <p className="text-sm font-medium">{item.title}</p>
              <p className="text-xs text-white/40">
                {formatDate(item.date)}
                {item.endDate ? ` - ${formatDate(item.endDate)}` : ""}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function formatDate(iso) {
  return new Date(iso).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
