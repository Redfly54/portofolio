"use client";

import { motion } from "framer-motion";
import { projects } from "@/data/projects";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import {
  fadeUpVariant,
  staggerContainerVariant,
} from "@/lib/motion";
import { FiGithub, FiExternalLink } from "react-icons/fi";
import { HiBuildingOffice2, HiUser } from "react-icons/hi2";

export default function Projects() {
  const { ref: headingRef, controls: headingControls } = useScrollAnimation();
  const { ref: gridRef, controls: gridControls } = useScrollAnimation(0.05);

  return (
    <section id="projects" className="py-24 bg-slate-900">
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
            What I Built
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">
            Projects
          </h2>
          <div className="mt-4 mx-auto w-16 h-1 rounded-full bg-gradient-to-r from-violet-500 to-indigo-500" />
        </motion.div>

        {/* Cards */}
        <motion.div
          ref={gridRef}
          initial="hidden"
          animate={gridControls}
          variants={staggerContainerVariant}
          className="grid md:grid-cols-2 gap-6"
        >
          {projects.map((project) => (
            <motion.div
              key={project.title}
              variants={fadeUpVariant}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.2 }}
              className="bg-slate-800/60 border border-slate-700/60 rounded-2xl p-6 flex flex-col gap-4"
            >
              {/* Header */}
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-white font-bold text-xl">
                    {project.title}
                  </h3>
                  <span className="inline-flex items-center gap-1.5 mt-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border">
                    {project.type === "professional" ? (
                      <>
                        <HiBuildingOffice2 className="text-blue-400" />
                        <span className="text-blue-400 border-blue-500/30">
                          Professional
                        </span>
                      </>
                    ) : (
                      <>
                        <HiUser className="text-emerald-400" />
                        <span className="text-emerald-400 border-emerald-500/30">
                          Personal
                        </span>
                      </>
                    )}
                  </span>
                </div>
                <div className="flex gap-3 mt-1">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-400 hover:text-white transition-colors"
                      title="GitHub"
                    >
                      <FiGithub size={20} />
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-400 hover:text-white transition-colors"
                      title="Live Demo"
                    >
                      <FiExternalLink size={20} />
                    </a>
                  )}
                </div>
              </div>

              {/* Description */}
              <p className="text-slate-400 text-sm leading-relaxed flex-1">
                {project.description}
              </p>

              {/* Stack */}
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 bg-slate-700/60 text-slate-300 text-xs font-medium rounded-lg border border-slate-600/50"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
