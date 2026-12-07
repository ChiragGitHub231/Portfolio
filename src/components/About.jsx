import React from "react";
import Image1 from "../assets/image1.jpg";
import { SectionHeader, Reveal } from "./MotionPrimitives";

const About = () => {
  return (
    <section
      id="about"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-16"
    >
      <SectionHeader
        eyebrow="01 / ABOUT ME"
        title="Crafting clean, reliable software"
        subtitle="A closer look at my background, engineering mindset, and what drives my work."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Image Column */}
        <Reveal className="lg:col-span-5 flex justify-center">
          <div className="relative group max-w-sm w-full">
            <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-indigo-500/25 to-cyan-500/25 blur-xl opacity-70 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="relative overflow-hidden rounded-3xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900/70 p-2 shadow-xl transition-colors duration-300">
              <img
                src={Image1}
                alt="Chirag Bhundiya"
                className="w-full aspect-square object-cover rounded-2xl transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
          </div>
        </Reveal>

        {/* Bio Column */}
        <div className="lg:col-span-7 space-y-6">
          <Reveal delay={0.08}>
            <p className="text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300 transition-colors duration-300">
              Hello! I&apos;m{" "}
              <span className="font-semibold text-slate-900 dark:text-white">
                Chirag Bhundiya
              </span>
              , a Software Engineer passionate about building scalable web
              applications, real-time systems, and intelligent automation.
            </p>
          </Reveal>

          <Reveal delay={0.14}>
            <p className="text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300 transition-colors duration-300">
              I work across the{" "}
              <span className="font-medium text-indigo-600 dark:text-indigo-400">
                MERN stack, Next.js, Python, and FastAPI
              </span>{" "}
              domains, along with{" "}
              <span className="font-medium text-indigo-600 dark:text-indigo-400">
                CI/CD pipelines using Jenkins and AWS deployments
              </span>
              .
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300 transition-colors duration-300">
              Alongside full-stack engineering, I build AI-powered solutions
              including{" "}
              <span className="font-medium text-indigo-600 dark:text-indigo-400">
                RAG-based chatbots, intent-based conversational systems, and
                agentic AI workflow solutions
              </span>{" "}
              designed to solve real-world problems efficiently.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default About;
