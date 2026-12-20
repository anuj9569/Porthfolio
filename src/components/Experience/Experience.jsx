import React from "react";
import { experiences } from "../../constants";

const Experience = () => {
  return (
    <section
      id="experience"
      className="py-12 sm:py-16 md:py-24 px-4 sm:px-6 md:px-[7vw] lg:px-[14vw] font-sans bg-skills-gradient-light dark:bg-skills-gradient clip-path-custom-2 relative overflow-hidden"
    >
      {/* Section Title */}
      <div className="text-center mb-8 sm:mb-14 relative z-10">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 dark:text-white tracking-wider">
          EXPERIENCE
        </h2>
        <div className="w-20 sm:w-24 h-1 bg-sky-500 dark:bg-[#38bdf8] mx-auto mt-2"></div>
        <p className="text-slate-600 dark:text-gray-400 mt-3 text-xs sm:text-base md:text-lg font-medium">
          My professional experience and development journey
        </p>
      </div>

      {/* Experience Timeline */}
      <div className="relative flex flex-col space-y-6 sm:space-y-10 max-w-5xl mx-auto">
        {/* Vertical line */}
        <div className="absolute left-5 md:left-1/2 transform -translate-x-1/2 w-1 bg-gradient-to-b from-sky-300 via-sky-500 to-cyan-700 h-full rounded-full opacity-50"></div>

        {/* Experience Entries */}
        {experiences.map((experience, index) => (
          <div
            key={experience.id}
            className={`flex flex-col md:flex-row items-start md:items-center w-full relative ${
              index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
            }`}
          >
            {/* Timeline Circle */}
            <div className="absolute left-5 md:left-1/2 transform -translate-x-1/2 z-10">
              <div className="bg-white dark:bg-black border-[3px] md:border-4 border-sky-500 dark:border-[#38bdf8] w-10 h-10 md:w-14 md:h-14 rounded-full flex justify-center items-center shadow-[0_0_12px_rgba(56,189,248,0.45)] overflow-hidden">
                <img
                  src={experience.img}
                  alt={experience.company}
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
            </div>

            {/* Spacer for desktop layout */}
            <div className="hidden md:block w-1/2"></div>

            {/* Content Section */}
            <div className="pl-12 md:pl-0 w-full md:w-1/2 flex justify-start md:px-8">
              <div className="w-full bg-white/90 dark:bg-neutral-950/75 backdrop-blur-md p-4 sm:p-6 rounded-2xl border border-slate-200 dark:border-white/10 shadow-[0_4px_20px_rgba(14,165,233,0.08)] dark:shadow-[0_0_20px_1px_rgba(56,189,248,0.12)] hover:border-sky-500/40 dark:hover:border-sky-400/40 transition-all duration-300">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-lg overflow-hidden flex-shrink-0 border border-slate-200">
                    <img
                      src={experience.img}
                      alt={experience.company}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="text-left min-w-0">
                    <h3 className="text-base sm:text-lg md:text-xl font-bold text-slate-900 dark:text-white leading-tight">
                      {experience.role}
                    </h3>
                    <h4 className="text-xs sm:text-sm md:text-base text-sky-600 dark:text-[#38bdf8] font-semibold mt-0.5">
                      {experience.company}
                    </h4>
                    <p className="text-[11px] sm:text-xs text-slate-500 dark:text-gray-400 mt-0.5">
                      {experience.date}
                    </p>
                  </div>
                </div>

                <p className="mt-3 text-xs sm:text-sm md:text-base text-slate-600 dark:text-gray-400 leading-relaxed text-left">
                  {experience.desc}
                </p>

                <div className="mt-4 text-left">
                  <h5 className="text-[11px] sm:text-xs font-semibold text-slate-800 dark:text-white tracking-wide uppercase mb-2">
                    Skills:
                  </h5>
                  <ul className="flex flex-wrap gap-1.5">
                    {experience.skills.map((skill, idx) => (
                      <li
                        key={idx}
                        className="bg-sky-500/10 text-sky-700 dark:text-sky-300 px-2.5 py-0.5 text-[11px] sm:text-xs rounded-full border border-sky-500/25 dark:border-sky-400/25"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
