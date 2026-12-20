import React from "react";
import { FaLinkedin, FaGithub } from "react-icons/fa";

const Footer = () => {
  // Smooth scroll function
  const handleScroll = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="text-slate-800 dark:text-white py-6 sm:py-8 px-4 sm:px-6 md:px-[7vw] lg:px-[14vw] border-t border-slate-200 dark:border-white/10">
      <div className="container mx-auto text-center">
        {/* Name / Logo */}
        <h2 className="text-lg sm:text-xl font-semibold text-sky-600 dark:text-[#38bdf8]">
          Anuj Kumar
        </h2>

        {/* Navigation Links - Responsive */}
        <nav className="flex flex-wrap justify-center gap-x-4 gap-y-1.5 sm:gap-x-6 mt-3">
          {[
            { name: "About", id: "about" },
            { name: "Skills", id: "skills" },
            { name: "Experience", id: "experience" },
            { name: "Projects", id: "work" },
            { name: "Education", id: "education" },
            { name: "Contact", id: "contact" },
          ].map((item, index) => (
            <button
              key={index}
              onClick={() => handleScroll(item.id)}
              className="text-slate-600 dark:text-gray-300 hover:text-sky-600 dark:hover:text-[#38bdf8] text-xs sm:text-sm transition-colors"
            >
              {item.name}
            </button>
          ))}
        </nav>

        {/* Social Media Icons - Responsive */}
        <div className="flex justify-center space-x-5 mt-4">
          {[
            {
              icon: <FaLinkedin />,
              link: "https://www.linkedin.com/in/anuj-kumar-nishad",
              label: "LinkedIn",
            },
            {
              icon: <FaGithub />,
              link: "https://github.com/anuj9569",
              label: "GitHub",
            },
          ].map((item, index) => (
            <a
              key={index}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={item.label}
              className="text-xl text-slate-700 dark:text-gray-300 hover:text-sky-600 dark:hover:text-[#38bdf8] transition-transform transform hover:scale-110"
            >
              {item.icon}
            </a>
          ))}
        </div>

        {/* Copyright Text */}
        <p className="text-xs sm:text-sm text-slate-500 dark:text-gray-400 mt-4">
          © 2026 Anuj Kumar. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
