import { withBasePath } from "@/lib/utils";

export const PROFILE = {
  name: "Bintang Adhiyaksa Maulana",
  shortName: "Bintang",
  initials: "BA",
  email: "bintangadhiyaksa03@gmail.com",
  github: "https://github.com/Seirei-bin",
  githubHandle: "@Seirei-bin",
  linkedin: "https://www.linkedin.com/in/bintang-am/",
  linkedinHandle: "in/bintang-am",
  location: "Karawang, Indonesia",
  profileImage: withBasePath("/images/profile.jpg"),
  cvFile: withBasePath("/cv/Cv-Bintang%20Adhiyaksa%20Maulana.pdf"),
  cvDownloadName: "CV-Bintang-Adhiyaksa-Maulana.pdf",
} as const;
