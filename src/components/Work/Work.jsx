import React, { useState, useRef, useEffect } from "react";
import { projects } from "../../constants";

const Work = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const modalRef = useRef(null);

  // Close modal on Esc key
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    if (selectedProject) window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [selectedProject]);

  // Close modal on outside click
  const handleBackdropClick = (e) => {
    if (modalRef.current && e.target === modalRef.current) {
      setSelectedProject(null);
    }
  };

  return (
    <section
      id="work"
      className="py-12 sm:py-16 md:py-24 px-4 sm:px-6 md:px-[7vw] lg:px-[14vw] font-sans relative bg-white dark:bg-[#040911] overflow-hidden transition-colors duration-300"
    >
      {/* Background Gradients */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[360px] sm:w-[500px] h-[360px] sm:h-[500px] bg-sky-400/10 rounded-full blur-[120px] pointer-events-none"></div>

      {/* Section Title */}
      <div className="text-center mb-8 sm:mb-14 relative z-10">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 dark:text-white tracking-wider">
          PROJECTS
        </h2>
        <div className="w-20 sm:w-24 h-1 bg-sky-500 dark:bg-[#38bdf8] mx-auto mt-2"></div>
        <p className="text-slate-600 dark:text-gray-400 mt-3 text-xs sm:text-base md:text-lg font-medium max-w-2xl mx-auto">
          A showcase of the projects I have worked on, highlighting my skills and experience in various technologies.
        </p>
      </div>

      {/* Projects Grid */}
      <div className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto relative z-10">
        {projects.map((project) => (
          <div
            key={project.id}
            onClick={() => setSelectedProject(project)}
            className="border border-slate-200 dark:border-white/10 bg-slate-50/90 dark:bg-neutral-950/75 backdrop-blur-md rounded-2xl overflow-hidden cursor-pointer shadow-sm dark:shadow-[0_4px_30px_rgba(0,0,0,0.4)] hover:shadow-md hover:shadow-sky-500/15 dark:hover:shadow-[#38bdf8]/20 hover:border-sky-500/40 dark:hover:border-[#38bdf8]/40 hover:-translate-y-1 transition-all duration-300 group"
          >
            <div className="p-3 sm:p-4">
              <div className="relative overflow-hidden rounded-xl aspect-video bg-slate-200 dark:bg-gray-950">
                <img
                  src={project.image}
                  alt={project.title + " screenshot"}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60"></div>
              </div>
            </div>
            <div className="px-4 sm:px-5 pb-4 sm:pb-5 pt-1">
              <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white group-hover:text-sky-600 dark:group-hover:text-[#38bdf8] transition-colors duration-300 line-clamp-1">
                {project.title}
              </h3>
              <p className="text-slate-600 dark:text-gray-400 text-xs sm:text-sm mb-3 mt-1.5 line-clamp-2 sm:line-clamp-3 leading-relaxed">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {project.tags.slice(0, 3).map((tag, index) => (
                  <span
                    key={index}
                    className="bg-sky-500/10 border border-sky-500/25 dark:border-[#38bdf8]/25 text-[11px] font-semibold text-sky-700 dark:text-sky-300 rounded-full px-2 py-0.5"
                  >
                    {tag}
                  </span>
                ))}
                {project.tags.length > 3 && (
                  <span className="bg-slate-200 dark:bg-gray-800 text-[11px] font-semibold text-slate-700 dark:text-gray-400 rounded-full px-2 py-0.5">
                    +{project.tags.length - 3} more
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {selectedProject && (
        <div
          ref={modalRef}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-3 sm:p-4"
          onClick={handleBackdropClick}
        >
          <div className="bg-white dark:bg-[#040911] border border-slate-200 dark:border-sky-400/25 rounded-2xl shadow-[0_0_50px_rgba(56,189,248,0.22)] w-full max-w-2xl overflow-y-auto max-h-[90vh] relative">
            {/* Close Button */}
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-3 right-3 text-slate-700 dark:text-gray-300 hover:text-black dark:hover:text-white bg-slate-200/80 dark:bg-white/10 hover:bg-slate-300 dark:hover:bg-white/20 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 text-xl font-bold focus:outline-none z-10"
              aria-label="Close modal"
            >
              &times;
            </button>
            <div className="flex flex-col p-4 sm:p-7">
              {/* Project Image */}
              <div className="w-full bg-slate-100 dark:bg-gray-950 rounded-xl overflow-hidden border border-slate-200 dark:border-white/10 mb-4 sm:mb-5 aspect-video max-h-64">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title + " preview"}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Title */}
              <h3 className="text-lg sm:text-2xl font-bold text-slate-900 dark:text-white mb-2">
                {selectedProject.title}
              </h3>

              {/* Description */}
              <p className="text-slate-600 dark:text-gray-300 text-xs sm:text-sm md:text-base leading-relaxed mb-4 sm:mb-5">
                {selectedProject.description}
              </p>

              {/* Technology tags */}
              <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-5 sm:mb-7">
                {selectedProject.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="bg-sky-500/10 border border-sky-500/25 dark:border-[#38bdf8]/25 text-[11px] sm:text-xs font-semibold text-sky-700 dark:text-sky-300 rounded-full px-2.5 py-1"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-2.5 sm:gap-4 w-full mt-auto">
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-slate-900 hover:bg-slate-800 dark:bg-neutral-900 dark:hover:bg-neutral-800 text-white border border-slate-700 dark:border-white/10 py-2.5 sm:py-3 rounded-xl text-center text-sm sm:text-base font-bold tracking-wide transition-all"
                >
                  View Code
                </a>
                <a
                  href={selectedProject.webapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-gradient-to-r from-sky-500 to-sky-600 dark:from-sky-400 dark:to-sky-600 hover:opacity-90 text-white dark:text-black py-2.5 sm:py-3 rounded-xl text-center text-sm sm:text-base font-bold tracking-wide shadow-lg shadow-sky-400/20 transition-all"
                >
                  View Live
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Work;
