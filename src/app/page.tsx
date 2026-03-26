import Navbar from "@/components/ui/Navbar";
import Hero from "@/components/sections/Hero";
import Skills from "@/components/sections/Skills";
import Education from "@/components/sections/Education";
import Projects from "@/components/sections/Projects";
import { FiGithub, FiInstagram, FiLinkedin } from "react-icons/fi";

const socials = [
  { icon: FiGithub, href: "https://github.com/Redfly54", label: "GitHub" },
  { icon: FiLinkedin, href: "https://www.linkedin.com/in/samuel-maruba-manik-09a143218/", label: "LinkedIn" },
  { icon: FiInstagram, href: "https://www.instagram.com/samuelmaruba_/", label: "Instagram" },
];

export default function Page() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Skills />
      <Education />
      <Projects />

      <footer className="bg-slate-950 border-t border-slate-800 py-10 text-center">
        <div className="flex justify-center gap-4 mb-4">
          {socials.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="w-9 h-9 flex items-center justify-center rounded-full border border-slate-700 text-slate-400 hover:text-white hover:border-violet-500 transition-colors duration-200"
            >
              <Icon size={16} />
            </a>
          ))}
        </div>
        <p className="text-slate-500 text-sm">&copy; Samuel Maruba Manik</p>
      </footer>
    </main>
  );
}
