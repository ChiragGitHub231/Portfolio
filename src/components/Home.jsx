import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Download, ArrowRight, Github, Mail } from "lucide-react";
import Image3 from "../assets/personal_image.jpg";

const roles = [
  "Passionate Software Engineer",
  "Full Stack Developer",
  "Quick Learner",
];

const Home = () => {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-dot-grid pt-12 pb-20 sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32 scroll-mt-20"
    >
      {/* Ambient Radial Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[650px] h-[420px] rounded-full bg-indigo-500/15 dark:bg-indigo-500/20 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 w-[380px] h-[300px] rounded-full bg-violet-500/10 dark:bg-cyan-500/10 blur-[110px]"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-12 lg:gap-16">
          {/* Left Content */}
          <div className="w-full lg:w-3/5 text-center lg:text-left flex flex-col items-center lg:items-start">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.12] transition-colors duration-300"
            >
              Hi, I&apos;m{" "}
              <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-500 dark:from-indigo-400 dark:via-violet-400 dark:to-cyan-300 bg-clip-text text-transparent">
                Chirag Bhundiya
              </span>
            </motion.h1>

            {/* Kinetic Role Switcher */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="mt-4 h-10 sm:h-12 flex items-center justify-center lg:justify-start overflow-hidden"
            >
              <AnimatePresence mode="wait">
                <motion.p
                  key={roles[roleIndex]}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -18 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="text-xl sm:text-2xl lg:text-3xl font-semibold text-slate-700 dark:text-slate-200"
                >
                  {roles[roleIndex]}
                </motion.p>
              </AnimatePresence>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="mt-5 max-w-xl text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed transition-colors duration-300"
            >
              Building scalable web applications powered by cloud and AI
              technologies, along with intelligent RAG-based and intent-driven
              chatbots and automated workflows.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.32 }}
              className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-4"
            >
              <motion.a
                href="./Chirag_Bhundiya.pdf"
                download
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-semibold text-white bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 shadow-lg shadow-indigo-500/25 transition-all duration-200"
              >
                <Download className="w-4 h-4" />
                <span>Download CV</span>
              </motion.a>

              <motion.a
                href="#projects"
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-semibold text-slate-800 dark:text-white bg-white dark:bg-white/5 border border-slate-300 dark:border-white/15 hover:border-indigo-400 dark:hover:border-indigo-400/50 shadow-sm transition-colors duration-200"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" />
              </motion.a>
            </motion.div>

            {/* Quick Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-8 flex items-center gap-4 text-slate-500 dark:text-slate-400"
            >
              <a
                href="https://github.com/ChiragGitHub231"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="p-2.5 rounded-full bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-300 dark:hover:border-indigo-400/40 transition-colors duration-200"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="mailto:chiragbhundiya433@gmail.com"
                aria-label="Send Email"
                className="p-2.5 rounded-full bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-300 dark:hover:border-indigo-400/40 transition-colors duration-200"
              >
                <Mail className="w-5 h-5" />
              </a>
            </motion.div>
          </div>

          {/* Right Avatar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.6,
              delay: 0.15,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="w-full lg:w-2/5 flex justify-center"
          >
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative"
            >
              {/* Soft outer gradient glow */}
              <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-indigo-500 via-violet-500 to-cyan-400 opacity-30 dark:opacity-45 blur-xl" />

              <div className="relative p-1.5 rounded-3xl bg-gradient-to-tr from-indigo-500 via-violet-500 to-cyan-400 shadow-2xl">
                <img
                  src={Image3}
                  alt="Chirag Bhundiya"
                  className="w-64 sm:w-72 lg:w-80 aspect-[4/5] rounded-[20px] object-cover object-top bg-slate-100 dark:bg-slate-900 border-4 border-white dark:border-[#060913] transition-colors duration-300"
                />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Home;
