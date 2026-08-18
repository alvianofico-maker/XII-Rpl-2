import { CalendarDays, Megaphone } from "lucide-react";
import { PageHero, SectionHeader } from "../components/UI";
import { ACTIVITIES, ANNOUNCEMENTS, CLASS_INFO } from "../data/dummyData";

export default function Kegiatan() {
  return (
    <>
      <PageHero
        eyebrow="Apa yang terjadi"
        title="Kegiatan & Pengumuman"
        description={`Update terbaru seputar kegiatan dan agenda penting ${CLASS_INFO.name}.`}
      />

      {/* Activities */}
      <section className="px-4 py-6 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader eyebrow="Dokumentasi" title="Kegiatan Terbaru" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ACTIVITIES.map((a) => (
              <div
                key={a.id}
                className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-xl"
              >
                <img src={a.image} alt={a.title} className="h-40 w-full object-cover" />
                <div className="p-5">
                  <p className="mb-1 flex items-center gap-1.5 text-xs text-violet-300">
                    <CalendarDays className="h-3.5 w-3.5" />
                    {formatDate(a.date)}
                  </p>
                  <h3 className="font-semibold">{a.title}</h3>
                  <p className="mt-2 text-sm text-white/50">{a.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Announcements */}
      <section className="px-4 py-10 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader eyebrow="Agenda penting" title="Pengumuman" />
          <div className="space-y-4">
            {ANNOUNCEMENTS.map((n) => (
              <div
                key={n.id}
                className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur-xl sm:items-center sm:gap-4 sm:p-5"
              >
                <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-fuchsia-500/15 text-fuchsia-300">
                  <Megaphone className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="break-words font-medium">{n.title}</p>
                  <p className="mt-0.5 text-xs text-white/40">
                    {formatDate(n.date)}
                    {n.endDate ? ` – ${formatDate(n.endDate)}` : ""}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function formatDate(iso) {
  return new Date(iso).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
