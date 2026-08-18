# XII Rpl 2 — Website Kelas (Frontend Only)

Project frontend lengkap (multi-halaman) untuk website kelas, dibangun dengan
**React + Vite + Tailwind CSS + React Router**. Backend **belum** dibuat —
semua data masih dummy/statis, tinggal disambungkan ke API kamu sendiri
nanti.

## Struktur project

```
xiipa1-app/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── src/
    ├── main.jsx              # entry point + router
    ├── App.jsx                # routing semua halaman
    ├── index.css              # global styles (tailwind)
    ├── components/
    │   ├── Layout.jsx         # wrapper: background, navbar, footer
    │   ├── Navbar.jsx
    │   ├── Footer.jsx
    │   └── UI.jsx              # komponen kecil reusable (SectionHeader, GlassPanel, dst)
    ├── pages/
    │   ├── Home.jsx            # Beranda
    │   ├── ProfilKelas.jsx     # Profil Kelas
    │   ├── Galeri.jsx          # Galeri foto (dengan lightbox)
    │   ├── Siswa.jsx           # Daftar siswa (dengan search)
    │   ├── Kegiatan.jsx        # Kegiatan & pengumuman
    │   └── Kontak.jsx          # Form kontak (UI only, belum kirim ke server)
    └── data/
        └── dummyData.js        # SEMUA data dummy terpusat di sini
```

## Cara menjalankan

```bash
npm install
npm run dev
```

Lalu buka `http://localhost:5173`.

## Build untuk production

```bash
npm run build
```

Hasil build ada di folder `dist/`.

## Menyambungkan ke backend (nanti)

Semua data ada di **satu file**: `src/data/dummyData.js`. Ini sengaja
dipisah supaya proses migrasi ke backend gampang — tinggal ganti import
statis jadi `fetch`/`axios` di tiap halaman.

Contoh migrasi di `src/pages/Siswa.jsx`:

```jsx
// SEKARANG (dummy):
import { STUDENTS } from "../data/dummyData";

// NANTI (dari backend):
const [students, setStudents] = useState([]);
useEffect(() => {
  fetch("/api/students")
    .then((res) => res.json())
    .then(setStudents);
}, []);
```

Bagian lain yang perlu backend nanti:

- **Form Kontak** (`src/pages/Kontak.jsx`) — saat ini `handleSubmit` cuma
  `console.log` data form. Ganti dengan `fetch("/api/contact", { method: "POST", ... })`.
- **Foto siswa & galeri** — saat ini pakai placeholder dari `ui-avatars.com`,
  ganti dengan URL upload asli dari backend/storage kamu.
- **Data kelas** (`CLASS_INFO`, `STATS`, `WALI_KELAS`, dll) — bisa diambil
  dari satu endpoint `/api/class-info` kalau mau.

## Tech stack

- React 18
- Vite
- Tailwind CSS
- React Router v6
- lucide-react (ikon)
