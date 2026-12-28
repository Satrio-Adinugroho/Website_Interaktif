import depan from "@/assets/gelang-depan.jpg.asset.json";
import perspektif from "@/assets/gelang-perspektif.jpg.asset.json";
import render from "@/assets/gelang-render.jpg.asset.json";
import tanganHitam from "@/assets/gelang-tangan-hitam.jpg.asset.json";
import tanganKrem from "@/assets/gelang-tangan-krem.jpg.asset.json";

export const aboutText =
  "SERA adalah ekosistem pemantauan kesehatan perempuan yang mengintegrasikan wearable biosensor, smartwatch, dan aplikasi digital berbasis machine learning. Data hormonal, indikator fisiologis, serta catatan siklus dan gejala dibaca bersama untuk mengenali pola perubahan kesehatan secara lebih menyeluruh dan personal.";

export const disclaimer =
  "SERA adalah sarana pemantauan pendukung, bukan alat diagnosis PMOS. Untuk diagnosis, konsultasikan dengan tenaga kesehatan.";

export const pmosText =
  "Polyendocrine Metabolic Ovarian Syndrome (PMOS), sebelumnya dikenal sebagai PCOS, adalah gangguan hormonal dan metabolik pada perempuan usia reproduktif. Kondisi ini dapat ditandai dengan gangguan siklus menstruasi, masalah kesuburan, hingga jerawat, dan meningkatkan risiko resistensi insulin, diabetes melitus tipe 2, serta obesitas. Perubahannya berbeda pada tiap individu, sehingga pemantauan berkala menjadi penting.";

export const pmosSources = "Teede et al., 2023; Forslund, 2026; WHO, 2026";

export const stats = [
  { value: "74 juta+", text: "perempuan Indonesia berada dalam usia reproduktif 15–49 tahun.", source: "BPS, 2026" },
  { value: "10–13%", text: "perempuan usia reproduktif di dunia diperkirakan mengalami PMOS.", source: "WHO, 2026" },
  { value: "Hingga 70%", text: "kasus PMOS di dunia belum terdiagnosis.", source: "WHO, 2026" },
];

export const components = [
  {
    title: "Wearable Biosensor",
    body: "Dirancang untuk memantau biomarker hormonal secara noninvasif melalui keringat, tanpa perlu mengambil darah.",
  },
  {
    title: "Smartwatch",
    body: "Melengkapi data hormonal dengan indikator fisiologis tubuh agar kondisi kesehatan terbaca lebih menyeluruh.",
  },
  {
    title: "Aplikasi Digital",
    body: "Tempat mencatat siklus menstruasi dan gejala, sekaligus melihat seluruh data kesehatan dalam satu tampilan.",
  },
  {
    title: "Machine Learning",
    body: "Menganalisis gabungan data hormonal, fisiologis, siklus, dan gejala untuk mengenali pola perubahan kesehatan yang personal.",
  },
  {
    title: "Riwayat Pemantauan",
    body: "Menyimpan perjalanan data dari waktu ke waktu sebagai informasi pendukung saat berkonsultasi dengan tenaga kesehatan.",
  },
];

export const phases = [
  { title: "Ukur", items: ["Biomarker lewat keringat", "Indikator fisiologis", "Noninvasif dan berkala"] },
  { title: "Catat", items: ["Siklus menstruasi", "Gejala yang dirasakan", "Langsung di aplikasi"] },
  { title: "Analisis", items: ["Data digabung jadi satu", "Diolah machine learning", "Pola perubahan dikenali"] },
  { title: "Konsultasi", items: ["Riwayat siap ditunjukkan", "Bersama tenaga kesehatan", "Bukan pengganti diagnosis"] },
];

export const deviceViews = [
  {
    name: "Noninvasif",
    tags: ["Keringat"],
    text: "Keringat dapat dikumpulkan tanpa mengambil darah dan mengandung molekul penting untuk pemantauan.",
    image: perspektif.url,
    alt: "Model 3D gelang pintar SERA berwarna hitam dilihat dari sudut miring",
  },
  {
    name: "Multi-indikator",
    tags: ["Fisiologis"],
    text: "Wearable biosensor dapat membaca pH, suhu, dan laju aliran keringat, serta suhu tubuh, denyut nadi, dan gerak.",
    image: depan.url,
    alt: "Model 3D gelang pintar SERA berwarna hitam dilihat dari depan",
  },
  {
    name: "Berkala",
    tags: ["Wearable"],
    text: "Dikenakan di pergelangan tangan untuk memantau perubahan kondisi tubuh dari waktu ke waktu.",
    image: tanganHitam.url,
    alt: "Gelang pintar SERA berwarna hitam terpasang di pergelangan tangan",
  },
  {
    name: "Terhubung",
    tags: ["IoT"],
    text: "Jaringan Internet of Things dan smartphone memungkinkan data diterima pengguna secara real-time.",
    image: tanganKrem.url,
    alt: "Gelang pintar SERA dengan tali krem terpasang di pergelangan tangan",
  },
];

export const heroImage = { url: render.url, alt: "Gelang pintar SERA berwarna hitam" };

export const contactEmail = "sera_smartwatch@gmail.com";
