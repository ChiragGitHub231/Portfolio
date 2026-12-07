import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ExternalLink, Github } from "lucide-react";
import ProperPulse from "../assets/projects/property-pulse.png";
import MediSync from "../assets/projects/medisync.png";
import GeminiReactApp from "../assets/projects/gemini-react-app.png";
import Portfolio from "../assets/projects/portfolio.png";
import YogaPoseDetectionSystem from "../assets/projects/yoga_pose_detection_system.png";
import { SectionHeader } from "./MotionPrimitives";

const projects = [
  {
    title: "Property Pulse",
    description:
      "A platform that enables users to buy, sell, or rent properties with clean listings and search.",
    image: ProperPulse,
    link: "https://github.com/ChiragGitHub231/Real-Estate-System",
    category: "Web",
    tech: ["React", "Node.js", "MongoDB"],
  },
  {
    title: "MediSync",
    description:
      "A healthcare record management system built to organize and streamline hospital patient records.",
    image: MediSync,
    link: "https://github.com/ChiragGitHub231/MediSync",
    category: "Web",
    tech: ["Full Stack", "REST API", "Database"],
  },
  {
    title: "Yoga Pose Detection System",
    description:
      "Detects yoga poses in real time and evaluates whether the posture is aligned properly.",
    image: YogaPoseDetectionSystem,
    link: "https://github.com/ChiragGitHub231/Yoga_pose_detection",
    category: "AI/ML",
    tech: ["Python", "Computer Vision", "ML"],
  },
  {
    title: "Gemini React App",
    description:
      "An interactive conversational AI chatbot interface powered by the Gemini API.",
    image: GeminiReactApp,
    link: "https://github.com/ChiragGitHub231/gemini-react-app",
    category: "Web",
    tech: ["React", "Gemini API", "Tailwind"],
  },
  {
    title: "Portfolio",
    description:
      "Personal developer portfolio website showcasing projects, experience, and skills.",
    image: Portfolio,
    link: "https://github.com/ChiragGitHub231/portfolio-website",
    category: "Web",
    tech: ["React", "Tailwind CSS", "Motion"],
  },
];

const categories = ["All", "Web", "AI/ML"];

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <section
      id="projects"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-16"
    >
      <SectionHeader
        eyebrow="06 / PROJECTS"
        title="Featured Work"
        subtitle="A selection of web applications and AI/ML systems I've designed and built."
      />

      {/* Category Filter */}
      <div className="flex justify-center gap-2 mb-10">
        {categories.map((cat) => {
          const isActive = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`relative px-4 py-2 rounded-full text-sm font-semibold transition-colors duration-200 cursor-pointer ${
                isActive
                  ? "text-white"
                  : "text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-white/10 hover:border-indigo-300 dark:hover:border-white/25"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="activeProjectFilter"
                  transition={{ type: "spring", stiffness: 360, damping: 28 }}
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 shadow-md shadow-indigo-500/25 -z-10"
                />
              )}
              {cat}
            </button>
          );
        })}
      </div>

      {/* Projects Grid */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, index) => (
            <motion.article
              layout
              key={project.title}
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35, delay: index * 0.05 }}
              whileHover={{ y: -5 }}
              className="group flex flex-col rounded-2xl overflow-hidden bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-white/10 shadow-sm hover:shadow-xl hover:shadow-indigo-500/10 hover:border-indigo-400/60 dark:hover:border-indigo-400/40 transition-all duration-300"
            >
              {/* Thumbnail */}
              <div className="relative h-52 overflow-hidden bg-slate-100 dark:bg-slate-800">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-md bg-white/85 dark:bg-slate-950/75 text-indigo-700 dark:text-indigo-300 border border-white/40 dark:border-white/15">
                  {project.category}
                </span>
              </div>

              {/* Body */}
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {project.title}
                </h3>

                <p className="mt-2.5 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed flex-grow">
                  {project.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tech.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono-tech text-xs px-2.5 py-0.5 rounded-md bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-white/10"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-white/10 flex items-center justify-between">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300 transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    <span>Source Code</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
};

export default Projects;
