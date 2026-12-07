import React from "react";
import { motion } from "motion/react";
import { GraduationCap, MapPin, Calendar, Award } from "lucide-react";
import { SectionHeader } from "./MotionPrimitives";

const educationData = [
  {
    title: "B. Tech in Computer Engineering",
    institute: "Dharmsinh Desai University",
    location: "Nadiad, Gujarat",
    duration: "April 2022 – May 2025",
    grade: "CPI: 8.46 / 10",
  },
  {
    title: "Diploma in Computer Engineering",
    institute: "Atmiya University",
    location: "Rajkot, Gujarat",
    duration: "Aug 2019 – Mar 2022",
    grade: "CGPA: 9.96 / 10",
  },
  {
    title: "Secondary School Certificate (SSC)",
    institute: "Shree Vallabh Vidyalaya School",
    location: "Upleta, Gujarat",
    duration: "Mar 2017 – Mar 2019",
    grade: "Percentage: 81.67%",
  },
];

const Education = () => {
  return (
    <section
      id="education"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto scroll-mt-16"
    >
      <SectionHeader
        eyebrow="03 / EDUCATION"
        title="Academic Background"
        subtitle="Strong computer engineering foundation with consistent academic excellence."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {educationData.map((item, index) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ y: -5 }}
            className="group relative flex flex-col justify-between p-6 rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-white/10 shadow-sm hover:shadow-xl hover:shadow-indigo-500/5 hover:border-indigo-400/60 dark:hover:border-indigo-400/40 transition-all duration-300"
          >
            <div>
              <div className="flex items-center justify-between gap-3 mb-5">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-indigo-500/15 to-violet-500/15 border border-indigo-500/20 text-indigo-600 dark:text-indigo-400 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <span className="font-mono-tech text-xs px-3 py-1 rounded-full bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-white/10">
                  {item.duration}
                </span>
              </div>

              <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white leading-snug">
                {item.title}
              </h3>
              <p className="text-indigo-600 dark:text-indigo-400 font-semibold mt-1.5">
                {item.institute}
              </p>

              <div className="flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400 mt-2">
                <MapPin className="w-3.5 h-3.5 shrink-0" />
                <span>{item.location}</span>
              </div>
            </div>

            {item.grade && (
              <div className="mt-6 pt-4 border-t border-slate-100 dark:border-white/10 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                  <Award className="w-4 h-4" />
                  {item.grade}
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-slate-400 font-mono-tech">
                  <Calendar className="w-3 h-3" />
                  Completed
                </span>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Education;
