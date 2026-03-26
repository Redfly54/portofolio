export interface Project {
  title: string;
  description: string;
  stack: string[];
  github?: string;
  demo?: string;
  type: "professional" | "personal";
}

export const projects: Project[] = [
  {
    title: "Panjalu",
    description:
      "IT Ticketing System untuk BPS Provinsi Jawa Timur. Memudahkan pengelolaan tiket permasalahan IT di lingkungan instansi, mulai dari pengajuan, tracking, hingga resolusi masalah.",
    stack: ["Laravel", "PHP", "MySQL", "Tailwind CSS"],
    type: "professional",
  },
  {
    title: "Simvest",
    description:
      "Simulasi investasi berbasis AI untuk membantu pengguna mengetahui kesiapan mereka dalam dunia investasi. Menggunakan RAG (Retrieval-Augmented Generation) untuk analisis profil risiko yang personal.",
    stack: ["Next.js", "Gin", "Go", "AI / RAG"],
    github: "https://github.com/Redfly54/simvest",
    type: "personal",
  },
];
