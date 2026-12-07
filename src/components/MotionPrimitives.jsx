import React from "react";
import { motion } from "motion/react";

const defaultEase = [0.22, 1, 0.36, 1];

export const SectionHeader = ({ eyebrow, title, subtitle, align = "center" }) => {
  const alignClasses =
    align === "left" ? "text-left items-start" : "text-center items-center";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55, ease: defaultEase }}
      className={`flex flex-col ${alignClasses} mb-12 sm:mb-16`}
    >
      {eyebrow && (
        <span className="font-mono-tech text-xs sm:text-sm uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400 font-medium mb-3">
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 dark:text-white transition-colors duration-300">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 max-w-2xl text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed transition-colors duration-300">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};

export const Reveal = ({
  children,
  delay = 0,
  y = 24,
  className = "",
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay, ease: defaultEase }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
