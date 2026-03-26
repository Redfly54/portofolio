"use client";

import { motion } from "framer-motion";
import { educations } from "@/data/education";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { fadeUpVariant, slideLeftVariant, drawLineVariant } from "@/lib/motion";

export default function Education() {
  const { ref: headingRef, controls: headingControls } = useScrollAnimation();
  const { ref: lineRef, controls: lineControls } = useScrollAnimation(0.1);

  return (
    <section id="education" className="py-24 bg-slate-950">
      <div className="max-w-4xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          ref={headingRef}
          initial="hidden"
          animate={headingControls}
          variants={fadeUpVariant}
          className="text-center mb-16"
        >
          <p className="text-violet-400 text-sm font-semibold uppercase tracking-widest mb-2">
            Background
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">
            Education
          </h2>
          <div className="mt-4 mx-auto w-16 h-1 rounded-full bg-gradient-to-r from-violet-500 to-indigo-500" />
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Animated vertical line */}
          <motion.div
            ref={lineRef}
            initial="hidden"
            animate={lineControls}
            variants={drawLineVariant}
            style={{ originY: 0 }}
            className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-violet-500 to-indigo-500"
          />

          <div className="space-y-10">
            {educations.map((edu, index) => {
              const { ref, controls } = useScrollAnimation(0.2); // eslint-disable-line react-hooks/rules-of-hooks
              return (
                <motion.div
                  key={index}
                  ref={ref}
                  initial="hidden"
                  animate={controls}
                  variants={slideLeftVariant}
                  className="relative pl-16"
                >
                  {/* Dot */}
                  <div className="absolute left-4 top-6 -translate-x-1/2 w-5 h-5 rounded-full bg-violet-600 border-4 border-slate-950 z-10" />

                  <div className="bg-slate-800/60 border border-slate-700/60 hover:border-violet-500/40 rounded-2xl p-6 transition-colors duration-300">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                      <div>
                        <h3 className="text-white font-bold text-lg">
                          {edu.institution}
                        </h3>
                        <p className="text-violet-400 font-semibold text-sm mt-0.5">
                          {edu.degree} · {edu.field}
                        </p>
                      </div>
                      <span className="inline-flex items-center px-3 py-1 bg-violet-600/20 text-violet-400 text-xs font-semibold rounded-full border border-violet-500/30 whitespace-nowrap">
                        {edu.year}
                      </span>
                    </div>
                    <p className="text-slate-400 text-sm leading-relaxed">
                      {edu.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
