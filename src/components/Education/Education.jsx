import React from "react";
import { education } from "../../constants";

const Education = () => {
  return (
    <section
      id="education"
      className="py-12 sm:py-16 md:py-24 px-4 sm:px-6 md:px-[7vw] lg:px-[14vw] font-sans bg-skills-gradient-light dark:bg-skills-gradient clip-path-custom-3 relative overflow-hidden"
    >
      {/* Section Title */}
      <div className="text-center mb-8 sm:mb-14 relative z-10">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 dark:text-white tracking-wider">
          EDUCATION
        </h2>
        <div className="w-20 sm:w-24 h-1 bg-sky-500 dark:bg-[#38bdf8] mx-auto mt-2"></div>
        <p className="text-slate-600 dark:text-gray-400 mt-3 text-xs sm:text-base md:text-lg font-medium max-w-2xl mx-auto">
          My education has been a journey of learning and development. Here are the details of my academic background
        </p>
      </div>

      {/* Education Timeline */}
      <div className="relative flex flex-col space-y-6 sm:space-y-10 max-w-5xl mx-auto">
        {/* Vertical line */}
        <div className="absolute left-5 md:left-1/2 transform -translate-x-1/2 w-1 bg-gradient-to-b from-sky-300 via-sky-500 to-cyan-700 h-full rounded-full opacity-50"></div>

        {/* Education Entries */}
        {education.map((edu, index) => (
          <div
            key={edu.id}
            className={`flex flex-col md:flex-row items-start md:items-center w-full relative ${
              index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
            }`}
          >
            {/* Timeline Circle */}
            <div className="absolute left-5 md:left-1/2 transform -translate-x-1/2 z-10">
              <div className="bg-white dark:bg-black border-[3px] md:border-4 border-sky-500 dark:border-[#38bdf8] w-10 h-10 md:w-14 md:h-14 rounded-full flex justify-center items-center shadow-[0_0_12px_rgba(56,189,248,0.45)] overflow-hidden">
                <img
                  src={edu.img}
                  alt={edu.school}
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
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-lg overflow-hidden flex-shrink-0 flex items-center justify-center p-1 border border-slate-200">
                    <img
                      src={edu.img}
                      alt={edu.school}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="text-left min-w-0">
                    <h3 className="text-sm sm:text-base md:text-lg font-bold text-slate-900 dark:text-white leading-snug">
                      {edu.degree}
                    </h3>
                    <h4 className="text-xs sm:text-sm text-sky-600 dark:text-[#38bdf8] font-semibold mt-0.5">
                      {edu.school}
                    </h4>
                    <p className="text-[11px] sm:text-xs text-slate-500 dark:text-gray-400 mt-0.5">
                      {edu.date}
                    </p>
                  </div>
                </div>

                <div className="text-left">
                  <p className="mt-3 text-[11px] sm:text-xs md:text-sm font-bold text-sky-700 dark:text-sky-300 bg-sky-100 dark:bg-sky-950/50 border border-sky-300 dark:border-sky-400/25 px-3 py-1 rounded-full inline-block">
                    {edu.gradeLabel || "Grade"}: {edu.grade}
                  </p>
                </div>

                <p className="mt-3 text-xs sm:text-sm md:text-base text-slate-600 dark:text-gray-400 leading-relaxed text-left">
                  {edu.desc}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;
