/**
 * ============================================================================
 *  DUMMY DATA — Frontend only, no backend yet
 * ============================================================================
 *  Semua data website ini masih statis/dummy dan dikumpulkan di SATU FILE ini
 *  supaya gampang disambungkan ke backend nanti.
 *
 *  Saat backend sudah siap, pola migrasinya biasanya:
 *
 *    // sebelum (sekarang):
 *    import { STUDENTS } from "../data/dummyData";
 *
 *    // sesudah (nanti):
 *    const [students, setStudents] = useState([]);
 *    useEffect(() => {
 *      fetch("/api/students").then(r => r.json()).then(setStudents);
 *    }, []);
 *
 *  Struktur/shape tiap object di bawah ini sudah didesain supaya bisa langsung
 *  dipetakan ke response API — tinggal sesuaikan nama field kalau perlu.
 * ============================================================================
 */

export const CLASS_INFO = {
  name: "XII Rpl 2",
  school: "SMK Negeri 7 Bandar Lampung",
  tagline: "Bersama, belajar, berkembang, dan mengukir prestasi untuk masa depan.",
  motto: "Kebersamaan adalah awal, kemajuan adalah tujuan, keberhasilan adalah milik kita bersama.",
  address: "Jl. Merdeka No. 1, Bandung",
  email: "XIIRpl2@smkn7bdl.sch.id",
  phone: "(022) 1234567",
  instagram: "@erpeelas",
  heroImage:
    "https://ui-avatars.com/api/?name=XII+Rpl+2&background=2e1065&color=fff&size=600",
};

export const STATS = [
  { key: "students", label: "Siswa", value: 32 },
  { key: "activities", label: "Kegiatan", value: 15 },
  { key: "achievements", label: "Prestasi", value: 8 },
];

export const WALI_KELAS = {
  name: "Dra. Ratna Kusumawati, M.Pd.",
  subject: "Wali Kelas / Guru Matematika",
  photo:
    "https://ui-avatars.com/api/?name=Ratna+Kusumawati&background=6d28d9&color=fff&size=256",
  quote:
    "Setiap anak punya potensi luar biasa, tugas kita hanya membantu mereka menemukannya.",
};

export const STRUKTUR_KELAS = [
  { role: "Ketua Kelas", name: "Andi Pratama", group: "leadership" },
  { role: "Wakil Ketua", name: "Siti Aisyah", group: "leadership" },
  { role: "Sekretaris", name: "Dewi Lestari", group: "administration" },
  { role: "Bendahara", name: "Budi Santoso", group: "administration" },
  { role: "Keamanan 1", name: "Rizky Maulana", group: "security" },
  { role: "Keamanan 2", name: "Nabila Putri", group: "security" },
  { role: "Pengembang Website", name: "Fajar Ramadhan", group: "development" },
];

export const VISI_MISI = {
  visi:
    "Menjadi kelas yang unggul dalam prestasi akademik, kompak dalam kebersamaan, dan berkarakter untuk masa depan.",
  misi: [
    "Membangun budaya belajar yang aktif dan kolaboratif.",
    "Menjunjung tinggi kejujuran, disiplin, dan rasa hormat antar anggota kelas.",
    "Aktif berpartisipasi dalam kegiatan akademik maupun non-akademik.",
    "Saling mendukung untuk mencapai potensi terbaik masing-masing.",
  ],
};

