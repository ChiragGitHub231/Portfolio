import React from "react";
import { motion } from "motion/react";
import { Briefcase, MapPin, Calendar } from "lucide-react";
import { SectionHeader } from "./MotionPrimitives";

const experienceData = [
  {
    title: "Software Engineer",
    company: "AKINO Labs (ALOIS Solutions)",
    location: "Vadodara, Gujarat",
    duration: "July 2026 – Present",
    current: true,
    highlights: [
      "Built a multi-tenant RBAC solution with hierarchical access control and implemented WebSocket-based real-time tracking and live updates.",
    ],
  },
  {
    title: "Associate Software Engineer",
    company: "AKINO Labs (ALOIS Solutions)",
    location: "Vadodara, Gujarat",
    duration: "June 2025 – June 2026",
    current: false,
    highlights: [
      "Built responsive UI components using React for a seamless user experience.",
      "Developed backend solutions using Node.js and Python, building secure REST APIs with authentication and authorization for frontend-backend communication, and developing RAG-based and intent-based AI chatbots that retrieve data from databases, generate queries from user input, and produce context-aware responses.",
      "Implemented WebSocket-based real-time chat functionality for AI chatbot conversations.",
      "Worked on a Next.js-based resource management project, developing new features and modules, optimizing existing functionality, fixing bugs, implementing WebSocket-based real-time tracking updates, and streamlining deployment processes with Jenkins CI/CD.",
    ],
  },
  {
    title: "Software Engineer Intern",
    company: "AKINO Labs (ALOIS Solutions)",
    location: "Vadodara, Gujarat",
    duration: "Dec 2024 – May 2025",
    current: false,
    highlights: [
      "Gained hands-on knowledge of full-stack MERN development (React, Next.js, Vue.js) to build dynamic UIs, optimizing Google Analytics functions to reduce data fetch times by 75%.",
    ],
  },
];

const Experience = () => {
  return (
    <section
      id="experience"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto scroll-mt-16"
    >
      <SectionHeader
        eyebrow="02 / EXPERIENCE"
        title="Work Experience"
        subtitle="My professional journey building production software."
      />

      <div className="relative pl-6 sm:pl-10">
        {/* Vertical Timeline Line */}
        <div className="absolute left-2.5 sm:left-4 top-2 bottom-2 w-0.5 bg-gradient-to-b from-indigo-500 via-violet-500 to-transparent" />

        <div className="space-y-8">
          {experienceData.map((item, index) => (
            <motion.div
              key={`${item.title}-${item.duration}`}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative"
            >
              {/* Timeline Node */}
              <div className="absolute -left-6 sm:-left-10 top-6 flex items-center justify-center">
                <span
                  className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full border-4 border-slate-50 dark:border-[#060913] shadow-md ${
                    item.current
                      ? "bg-indigo-500 ring-4 ring-indigo-500/20"
                      : "bg-violet-500"
                  }`}
                />
              </div>

              {/* Card */}
              <motion.div
                whileHover={{ y: -3 }}
                className="p-6 sm:p-7 rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-white/10 shadow-sm hover:shadow-xl hover:shadow-indigo-500/5 hover:border-indigo-400/60 dark:hover:border-indigo-400/40 transition-all duration-300"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                  <div>
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                        {item.title}
                      </h3>
                      {item.current && (
                        <span className="px-2.5 py-0.5 text-xs font-semibold rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/25">
                          Current
                        </span>
                      )}
                    </div>
                    <p className="text-indigo-600 dark:text-indigo-400 font-semibold flex items-center gap-1.5 mt-1">
                      <Briefcase className="w-4 h-4" />
                      <span>{item.company}</span>
                    </p>
                  </div>

                  <div className="flex flex-col sm:items-end text-xs sm:text-sm text-slate-500 dark:text-slate-400 gap-1">
                    <span className="inline-flex items-center gap-1.5 font-mono-tech">
                      <Calendar className="w-3.5 h-3.5" />
                      {item.duration}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5" />
                      {item.location}
                    </span>
                  </div>
                </div>

                <ul className="mt-4 space-y-2 text-sm sm:text-base text-slate-600 dark:text-slate-300">
                  {item.highlights.map((point, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-indigo-500 shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
