"use client";

import { motion } from "framer-motion";
import {
  SiPhp,
  SiJavascript,
  SiGo,
  SiSpringboot,
  SiNestjs,
  SiNextdotjs,
  SiLaravel,
} from "react-icons/si";
import { DiJava } from "react-icons/di";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { staggerContainerVariant, fadeUpVariant } from "@/lib/motion";

const languages = [
  { name: "Java", icon: DiJava, color: "#f89820" },
  { name: "PHP", icon: SiPhp, color: "#8892BF" },
  { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
  { name: "Go", icon: SiGo, color: "#00ADD8" },
];

const frameworks = [
  { name: "Spring Boot", icon: SiSpringboot, color: "#6DB33F" },
  { name: "NestJS", icon: SiNestjs, color: "#E0234E" },
  { name: "Next.js", icon: SiNextdotjs, color: "#ffffff" },
  { name: "Gin", icon: SiGo, color: "#00ADD8" },
  { name: "Laravel", icon: SiLaravel, color: "#FF2D20" },
];

function SkillCard({
  name,
  icon: Icon,
  color,
}: {
  name: string;
  icon: React.ElementType;
  color: string;
}) {
  return (
    <motion.div
      variants={fadeUpVariant}
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.2 }}
      className="flex flex-col items-center gap-3 bg-slate-800/60 border border-slate-700/60 rounded-2xl p-5 cursor-default"
    >
      <div
        className="w-12 h-12 flex items-center justify-center rounded-xl"
        style={{ backgroundColor: `${color}18` }}
      >
        <Icon style={{ color, fontSize: 28 }} />
      </div>
      <span className="text-slate-300 text-sm font-medium">
        {name}
      </span>
    </motion.div>
  );
}

export default function Skills() {
  const { ref: headingRef, controls: headingControls } = useScrollAnimation();
  const { ref: langRef, controls: langControls } = useScrollAnimation(0.1);
  const { ref: fwRef, controls: fwControls } = useScrollAnimation(0.1);

  return (
    <section id="skills" className="py-24 bg-slate-900">
      <div className="max-w-6xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          ref={headingRef}
          initial="hidden"
          animate={headingControls}
          variants={fadeUpVariant}
          className="text-center mb-16"
        >
          <p className="text-violet-400 text-sm font-semibold uppercase tracking-widest mb-2">
            What I Know
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">
            Skills &amp; Technologies
          </h2>
          <div className="mt-4 mx-auto w-16 h-1 rounded-full bg-gradient-to-r from-violet-500 to-indigo-500" />
        </motion.div>

        {/* Languages */}
        <div className="mb-12">
          <motion.h3
            ref={langRef}
            initial="hidden"
            animate={langControls}
            variants={fadeUpVariant}
            className="text-slate-400 text-xs font-semibold uppercase tracking-widest mb-6 text-center"
          >
            Programming Languages
          </motion.h3>
          <motion.div
            initial="hidden"
            animate={langControls}
            variants={staggerContainerVariant}
            className="grid grid-cols-2 sm:grid-cols-4 gap-4"
          >
            {languages.map((s) => (
              <SkillCard key={s.name} {...s} />
            ))}
          </motion.div>
        </div>

        {/* Frameworks */}
        <div>
          <motion.h3
            ref={fwRef}
            initial="hidden"
            animate={fwControls}
            variants={fadeUpVariant}
            className="text-slate-400 text-xs font-semibold uppercase tracking-widest mb-6 text-center"
          >
            Frameworks
          </motion.h3>
          <motion.div
            initial="hidden"
            animate={fwControls}
            variants={staggerContainerVariant}
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4"
          >
            {frameworks.map((s) => (
              <SkillCard key={s.name} {...s} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
