import { withBasePath } from "@/lib/utils";

export type Lang = "id" | "en";

export type ProjectCategory = "fullstack" | "company-profile";

export interface FeaturedProject {
  id: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  image: string;
  stack: string[];
  year: string;
  status: Record<Lang, string>;
  role: Record<Lang, string>;
  summary: Record<Lang, string>;
  challenge: Record<Lang, string>;
  solution: Record<Lang, string>;
  features: Record<Lang, string[]>;
}

export interface OtherWork {
  id: string;
  title: string;
  context: string;
  year: string;
  image?: string;
  metrics?: { value: string; label: Record<Lang, string> }[];
  description: Record<Lang, string>;
  tags: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: Record<Lang, string>;
  type: Record<Lang, string>;
  highlights: Record<Lang, string[]>;
  tags: string[];
}

export interface SkillGroup {
  id: string;
  iconKey: "code" | "database" | "server" | "wrench";
  title: Record<Lang, string>;
  subtitle: Record<Lang, string>;
  items: string[];
}

export const UI_COPY = {
  nav: {
    about: { id: "Tentang", en: "About" },
    projects: { id: "Proyek", en: "Projects" },
    experience: { id: "Pengalaman", en: "Experience" },
    skills: { id: "Keahlian", en: "Skills" },
    contact: { id: "Kontak", en: "Contact" },
    commandHint: { id: "Cari cepat", en: "Quick menu" },
  },
  hero: {
    greeting: {
      id: "Halo, saya",
      en: "Hi, I'm",
    },
    availability: {
      id: "Tersedia untuk Full-time & Freelance",
      en: "Available for Full-time & Freelance",
    },
    roleBadge: {
      id: "IT Engineer & Fullstack Web Developer",
      en: "IT Engineer & Fullstack Web Developer",
    },
    headlinePrefix: {
      id: "Menjembatani operasional IT nyata dengan",
      en: "Bridging real-world IT operations with",
    },
    headlineAccent: {
      id: "aplikasi web yang rapi & berdampak.",
      en: "clean, high-impact web applications.",
    },
    description: {
      id: "Lulusan S1 Teknik Informatika (IPK 3.49) yang menjembatani operasional IT, ERP & SQL Server di lapangan dengan pengembangan aplikasi web yang rapi dan berdampak menggunakan Laravel, React, dan Next.js.",
      en: "Computer Science graduate (GPA 3.49) bridging real-world IT, ERP & SQL Server operations with clean, high-impact web applications built using Laravel, React, and Next.js.",
    },
    ctaProjects: { id: "Lihat Proyek", en: "View Projects" },
    ctaCv: { id: "Unduh CV", en: "Download CV" },
    copyEmail: { id: "Salin Email", en: "Copy Email" },
    emailCopied: {
      id: "Email disalin ke clipboard!",
      en: "Email copied to clipboard!",
    },
    cvMissing: {
      id: "File CV belum diunggah ke public/cv/. Kamu bisa hubungi via email dulu.",
      en: "CV file isn't uploaded to public/cv/ yet. Feel free to reach out via email.",
    },
    photoSlotBadge: {
      id: "Siap berkarya & berkolaborasi",
      en: "Ready to build & collaborate",
    },
    floatingBadgeTop: {
      id: "Hybrid: IT Ops + Fullstack",
      en: "Hybrid: IT Ops + Fullstack",
    },
    floatingBadgeBottom: {
      id: "Laravel 12 • React • Next.js",
      en: "Laravel 12 • React • Next.js",
    },
  },
  about: {
    eyebrow: { id: "Tentang Saya", en: "About Me" },
    title: {
      id: "Latar belakang IT operasional yang terjun langsung membangun sistem web.",
      en: "Hands-on IT operations backed by fullstack web development.",
    },
    paragraph1: {
      id: "Saya lulusan S1 Teknik Informatika Universitas Buana Perjuangan Karawang (IPK 3.49) dengan pengalaman sebagai IT Support dan IT Engineer Support. Sehari-hari saya terbiasa menangani troubleshooting perangkat & jaringan, pengelolaan infrastruktur IT, sistem POS, hingga dukungan operasional dan implementasi ERP di SQL Server.",
      en: "I'm a Computer Science graduate from Universitas Buana Perjuangan Karawang (GPA 3.49) with hands-on experience as an IT Support and IT Engineer Support. My day-to-day work spans hardware & network troubleshooting, IT infrastructure, POS operations, and SQL Server ERP support and implementation.",
    },
    paragraph2: {
      id: "Selain operasional IT, saya aktif mengembangkan aplikasi web—mulai dari sistem helpdesk & aset internal perusahaan sampai website company profile untuk bisnis. Fokus saya sederhana: membangun sistem yang rapi, ringan, dan benar-benar membantu pekerjaan pengguna di lapangan.",
      en: "Beyond IT operations, I actively build web applications—from internal enterprise helpdesk and asset systems to clean company profile websites. My goal is simple: build reliable, uncluttered software that genuinely makes people's daily work easier.",
    },
    focusAreas: [
      {
        title: { id: "Fullstack Web Development", en: "Fullstack Web Development" },
        desc: {
          id: "Membangun aplikasi web internal, dashboard operasional, dan website company profile dengan Laravel, React, Next.js, & Tailwind CSS.",
          en: "Building internal business web apps, operational dashboards, and company profile sites with Laravel, React, Next.js, & Tailwind CSS.",
        },
      },
      {
        title: { id: "IT Engineer & ERP Support", en: "IT Engineering & ERP Support" },
        desc: {
          id: "Pemeliharaan infrastruktur IT, penelusuran data SQL Server (SSMS), operasional HRIS/POS, serta pendampingan implementasi ERP lintas departemen.",
          en: "IT infrastructure maintenance, SQL Server (SSMS) data troubleshooting, HRIS/POS operations, and cross-department ERP rollouts.",
        },
      },
    ],
    metrics: [
      { value: "3.49", label: { id: "IPK S1 Informatika", en: "CS GPA / 4.00" } },
      { value: "4+", label: { id: "Sistem Web Dibangun", en: "Web Systems Built" } },
      { value: "ERP & SQL", label: { id: "Pengalaman Industri", en: "Industry Experience" } },
      { value: "JLPT N5", label: { id: "Bahasa Jepang", en: "Japanese Certified" } },
    ],
  },
  projects: {
    eyebrow: { id: "Karya Pilihan", en: "Featured Work" },
    title: {
      id: "Proyek yang dirancang untuk menyelesaikan masalah nyata.",
      en: "Projects engineered to solve real-world workflows.",
    },
    subtitle: {
      id: "Klik salah satu proyek untuk melihat studi kasus, tantangan teknis, fitur utama, dan pratinjau layar penuh.",
      en: "Select any project to explore the case study, technical challenges, key features, and full-screen preview.",
    },
    filters: {
      all: { id: "Semua", en: "All" },
      fullstack: { id: "Aplikasi Fullstack", en: "Fullstack App" },
      "company-profile": { id: "Company Profile", en: "Company Profile" },
    },
    viewCaseStudy: { id: "Lihat Studi Kasus", en: "View Case Study" },
    otherTitle: { id: "Riset & Skripsi", en: "Research & Thesis" },
    otherSubtitle: {
      id: "Riset Computer Vision S1 Teknik Informatika.",
      en: "Undergraduate Computer Vision research.",
    },
    modal: {
      challenge: { id: "Tantangan", en: "Challenge" },
      solution: { id: "Solusi", en: "Solution" },
      features: { id: "Fitur Utama", en: "Key Features" },
      stack: { id: "Tech Stack", en: "Tech Stack" },
      role: { id: "Peran", en: "Role" },
      status: { id: "Status", en: "Status" },
      zoomHint: { id: "Klik gambar untuk perbesar", en: "Click image to zoom" },
      requestDemo: { id: "Minta Demo via Email", en: "Request Demo via Email" },
      askLinkedIn: { id: "Tanya via LinkedIn", en: "Message on LinkedIn" },
      privateNote: {
        id: "Aplikasi internal / belum dipublikasikan secara terbuka. Walkthrough & demo tersedia berdasarkan permintaan.",
        en: "Internal / private deployment. Live walkthrough & demo available upon request.",
      },
    },
  },
  experience: {
    eyebrow: { id: "Rekam Jejak", en: "Track Record" },
    title: {
      id: "Pengalaman Kerja & Latar Belakang",
      en: "Work Experience & Background",
    },
    subtitle: {
      id: "Perjalanan karier di bidang IT Engineering, dukungan sistem ERP/POS, dan pengembangan aplikasi web.",
      en: "Career progression across IT Engineering, ERP/POS operations, and web application development.",
    },
    educationTitle: { id: "Pendidikan", en: "Education" },
    certTitle: { id: "Sertifikasi", en: "Certifications" },
    orgTitle: { id: "Organisasi & Bahasa", en: "Organization & Languages" },
  },
  skills: {
    eyebrow: { id: "Kemampuan Teknis", en: "Technical Stack" },
    title: {
      id: "Kombinasi skill Web Development & IT Operations.",
      en: "A balanced blend of Web Development & IT Operations.",
    },
    subtitle: {
      id: "Teknologi dan alat kerja yang saya gunakan sehari-hari untuk membangun serta menjaga keandalan sistem.",
      en: "Technologies and operational tools I use daily to build and maintain reliable systems.",
    },
  },
  contact: {
    eyebrow: { id: "Mari Terhubung", en: "Get in Touch" },
    title: {
      id: "Tertarik berkolaborasi atau merekrut?",
      en: "Interested in working together or hiring?",
    },
    subtitle: {
      id: "Baik untuk posisi Full-time (IT Engineer / Fullstack Web Developer) maupun pembuatan website & sistem internal, silakan langsung hubungi lewat kanal di bawah ini.",
      en: "Whether for a full-time role (IT Engineer / Fullstack Web Developer) or a custom web & internal system project, feel free to reach out directly via the buttons below.",
    },
    sendEmail: { id: "Kirim Email", en: "Send Email" },
    copyEmail: { id: "Salin Email", en: "Copy Email" },
    openGithub: { id: "GitHub", en: "GitHub" },
    openLinkedin: { id: "LinkedIn", en: "LinkedIn" },
    downloadCv: { id: "Unduh CV (PDF)", en: "Download CV (PDF)" },
  },
  footer: {
    builtWith: {
      id: "Dirancang & dibangun oleh Bintang Adhiyaksa Maulana",
      en: "Designed & built by Bintang Adhiyaksa Maulana",
    },
    backToTop: { id: "Kembali ke atas", en: "Back to top" },
    shortcutHint: {
      id: "Tekan Ctrl + K untuk navigasi cepat",
      en: "Press Ctrl + K for quick navigation",
    },
  },
  palette: {
    placeholder: {
      id: "Ketik perintah, section, atau nama proyek...",
      en: "Type a command, section, or project name...",
    },
    empty: {
      id: "Tidak ada hasil yang cocok.",
      en: "No matching results found.",
    },
    groups: {
      navigation: { id: "Navigasi", en: "Navigation" },
      projects: { id: "Studi Kasus Proyek", en: "Project Case Studies" },
      actions: { id: "Aksi Cepat", en: "Quick Actions" },
    },
  },
} as const;

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: "taskflow",
    title: "TaskFlow",
    subtitle: "Task Management System",
    category: "fullstack",
    image: withBasePath("/images/projects/taskflow.jpg"),
    stack: ["Laravel 12", "Tailwind CSS", "Alpine.js", "PostgreSQL"],
    year: "2026",
    status: {
      id: "Aplikasi Web • Fullstack",
      en: "Web Application • Fullstack",
    },
    role: {
      id: "Fullstack Web Developer",
      en: "Fullstack Web Developer",
    },
    summary: {
      id: "Sistem manajemen tugas multi-tim dengan pelacakan progres, bukti kerja (proof of work), alur approval, dan analitik KPI.",
      en: "Multi-team task management platform featuring progress tracking, proof-of-work verification, approval workflows, and KPI analytics.",
    },
    challenge: {
      id: "Koordinasi tugas lintas divisi (Engineering, Operations, Design, Marketing, Finance) sering tercecer di chat tanpa indikator prioritas, bukti penyelesaian, dan pengukuran KPI yang jelas.",
      en: "Cross-department task coordination across Engineering, Operations, Design, Marketing, and Finance was scattered without clear priority tracking, proof-of-work validation, or KPI visibility.",
    },
    solution: {
      id: "Membangun dashboard terpusat berbasis Laravel 12 dan PostgreSQL yang dilengkapi checklist terstruktur, alur persetujuan (waiting approval), SLA tracking, serta kalkulasi skor KPI otomatis.",
      en: "Built a centralized Laravel 12 and PostgreSQL workspace featuring structured checklists, approval queues, SLA completion tracking, and automated KPI scoring.",
    },
    features: {
      id: [
        "Dashboard ringkasan real-time: Total Tasks, Waiting Approval, SLA Completion Rate, dan KPI Score",
        "Kartu tugas multi-departemen dengan badge prioritas (Urgent, High, Medium) & progress checklist",
        "Modul Approvals & Calendar untuk memantau tenggat waktu dan validasi bukti kerja",
        "Laporan KPI terukur untuk evaluasi performa tim secara objektif",
      ],
      en: [
        "Real-time executive metrics: Total Tasks, Waiting Approval, SLA Completion Rate, and KPI Score",
        "Multi-department task cards with priority badges (Urgent, High, Medium) & checklist progress",
        "Dedicated Approvals & Calendar views for deadline monitoring and proof-of-work sign-off",
        "Structured KPI Reports for objective team performance tracking",
      ],
    },
  },
  {
    id: "tickera",
    title: "Tickera",
    subtitle: "Enterprise IT Service Desk",
    category: "fullstack",
    image: withBasePath("/images/projects/tickera.jpg"),
    stack: ["Laravel 12", "Tailwind CSS", "PostgreSQL"],
    year: "2026",
    status: {
      id: "Sistem Internal • Fullstack v2.0",
      en: "Internal System • Fullstack v2.0",
    },
    role: {
      id: "IT Engineer & Fullstack Developer",
      en: "IT Engineer & Fullstack Developer",
    },
    summary: {
      id: "Satu platform terpadu untuk tiket helpdesk SLA, inventaris aset & multi-gudang, cetak BAST otomatis, riwayat servis sparepart, brankas password AES-256, hingga laporan analitik 4 tab.",
      en: "Unified enterprise IT platform for SLA helpdesk ticketing, multi-warehouse asset inventory, automated BAST handover PDFs, sparepart service logs, AES-256 password vault, and 4-tab analytics.",
    },
    challenge: {
      id: "Penanganan kendala IT lintas departemen, pelacakan stok cadangan multi-gudang, serah terima aset (BAST), riwayat biaya servis, dan penyimpanan kredensial sistem sebelumnya terpisah dan rawan tidak sinkron.",
      en: "Managing cross-department IT tickets, multi-warehouse spare inventory, asset handover documents (BAST), repair costs, and sensitive credentials across disconnected sheets created operational risk.",
    },
    solution: {
      id: "Mengembangkan Tickera v2.0 berbasis Laravel 12 & PostgreSQL sebagai pusat komando operasional IT dengan alur tiket 4 tahap, mutasi gudang & BAST PDF otomatis, brankas AES-256, serta laporan ekspor CSV/PDF.",
      en: "Engineered Tickera v2.0 with Laravel 12 & PostgreSQL as a single IT command center featuring 4-stage SLA tickets, warehouse stock & automated BAST PDFs, AES-256 credential vault, and CSV/PDF reporting.",
    },
    features: {
      id: [
        "Helpdesk & SLA: Alur tiket 4 tahap, diskusi real-time, & auto-link perangkat pelapor",
        "Gudang & BAST Otomatis: Stok cadangan multi-gudang per rak, mutasi aset, & cetak PDF BAST siap tanda tangan",
        "Servis & Biaya Part: Pencatatan perbaikan internal/vendor beserta histori komponen & nota",
        "Brankas Password AES-256 & Laporan Analitik 4 Tab dengan ekspor CSV/PDF (79 automated tests passed)",
      ],
      en: [
        "Helpdesk & SLA: 4-stage ticket workflow, real-time discussion, & reporter device auto-linking",
        "Warehouse & Automated BAST: Multi-location spare stock tracking, asset transfers, & sign-ready PDF handovers",
        "Service & Sparepart Cost Logs: Internal/vendor repair history with component replacements & receipts",
        "AES-256 Password Vault & 4-Tab Operational Analytics with CSV/PDF export (79 automated tests passed)",
      ],
    },
  },
  {
    id: "okaneku",
    title: "Okaneku",
    subtitle: "Personal Wealth Management",
    category: "fullstack",
    image: withBasePath("/images/projects/okaneku.jpg"),
    stack: ["React", "Tailwind CSS"],
    year: "2025",
    status: {
      id: "Proyek Pribadi • Web App",
      en: "Personal Project • Web App",
    },
    role: {
      id: "Frontend & Product Developer",
      en: "Frontend & Product Developer",
    },
    summary: {
      id: "Aplikasi pengelolaan keuangan pribadi yang rapi dengan pemantauan multi-dompet, anggaran, tabungan, tagihan, utang-piutang, serta mode terang/gelap dan sensor saldo.",
      en: "Clean personal finance web app featuring multi-wallet tracking, budgets, savings, bill reminders, debt tracking, light/dark themes, and a balance privacy sensor.",
    },
    challenge: {
      id: "Banyak aplikasi pencatat keuangan terasa penuh sesak atau kurang nyaman dipakai di tempat umum karena nominal saldo langsung terlihat jelas.",
      en: "Many personal finance apps feel cluttered or lack privacy controls when checking balances in public spaces.",
    },
    solution: {
      id: "Merancang antarmuka modern berbasis React dan Tailwind CSS yang memisahkan ringkasan saldo, kartu rekening/dompet berwarna, arus kas 7 hari, serta fitur sensor saldo sekali klik.",
      en: "Designed a streamlined React and Tailwind CSS interface combining net balance summaries, color-coded wallet cards, 7-day cashflow snapshots, and one-click balance masking.",
    },
    features: {
      id: [
        "Dashboard saldo aktif dengan ringkasan pemasukan, pengeluaran, dan arus kas bersih",
        "Manajemen multi-rekening & dompet digital beserta pengingat tagihan jatuh tempo",
        "Modul Anggaran, Tabungan, Utang-Piutang, dan Laporan Keuangan bulanan",
        "Dukungan Mode Terang & Gelap serta Mode Sensor Saldo untuk privasi ekstra",
      ],
      en: [
        "Active balance overview with income, expense, and net cashflow summary",
        "Multi-bank & e-wallet card management with upcoming bill reminders",
        "Dedicated Budgets, Savings, Debt/Receivable, and Monthly Report modules",
        "Light & Dark mode support plus one-click Balance Privacy Sensor",
      ],
    },
  },
  {
    id: "soto-kantin-bb",
    title: "Soto Kantin B&B",
    subtitle: "Website Company Profile",
    category: "company-profile",
    image: withBasePath("/images/projects/soto-kantin-bb.jpg"),
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    year: "2025",
    status: {
      id: "Proyek Klien • Company Profile",
      en: "Client Showcase • Company Profile",
    },
    role: {
      id: "Web Designer & Frontend Developer",
      en: "Web Designer & Frontend Developer",
    },
    summary: {
      id: "Website company profile F&B yang hangat, responsif, dan SEO-friendly untuk menampilkan cerita brand, menu unggulan, serta akses pemesanan online.",
      en: "Warm, responsive, and SEO-friendly F&B company profile website showcasing brand story, signature menu items, and direct online ordering channels.",
    },
    challenge: {
      id: "Bisnis kuliner lokal membutuhkan kehadiran digital profesional yang mampu meyakinkan pelanggan baru sekaligus mengarahkan mereka langsung ke platform pesan-antar.",
      en: "A local culinary brand needed a credible digital storefront that highlights food quality and converts visitors directly to delivery platforms.",
    },
    solution: {
      id: "Membangun website ringan menggunakan Next.js, TypeScript, dan Tailwind CSS dengan tata letak editorial kuliner, sorotan menu best seller, dan CTA terintegrasi ke GoFood, GrabFood, ShopeeFood, serta WhatsApp.",
      en: "Built a fast Next.js, TypeScript, and Tailwind CSS website featuring appetizing menu cards, brand storytelling, and direct order links to GoFood, GrabFood, ShopeeFood, and WhatsApp.",
    },
    features: {
      id: [
        "Desain responsif yang optimal di layar desktop maupun smartphone pelanggan",
        "Showcase Menu Best Seller lengkap dengan rating, harga, dan deskripsi autentik",
        "Integrasi tombol pemesanan cepat ke GoFood, GrabFood, ShopeeFood, dan WhatsApp",
        "Struktur Next.js yang ringan, cepat dimuat, dan ramah SEO lokal",
      ],
      en: [
        "Responsive layout optimized for both desktop visitors and mobile customers",
        "Best-seller menu showcase with ratings, pricing, and clear descriptions",
        "Seamless ordering links to GoFood, GrabFood, ShopeeFood, and WhatsApp",
        "Fast, lightweight Next.js architecture tuned for local SEO",
      ],
    },
  },
];

