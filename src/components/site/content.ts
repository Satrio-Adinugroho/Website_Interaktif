import app from "@/assets/app.jpg.asset.json";
import kelas from "@/assets/kelas.jpg.asset.json";
import ruang from "@/assets/ruang.jpg.asset.json";
import suara from "@/assets/suara.jpg.asset.json";

export const aboutText =
  "Kami percaya memahami tubuh sendiri adalah hak setiap orang. SERA menyatukan edukasi yang mudah dipahami, ruang bertanya yang aman, dan teknologi yang menjaga privasi dalam satu ekosistem — supaya tidak ada lagi pertanyaan yang harus disimpan sendiri.";

export const services = [
  {
    title: "Edukasi Interaktif",
    body: "Materi kesehatan reproduksi yang ringkas dan berbasis sumber tepercaya, disajikan lewat cerita, kuis, dan visual yang mudah dicerna.",
  },
  {
    title: "Pemantauan Siklus",
    body: "Catatan siklus dan gejala harian yang membantu mengenali pola tubuh sendiri, dengan data yang sepenuhnya milik pengguna.",
  },
  {
    title: "Ruang Konsultasi",
    body: "Tempat bertanya secara pribadi kepada pendamping terlatih, tanpa rasa malu dan tanpa penghakiman.",
  },
  {
    title: "Komunitas & Kampanye",
    body: "Kelas, diskusi, dan kampanye bersama sekolah serta komunitas untuk membuka percakapan yang selama ini dianggap tabu.",
  },
  {
    title: "Data & Riset",
    body: "Wawasan anonim yang membantu sekolah dan mitra memahami kebutuhan edukasi di lingkungannya.",
  },
];

export const phases = [
  { title: "Kenali", items: ["Mulai dari pertanyaan sendiri", "Profil dan kebutuhan pribadi", "Tanpa istilah yang rumit"] },
  { title: "Pelajari", items: ["Modul singkat bertahap", "Kuis dan cerita interaktif", "Sumber yang dapat dipercaya"] },
  { title: "Pantau", items: ["Catatan siklus dan gejala", "Pengingat yang lembut", "Privasi sebagai dasar"] },
  { title: "Terhubung", items: ["Pendamping terlatih", "Komunitas yang saling dukung", "Rujukan ke layanan kesehatan"] },
];

export const programs = [
  {
    name: "SERA App",
    tags: ["Aplikasi", "Edukasi"],
    text: "Belajar dan memantau kesehatan reproduksi dari satu aplikasi.",
    image: app.url,
    alt: "Tampilan aplikasi SERA dengan kalender siklus pada dua ponsel",
  },
  {
    name: "Kelas Remaja",
    tags: ["Lokakarya", "Sekolah"],
    text: "Lokakarya kesehatan reproduksi untuk siswa bersama fasilitator.",
    image: kelas.url,
    alt: "Fasilitator memandu kelas kesehatan reproduksi di ruang sekolah",
  },
  {
    name: "Ruang Aman",
    tags: ["Konsultasi", "Pendampingan"],
    text: "Sesi bertanya pribadi bersama pendamping terlatih.",
    image: ruang.url,
    alt: "Pendamping mendengarkan seorang perempuan muda dalam sesi konsultasi",
  },
  {
    name: "Suara SERA",
    tags: ["Kampanye", "Komunitas"],
    text: "Kampanye publik untuk membuka percakapan yang dianggap tabu.",
    image: suara.url,
    alt: "Deretan poster kampanye kesadaran di dinding galeri",
  },
];

export const heroImage = { url: app.url, alt: "Tampilan aplikasi SERA" };

// Placeholder contact — replace with the real address.
export const contactEmail = "halo@sera.example";