export const STUDENTS = [
  {
    id: 1,
    name: "Andi Pratama",
    ig: "@andiprtm_",
    role: "Ketua Kelas",
    photo: "https://ui-avatars.com/api/?name=Andi+Pratama&background=6d28d9&color=fff&size=256",
  },
  {
    id: 2,
    name: "Siti Aisyah",
    ig: "@siti_aisyahh",
    role: "Wakil Ketua",
    photo: "https://ui-avatars.com/api/?name=Siti+Aisyah&background=7c3aed&color=fff&size=256",
  },
  {
    id: 3,
    name: "Budi Santoso",
    ig: "@budisantoso_",
    role: "Bendahara",
    photo: "https://ui-avatars.com/api/?name=Budi+Santoso&background=5b21b6&color=fff&size=256",
  },
  {
    id: 4,
    name: "Dewi Lestari",
    ig: "@dewilestariii",
    role: "Sekretaris",
    photo: "https://ui-avatars.com/api/?name=Dewi+Lestari&background=8b5cf6&color=fff&size=256",
  },
  {
    id: 5,
    name: "Rizky Maulana",
    ig: "@rizky.maulana",
    role: "Anggota",
    photo: "https://ui-avatars.com/api/?name=Rizky+Maulana&background=6d28d9&color=fff&size=256",
  },
  {
    id: 6,
    name: "Nabila Putri",
    ig: "@nabila.ptr",
    role: "Anggota",
    photo: "https://ui-avatars.com/api/?name=Nabila+Putri&background=4c1d95&color=fff&size=256",
  },
  {
    id: 7,
    name: "Fajar Ramadhan",
    ig: "@fajarrmdhn",
    role: "Anggota",
    photo: "https://ui-avatars.com/api/?name=Fajar+Ramadhan&background=6d28d9&color=fff&size=256",
  },
  {
    id: 8,
    name: "Salsabila Zahra",
    ig: "@salsabilazhr",
    role: "Anggota",
    photo: "https://ui-avatars.com/api/?name=Salsabila+Zahra&background=7c3aed&color=fff&size=256",
  },
];

export const GALLERY_IMAGES = [
  { id: 1, src: "https://ui-avatars.com/api/?name=Foto+1&background=312e81&color=fff&size=400", caption: "Foto angkatan di lapangan" },
  { id: 2, src: "https://ui-avatars.com/api/?name=Foto+2&background=3730a3&color=fff&size=400", caption: "Suasana kelas" },
  { id: 3, src: "https://ui-avatars.com/api/?name=Foto+3&background=4338ca&color=fff&size=400", caption: "Tim futsal kelas" },
  { id: 4, src: "https://ui-avatars.com/api/?name=Foto+4&background=4f46e5&color=fff&size=400", caption: "Class meeting" },
  { id: 5, src: "https://ui-avatars.com/api/?name=Foto+5&background=581c87&color=fff&size=400", caption: "Study tour 2024" },
  { id: 6, src: "https://ui-avatars.com/api/?name=Foto+6&background=6b21a8&color=fff&size=400", caption: "Bakti sosial" },
  { id: 7, src: "https://ui-avatars.com/api/?name=Foto+7&background=7e22ce&color=fff&size=400", caption: "Perayaan HUT sekolah" },
  { id: 8, src: "https://ui-avatars.com/api/?name=Foto+8&background=6d28d9&color=fff&size=400", caption: "Lomba antar kelas" },
];

export const ACTIVITIES = [
  {
    id: 1,
    title: "Study Tour 2024",
    date: "2024-05-20",
    description: "Kunjungan edukatif ke Bandung dan sekitarnya bersama seluruh siswa kelas.",
    image: "https://ui-avatars.com/api/?name=Study+Tour&background=4c1d95&color=fff&size=400",
  },
  {
    id: 2,
    title: "Class Meeting",
    date: "2024-05-10",
    description: "Turnamen olahraga antar kelas sebagai ajang mempererat kebersamaan.",
    image: "https://ui-avatars.com/api/?name=Class+Meeting&background=5b21b6&color=fff&size=400",
  },
  {
    id: 3,
    title: "Bakti Sosial",
    date: "2024-04-28",
    description: "Kegiatan sosial membantu masyarakat sekitar sekolah.",
    image: "https://ui-avatars.com/api/?name=Bakti+Sosial&background=6d28d9&color=fff&size=400",
  },
];

export const ANNOUNCEMENTS = [
  { id: 1, title: "Ujian Akhir Semester Genap", date: "2024-06-10", endDate: "2024-06-18" },
  { id: 2, title: "Libur Semester", date: "2024-06-24", endDate: "2024-07-07" },
  { id: 3, title: "Pembagian Rapor", date: "2024-06-20" },
];

export const ACHIEVEMENTS = [
  { id: 1, title: "Juara 1 Lomba Cerdas Cermat Kabupaten", year: "2024" },
  { id: 2, title: "Juara 2 Futsal Antar SMA se-Kota Bandung", year: "2024" },
  { id: 3, title: "Juara 1 Debat Bahasa Inggris", year: "2023" },
];