export const OTHER_WORKS: OtherWork[] = [
  {
    id: "apd-yolov11",
    title: "Deteksi Kelengkapan APD Pengelasan",
    context: "Skripsi S1 Teknik Informatika",
    year: "2025",
    image: withBasePath("/images/projects/skripsi-apd-yolov11.jpg"),
    metrics: [
      { value: "YOLOv11", label: { id: "Arsitektur", en: "Architecture" } },
      { value: "100", label: { id: "Epoch", en: "Epochs" } },
      { value: "4 Kelas", label: { id: "Kelas Deteksi", en: "Detection Classes" } },
      { value: "≈97%", label: { id: "mAP50", en: "mAP50" } },
    ],
    description: {
      id: "Riset Computer Vision untuk mendeteksi kelengkapan Alat Pelindung Diri (kacamata & sarung tangan) siswa praktikum pengelasan menggunakan arsitektur YOLOv11 dan MobileNetV2 dengan akurasi mAP50 mencapai ≈97%.",
      en: "Undergraduate Computer Vision research detecting Personal Protective Equipment (welding goggles & gloves) compliance using YOLOv11 and MobileNetV2, achieving ≈97% mAP50 across 4 detection classes.",
    },
    tags: ["YOLOv11", "MobileNetV2", "Object Detection", "K3 Pengelasan"],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "ericon",
    role: "IT Engineer Support",
    company: "PT Ericon BHG Rekacipta Beton",
    period: {
      id: "September 2026 – Sekarang",
      en: "September 2026 – Present",
    },
    type: {
      id: "Full-time • Manufaktur",
      en: "Full-time • Manufacturing",
    },
    highlights: {
      id: [
        "Memelihara dan melakukan troubleshooting infrastruktur IT perusahaan (komputer, printer, jaringan, server) serta memberikan dukungan teknis kepada pengguna di seluruh departemen.",
        "Menangani keluhan ERP existing, termasuk masalah sinkronisasi data dan data yang tidak terhapus akibat mekanisme soft delete, dengan penelusuran dan penyesuaian data langsung pada SQL Server melalui SSMS.",
        "Mendampingi vendor dalam pengembangan dan implementasi ERP baru, mulai dari tahap awal hingga persiapan penerapan sistem.",
        "Berkoordinasi dengan PIC lintas departemen untuk mengumpulkan kebutuhan, data, dan alur kerja, serta menyiapkan data dan skenario pengujian bersama vendor.",
        "Mengelola dan memberikan dukungan operasional sistem HRIS yang digunakan untuk administrasi karyawan, meliputi data karyawan, absensi, cuti, lembur, jadwal kerja, payroll, dan kasbon.",
        "Mengembangkan sistem IT Support Management berbasis web (IT Ticketing dan IT Asset Management) untuk pengelolaan aset dan penanganan kendala IT, dengan IT Ticketing yang sudah digunakan.",
        "Menangani gangguan pada server ERP dan email perusahaan agar dapat kembali digunakan untuk operasional.",
      ],
      en: [
        "Maintained and troubleshot company IT infrastructure (computers, printers, networks, servers) while providing technical support to users across all departments.",
        "Resolved existing ERP issues, including data synchronization problems and unremoved records caused by soft-delete mechanisms, by tracing and adjusting data directly in SQL Server via SSMS.",
        "Assisted vendors in developing and implementing a new ERP system from initial planning through deployment readiness.",
        "Coordinated with cross-department PICs to gather requirements, data, and workflows, as well as preparing test data and UAT scenarios with the vendor.",
        "Managed and provided operational support for the company HRIS covering employee records, attendance, leave, overtime, work schedules, payroll, and salary advances.",
        "Developed a web-based IT Support Management system (IT Ticketing and IT Asset Management) for asset tracking and IT incident handling, with IT Ticketing already in active use.",
        "Resolved outages on the ERP server and corporate email systems to restore daily business operations.",
      ],
    },
    tags: ["SQL Server / SSMS", "ERP Support", "HRIS", "Laravel 12", "Infrastructure"],
  },
  {
    id: "tasma",
    role: "Staf IT",
    company: "PT Tasma Ritelindo Jaya",
    period: {
      id: "Maret 2026 – Agustus 2026",
      en: "March 2026 – August 2026",
    },
    type: {
      id: "Full-time • Ritel",
      en: "Full-time • Retail",
    },
    highlights: {
      id: [
        "Mengembangkan Inventra, sistem web internal untuk pencatatan dan pelacakan aset IT perusahaan secara digital.",
        "Mendukung implementasi & pemeliharaan sistem pembayaran digital (QRIS dan Midtrans), termasuk pengujian, pelatihan user, dan koordinasi mitra bank.",
        "Melakukan troubleshooting komputer, CCTV, dan printer secara berkala di kantor dan toko, serta backup server dan email perusahaan.",
        "Mengelola sistem POS toko (Race): manajemen SKU, barcode, pembaruan harga, penambahan produk, absensi, dan pendaftaran toko baru.",
        "Mengoperasikan vending machine (input produk, harga, materi promo, penarikan data sales, serta koordinasi vendor).",
        "Mengelola data sales toko, mengawal stock opname (SO) gudang, dan melakukan rekonsiliasi serta revisi harga Purchase Order (PO).",
      ],
      en: [
        "Built Inventra, an internal web system for digital IT asset logging and tracking to minimize manual errors.",
        "Supported digital payment integrations (QRIS and Midtrans), including system testing, user training, and banking partner coordination.",
        "Performed routine PC, CCTV, and printer troubleshooting across offices and retail stores alongside server backups and corporate email.",
        "Managed store POS systems (Race): SKU management, barcodes, price updates, attendance, and new store onboarding.",
        "Operated retail vending machines covering product/pricing setup, promo assets, sales extraction, and vendor coordination.",
        "Managed store sales data, oversaw warehouse stock opname (SO), and handled Purchase Order (PO) price reconciliation.",
      ],
    },
    tags: ["Inventra Web", "QRIS & Midtrans", "POS (Race)", "Backup & Network", "Stock Opname"],
  },
  {
    id: "lab-indonesia",
    role: "Staf Admin",
    company: "SMP–SMK Plus Laboratorium Indonesia",
    period: {
      id: "Agustus 2023 – Februari 2024",
      en: "August 2023 – February 2024",
    },
    type: {
      id: "Pendidikan",
      en: "Education",
    },
    highlights: {
      id: [
        "Mengembangkan website company profile sekolah untuk meningkatkan visibilitas informasi dan publikasi sekolah.",
        "Merancang dan mengimplementasikan sistem E-Voting pemilihan OSIS agar proses pemilu lebih transparan, cepat, dan efisien.",
        "Memberikan dukungan teknis harian kepada staf dan pengajar serta pemeliharaan rutin perangkat komputer sekolah.",
        "Menginput, memvalidasi, dan mengarsipkan data administrasi kepegawaian, kesiswaan, dan laporan berkala.",
      ],
      en: [
        "Developed the school's official company profile website to improve public information access and visibility.",
        "Designed and deployed an E-Voting system for OSIS student elections, making voting transparent and efficient.",
        "Provided daily technical support for teachers and staff alongside routine computer lab maintenance.",
        "Managed, validated, and archived staff/student administrative records and periodic institutional reports.",
      ],
    },
    tags: ["Company Profile", "E-Voting System", "IT Support", "Administration"],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "web-dev",
    iconKey: "code",
    title: { id: "Web Development", en: "Web Development" },
    subtitle: {
      id: "Membangun antarmuka responsif hingga sistem backend terstruktur",
      en: "Building responsive interfaces and structured backend systems",
    },
    items: [
      "PHP",
      "Laravel 12",
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Alpine.js",
      "HTML & CSS",
    ],
  },
  {
    id: "db-erp",
    iconKey: "database",
    title: { id: "Database & ERP", en: "Database & ERP" },
    subtitle: {
      id: "Pengelolaan data transaksi, relasi tabel, dan alur bisnis",
      en: "Transactional data integrity, queries, and enterprise workflows",
    },
    items: [
      "PostgreSQL",
      "MySQL",
      "SQL Server",
      "SSMS",
      "ERP Support",
      "POS Systems",
    ],
  },
  {
    id: "it-infra",
    iconKey: "server",
    title: { id: "IT Infrastructure & Support", en: "IT Infrastructure & Support" },
    subtitle: {
      id: "Keandalan operasional harian perangkat, jaringan, dan pengguna",
      en: "Daily reliability across hardware, networks, and end-user support",
    },
    items: [
      "Troubleshooting",
      "Helpdesk",
      "Networking",
      "PC & Server Maintenance",
      "HRIS Operations",
      "CCTV & Printer",
    ],
  },
  {
    id: "tools",
    iconKey: "wrench",
    title: { id: "Tools & Integrations", en: "Tools & Integrations" },
    subtitle: {
      id: "Kolaborasi kode, pembayaran digital, dan pelaporan data",
      en: "Version control, payment gateways, and operational reporting",
    },
    items: [
      "Git",
      "Vercel",
      "Midtrans",
      "QRIS",
      "Microsoft Excel (Pivot & VLOOKUP)",
      "Google Workspace",
    ],
  },
];

