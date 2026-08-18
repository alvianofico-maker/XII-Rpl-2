import { useMemo, useState } from "react";
import { Instagram, Search } from "lucide-react";
import { PageHero } from "../components/UI";
import { STUDENTS, CLASS_INFO } from "../data/dummyData";

export default function Siswa() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(
    () =>
      STUDENTS.filter((s) =>
        s.name.toLowerCase().includes(query.toLowerCase())
      ),
    [query]
  );

  return (
    <>
      <PageHero
        eyebrow="32 Siswa"
        title="Daftar Siswa"
        description={`Seluruh siswa-siswi ${CLASS_INFO.name} tahun ajaran ini.`}
      />

      <section className="px-4 pb-6 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="relative mb-8 max-w-sm">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari nama siswa..."
              className="w-full rounded-full border border-white/10 bg-white/[0.04] py-2.5 pl-11 pr-4 text-sm text-white placeholder:text-white/30 outline-none ring-violet-500/50 backdrop-blur-xl focus:ring-2"
            />
          </div>

          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
            {filtered.map((s) => (
              <div
                key={s.id}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-violet-900/30 to-transparent p-5 text-center transition hover:border-violet-400/40"
              >
                <img
                  src={s.photo}
                  alt={s.name}
                  className="mx-auto mb-4 h-24 w-24 rounded-full border-2 border-white/10 object-cover"
                />
                <p className="font-semibold">{s.name}</p>
                <p className="mt-0.5 text-xs text-violet-300">{s.role}</p>
                <p className="mt-1 flex items-center justify-center gap-1 text-xs text-white/50">
                  <Instagram className="h-3 w-3" />
                  {s.ig}
                </p>
              </div>
            ))}

            {filtered.length === 0 && (
              <p className="col-span-full py-12 text-center text-white/40">
                Tidak ada siswa yang cocok dengan pencarian.
              </p>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
