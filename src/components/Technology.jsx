import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Code2,
  Database,
  Server,
  Wrench,
  GitBranch,
  Brain,
  Globe,
  Layers,
  Terminal,
  Cpu,
  FileCode,
} from "lucide-react";
import { SectionHeader } from "./MotionPrimitives";

const skillsData = [
  {
    title: "Frontend",
    icon: Globe,
    skills: [
      { name: "React.js", icon: Code2, color: "from-blue-500 to-cyan-500" },
      { name: "JavaScript", icon: FileCode, color: "from-amber-400 to-orange-500" },
      { name: "TypeScript", icon: Code2, color: "from-blue-600 to-indigo-600" },
      { name: "HTML/CSS", icon: Layers, color: "from-orange-500 to-rose-500" },
      { name: "Tailwind CSS", icon: Layers, color: "from-cyan-400 to-teal-500" },
      { name: "Next.js", icon: Code2, color: "from-slate-600 to-slate-800" },
    ],
  },
  {
    title: "Backend",
    icon: Server,
    skills: [
      { name: "Node.js", icon: Server, color: "from-emerald-500 to-green-600" },
      { name: "Express.js", icon: Server, color: "from-slate-500 to-slate-700" },
      { name: "Python", icon: Code2, color: "from-blue-500 to-amber-500" },
      { name: "FastAPI", icon: Server, color: "from-teal-500 to-emerald-500" },
      { name: "REST APIs", icon: Globe, color: "from-violet-500 to-purple-600" },
    ],
  },
  {
    title: "Database",
    icon: Database,
    skills: [
      { name: "MongoDB", icon: Database, color: "from-emerald-500 to-green-600" },
      { name: "PostgreSQL", icon: Database, color: "from-blue-500 to-indigo-600" },
      { name: "MySQL", icon: Database, color: "from-orange-400 to-amber-600" },
      { name: "Supabase", icon: Database, color: "from-emerald-400 to-teal-600" },
    ],
  },
  {
    title: "AI/ML",
    icon: Brain,
    skills: [
      { name: "OpenAI", icon: Cpu, color: "from-indigo-500 to-violet-600" },
      { name: "Prompt Engineering", icon: FileCode, color: "from-violet-500 to-fuchsia-600" },
      { name: "LLMs", icon: Brain, color: "from-cyan-500 to-blue-600" },
    ],
  },
  {
    title: "Tools & DevOps",
    icon: Wrench,
    skills: [
      { name: "Git/GitHub", icon: GitBranch, color: "from-slate-600 to-slate-800" },
      { name: "AWS", icon: Wrench, color: "from-amber-500 to-orange-600" },
      { name: "Linux", icon: Terminal, color: "from-slate-500 to-zinc-700" },
      { name: "Visual Studio Code", icon: FileCode, color: "from-blue-500 to-indigo-600" },
      { name: "Insomnia", icon: Terminal, color: "from-purple-500 to-pink-500" },
      { name: "Postman", icon: Terminal, color: "from-orange-500 to-rose-500" },
    ],
  },
];

const Technology = () => {
  const [activeCategory, setActiveCategory] = useState(0);
  const currentCategory = skillsData[activeCategory];

  return (
    <section
      id="technology"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto scroll-mt-16"
    >
      <SectionHeader
        eyebrow="05 / TECH STACK"
        title="Technologies & Tools"
        subtitle="The languages, frameworks, databases, and developer tools I work with."
      />

      {/* Category Tabs */}
      <div className="flex flex-wrap justify-center gap-2 mb-10">
        {skillsData.map((category, index) => {
          const Icon = category.icon;
          const isActive = activeCategory === index;
          return (
            <button
              key={category.title}
              type="button"
              onClick={() => setActiveCategory(index)}
              className={`relative flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold transition-colors duration-200 cursor-pointer ${
                isActive
                  ? "text-white"
                  : "text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-white/10 hover:border-indigo-300 dark:hover:border-white/25"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="activeTechTab"
                  transition={{ type: "spring", stiffness: 360, damping: 28 }}
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 shadow-md shadow-indigo-500/25 -z-10"
                />
              )}
              <Icon className="w-4 h-4" />
              <span>{category.title}</span>
            </button>
          );
        })}
      </div>

      {/* Skills Grid */}
      <div className="max-w-4xl mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentCategory.title}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4"
          >
            {currentCategory.skills.map((skill, idx) => {
              const SkillIcon = skill.icon;
              return (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: idx * 0.04 }}
                  whileHover={{ y: -3 }}
                  className="group flex items-center gap-3.5 p-4 rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-white/10 shadow-sm hover:shadow-lg hover:border-indigo-400/60 dark:hover:border-indigo-400/40 transition-all duration-300"
                >
                  <div
                    className={`w-10 h-10 rounded-xl bg-gradient-to-br ${skill.color} text-white flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform duration-300 shrink-0`}
                  >
                    <SkillIcon className="w-5 h-5" />
                  </div>
                  <span className="font-semibold text-slate-800 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-300 transition-colors">
                    {skill.name}
                  </span>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Technology;
