import { Instagram, Youtube, Sparkles, Mail, Phone, MapPin } from "lucide-react";
import { CLASS_INFO } from "../data/dummyData";

const NAV_LINKS = [
  { label: "Beranda", to: "#beranda" },
  { label: "Profil Kelas", to: "#profil" },
  { label: "Galeri", to: "#galeri" },
  { label: "Siswa", to: "#siswa" },
  { label: "Kegiatan", to: "#kegiatan" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 px-4 py-12 sm:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="mb-3 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-fuchsia-500">
              <Sparkles className="h-4 w-4 text-white" />
            </div>
            <div>
              <p className="text-sm font-semibold">{CLASS_INFO.name}</p>
              <p className="text-[10px] uppercase tracking-wider text-white/40">
                {CLASS_INFO.school}
              </p>
            </div>
          </div>
          <p className="text-sm text-white/50">{CLASS_INFO.tagline}</p>
        </div>

        <div>
          <p className="mb-3 text-sm font-semibold">Navigasi</p>
          <ul className="space-y-2 text-sm text-white/50">
            {NAV_LINKS.map((l) => (
              <li key={l.label}>
                <a href={l.to} className="hover:text-white">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-3 text-sm font-semibold">Hubungi Kami</p>
          <ul className="space-y-3 text-sm text-white/50">
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-violet-300" />
              {CLASS_INFO.email}
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-violet-300" />
              {CLASS_INFO.phone}
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-violet-300" />
              {CLASS_INFO.address}
            </li>
          </ul>
        </div>

        <div>
          <p className="mb-3 text-sm font-semibold">Ikuti Kami</p>
          <div className="flex gap-3">
            <a
              href="#"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 ring-1 ring-white/10 hover:bg-white/10"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <a
              href="#"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 ring-1 ring-white/10 hover:bg-white/10"
            >
              <Youtube className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-7xl flex-col items-center justify-between gap-2 border-t border-white/5 pt-6 text-xs text-white/30 sm:flex-row">
        <p>© 2026 {CLASS_INFO.name} {CLASS_INFO.school}. All rights reserved.</p>
        <p>Made with 💜 by {CLASS_INFO.name}</p>
      </div>
    </footer>
  );
}
