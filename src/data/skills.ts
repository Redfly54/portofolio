export interface Skill {
  name: string;
  icon: string;
  category: "language" | "framework";
  color: string;
}

export const skills: Skill[] = [
  // Languages
  { name: "Java", icon: "SiJava", category: "language", color: "#f89820" },
  { name: "PHP", icon: "SiPhp", category: "language", color: "#777BB4" },
  { name: "JavaScript", icon: "SiJavascript", category: "language", color: "#F7DF1E" },
  { name: "Go", icon: "SiGo", category: "language", color: "#00ADD8" },
  // Frameworks
  { name: "Spring Boot", icon: "SiSpringboot", category: "framework", color: "#6DB33F" },
  { name: "NestJS", icon: "SiNestjs", category: "framework", color: "#E0234E" },
  { name: "Next.js", icon: "SiNextdotjs", category: "framework", color: "#ffffff" },
  { name: "Gin", icon: "SiGo", category: "framework", color: "#00ADD8" },
  { name: "Laravel", icon: "SiLaravel", category: "framework", color: "#FF2D20" },
];
