"use client";

import { motion, type Variants } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

interface AnimatedSectionProps {
  children: React.ReactNode;
  variants: Variants;
  className?: string;
  threshold?: number;
}

export default function AnimatedSection({
  children,
  variants,
  className = "",
  threshold = 0.15,
}: AnimatedSectionProps) {
  const { ref, controls } = useScrollAnimation(threshold);

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={controls}
      variants={variants}
      className={className}
    >
      {children}
    </motion.div>
  );
}
