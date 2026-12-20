// src/components/Skills/Skills.jsx
import React from "react";
import { SkillsInfo } from "../../constants";
import Tilt from "react-parallax-tilt";

const Skills = () => (
  <section
    id="skills"
    className="py-12 sm:py-16 md:py-24 px-4 sm:px-6 md:px-[7vw] lg:px-[14vw] font-sans bg-skills-gradient-light dark:bg-skills-gradient clip-path-custom relative overflow-hidden"
  >
    {/* Section Title */}
    <div className="text-center mb-6 sm:mb-8 relative z-10">
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 dark:text-white tracking-wider">
        SKILLS
      </h2>
      <div className="w-20 sm:w-24 h-1 bg-sky-500 dark:bg-[#38bdf8] mx-auto mt-2"></div>
      <p className="text-slate-600 dark:text-gray-400 mt-3 text-xs sm:text-base md:text-lg font-medium max-w-2xl mx-auto">
        A collection of my technical skills and expertise honed through various projects and experiences
      </p>
    </div>

    {/* Skill Categories */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 py-4 sm:py-8 relative z-10">
      {SkillsInfo.map((category) => (
        <Tilt
          key={category.title}
          className="w-full"
          tiltMaxAngleX={6}
          tiltMaxAngleY={6}
          perspective={1000}
          scale={1.01}
          transitionSpeed={800}
          gyroscope={false}
        >
          <div className="bg-white/85 dark:bg-neutral-950/75 backdrop-blur-md px-4 sm:px-6 py-5 sm:py-7 h-full rounded-2xl border border-slate-200 dark:border-white/10 shadow-[0_0_20px_1px_rgba(14,165,233,0.1)] dark:shadow-[0_0_20px_1px_rgba(56,189,248,0.12)] hover:border-sky-500/50 dark:hover:border-[#38bdf8]/40 transition-all duration-300">
            <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-slate-900 dark:text-white mb-4 sm:mb-5 text-center tracking-wide">
              {category.title}
            </h3>

            {/* Skill Items */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3 w-full">
              {category.skills.map((skill) => (
                <div
                  key={skill.name}
                  className="flex items-center justify-center space-x-1.5 sm:space-x-2 bg-slate-100 dark:bg-black/70 border border-slate-200 dark:border-white/10 rounded-xl py-2 px-2 hover:border-sky-500/50 dark:hover:border-[#38bdf8]/50 hover:bg-sky-50 dark:hover:bg-sky-950/40 transition-all duration-300 cursor-pointer group"
                >
                  <img
                    src={skill.logo}
                    alt={`${skill.name} logo`}
                    className="w-4 h-4 sm:w-5 sm:h-5 object-contain group-hover:scale-110 transition-transform duration-300"
                  />
                  <span className="text-xs sm:text-sm text-slate-800 dark:text-gray-300 font-medium group-hover:text-sky-700 dark:group-hover:text-white transition-colors truncate">
                    {skill.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Tilt>
      ))}
    </div>
  </section>
);

export default Skills;
