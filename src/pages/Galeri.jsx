import { useState } from "react";
import { X } from "lucide-react";
import { PageHero } from "../components/UI";
import { GALLERY_IMAGES, CLASS_INFO } from "../data/dummyData";

export default function Galeri() {
  const [selected, setSelected] = useState(null);

  return (
    <>
      <PageHero
        eyebrow="Kenangan kami"
        title="Galeri Kelas"
        description={`Dokumentasi momen-momen kebersamaan ${CLASS_INFO.name} sepanjang tahun ajaran.`}
      />

      <section className="px-4 py-6 sm:px-8">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {GALLERY_IMAGES.map((img) => (
            <button
              key={img.id}
              onClick={() => setSelected(img)}
              className="group relative overflow-hidden rounded-2xl border border-white/10"
            >
              <img
                src={img.src}
                alt={img.caption}
                className="aspect-square w-full object-cover transition duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/70 via-transparent to-transparent p-3 opacity-0 transition group-hover:opacity-100">
                <p className="text-left text-xs text-white/90">{img.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {selected && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-6 backdrop-blur-sm"
          onClick={() => setSelected(null)}
        >
          <button
            onClick={() => setSelected(null)}
            className="absolute right-6 top-6 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/20"
            aria-label="Tutup"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="max-w-2xl" onClick={(e) => e.stopPropagation()}>
            <img
              src={selected.src}
              alt={selected.caption}
              className="max-h-[75vh] w-full rounded-2xl object-cover"
            />
            <p className="mt-4 text-center text-sm text-white/70">{selected.caption}</p>
          </div>
        </div>
      )}
    </>
  );
}