export const EDUCATION_DATA = {
  degree: {
    id: "S1 Teknik Informatika",
    en: "B.Sc. in Informatics Engineering",
  },
  university: "Universitas Buana Perjuangan Karawang",
  period: "2021 – 2025",
  gpa: "IPK 3.49 / 4.00",
  thesis: {
    id: "Skripsi: Deteksi Kelengkapan APD Siswa Praktikum Pengelasan Menggunakan YOLOv11 dan MobileNetV2",
    en: "Thesis: Welding PPE Compliance Detection using YOLOv11 and MobileNetV2",
  },
};

export const CERTIFICATIONS_DATA = [
  {
    title: "Bootcamp Microsoft Excel",
    issuer: "Karirnex",
    date: { id: "Oktober 2025", en: "October 2025" },
  },
  {
    title: "JLPT N5 (Japanese Language Proficiency Test)",
    issuer: "The Japan Foundation",
    date: { id: "Januari 2023", en: "January 2023" },
  },
];

export const ORGANIZATION_DATA = {
  role: {
    id: "Ketua Departemen Sosial",
    en: "Head of Social Department",
  },
  org: "HIMATIF — Universitas Buana Perjuangan Karawang",
  period: "2024 – 2025",
  summary: {
    id: "Mengkoordinasikan program sosial dan pengabdian masyarakat, membagi tugas anggota, serta menjembatani koordinasi pihak internal dan eksternal.",
    en: "Coordinated social & community outreach initiatives, delegated team responsibilities, and managed internal-external partnerships.",
  },
  languages: {
    id: ["Indonesia (Fasih)", "Inggris (Dasar)", "Jepang (JLPT N5)"],
    en: ["Indonesian (Native)", "English (Basic)", "Japanese (JLPT N5)"],
  },
};
