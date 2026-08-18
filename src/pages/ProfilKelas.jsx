import { CheckCircle2, Trophy, Award } from "lucide-react";
import { PageHero, GlassPanel, SectionHeader } from "../components/UI";
import { WALI_KELAS, STRUKTUR_KELAS, VISI_MISI, ACHIEVEMENTS, CLASS_INFO } from "../data/dummyData";

const getMembers = (group) => STRUKTUR_KELAS.filter((member) => member.group === group);

function StructureNode({ name, role, featured = false }) {
  return (
    <div className={`org-node ${featured ? "org-node-featured" : ""}`}>
      <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-violet-500/15 text-violet-300">
        <Award className="h-5 w-5" />
      </div>
      <p className="org-node-name break-words text-sm font-semibold sm:text-base">{name}</p>
      <p className="mt-1 break-words text-[11px] uppercase tracking-[0.12em] text-white/50">
        {role}
      </p>
    </div>
  );
}

function StructurePair({ members, first = false, mergeToNext = false }) {
  return (
    <>
      {!first && <div className="org-pair-connector" aria-hidden="true" />}
      <div className={`org-pair ${first ? "org-pair-first" : ""}`}>
        {members.map((member) => (
          <StructureNode key={member.role} name={member.name} role={member.role} />
        ))}
      </div>
      {mergeToNext && (
        <div className="org-merge-connector" aria-hidden="true">
          <span className="org-merge-line org-merge-left" />
          <span className="org-merge-line org-merge-right" />
          <span className="org-merge-line org-merge-across" />
          <span className="org-merge-line org-merge-down" />
        </div>
      )}
    </>
  );
}

export default function ProfilKelas() {
  return (
    <>
      <PageHero
        eyebrow="Tentang kami"
        title="Profil Kelas"
        description={`Mengenal lebih dekat ${CLASS_INFO.name}, visi misi, struktur organisasi, dan wali kelas kami.`}
      />

      <section className="px-4 py-6 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-3">
          {/* Wali kelas */}
          <GlassPanel className="p-8 lg:col-span-1">
            <p className="mb-6 text-xs font-semibold uppercase tracking-[0.2em] text-violet-300">
              Wali Kelas
            </p>
            <img
              src={WALI_KELAS.photo}
              alt={WALI_KELAS.name}
              className="mb-4 h-28 w-28 rounded-full border-2 border-white/10 object-cover"
            />
            <h3 className="text-xl font-bold">{WALI_KELAS.name}</h3>
            <p className="mt-1 text-sm text-violet-300">{WALI_KELAS.subject}</p>
            <p className="mt-4 border-l-2 border-violet-500/40 pl-4 text-sm italic text-white/60">
              &ldquo;{WALI_KELAS.quote}&rdquo;
            </p>
          </GlassPanel>

          {/* Visi misi */}
          <GlassPanel className="p-8 lg:col-span-2">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-violet-300">
              Visi &amp; Misi
            </p>
            <h3 className="mb-2 text-lg font-bold">Visi</h3>
            <p className="mb-6 text-white/60">{VISI_MISI.visi}</p>
            <h3 className="mb-3 text-lg font-bold">Misi</h3>
            <ul className="space-y-3">
              {VISI_MISI.misi.map((m, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-white/60">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-violet-300" />
                  {m}
                </li>
              ))}
            </ul>
          </GlassPanel>
        </div>
      </section>

      {/* Struktur kelas */}
      <section className="px-4 py-10 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader eyebrow="Kepengurusan" title="Struktur Kelas" />
          <div className="org-chart">
            <StructureNode
              name={WALI_KELAS.name}
              role="Wali Kelas"
              featured
            />
            <StructurePair members={getMembers("leadership")} first />
            <StructurePair members={getMembers("administration")} />
            <StructurePair members={getMembers("security")} mergeToNext />
            <StructureNode
              name={getMembers("development")[0]?.name || "Belum ditentukan"}
              role="Pengembang Website"
              featured
            />
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="px-4 py-10 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader eyebrow="Kebanggaan kami" title="Prestasi" />
          <div className="grid gap-5 sm:grid-cols-3">
            {ACHIEVEMENTS.map((a) => (
              <div
                key={a.id}
                className="flex items-start gap-4 rounded-2xl border border-white/10 bg-gradient-to-br from-violet-900/20 to-transparent p-6 backdrop-blur-xl"
              >
                <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-orange-500">
                  <Trophy className="h-5 w-5 text-white" />
                </span>
                <div>
                  <p className="text-sm font-medium">{a.title}</p>
                  <p className="mt-1 text-xs text-white/40">{a.year}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
