import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import { FiMenu, FiX, FiSun, FiMoon } from "react-icons/fi";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const Navbar = ({ isDark, toggleTheme }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);

  // Detect scroll and change navbar background
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Smooth scroll function
  const handleMenuItemClick = (sectionId) => {
    setActiveSection(sectionId);
    setIsOpen(false);

    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  const menuItems = [
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "experience", label: "Experience" },
    { id: "work", label: "Projects" },
    { id: "education", label: "Education" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 px-4 sm:px-6 md:px-[7vw] lg:px-[14vw] ${
        isScrolled
          ? "bg-white/85 dark:bg-black/80 backdrop-blur-md shadow-md shadow-sky-500/10 border-b border-slate-200/70 dark:border-sky-400/15"
          : "bg-transparent"
      }`}
    >
      <div className="py-3 md:py-4 flex justify-between items-center">
        {/* Logo */}
        <button
          onClick={() => handleMenuItemClick("about")}
          className="text-base sm:text-lg font-semibold cursor-pointer whitespace-nowrap"
        >
          <span className="text-sky-600 dark:text-[#38bdf8]">&lt;</span>
          <span className="text-slate-900 dark:text-white">Anuj</span>
          <span className="text-sky-600 dark:text-[#38bdf8]">/</span>
          <span className="text-slate-900 dark:text-white">Kumar</span>
          <span className="text-sky-600 dark:text-[#38bdf8]">&gt;</span>
        </button>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-6 lg:space-x-7 text-sm lg:text-base text-slate-700 dark:text-gray-300">
          {menuItems.map((item) => (
            <li
              key={item.id}
              className={`cursor-pointer transition-colors hover:text-sky-600 dark:hover:text-[#38bdf8] ${
                activeSection === item.id
                  ? "text-sky-600 dark:text-[#38bdf8] font-semibold"
                  : ""
              }`}
            >
              <button onClick={() => handleMenuItemClick(item.id)}>
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Desktop Social + Theme Toggle */}
        <div className="hidden md:flex items-center space-x-3 lg:space-x-4">
          <a
            href="https://github.com/anuj9569"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-slate-700 dark:text-gray-300 hover:text-sky-600 dark:hover:text-[#38bdf8] transition-colors"
          >
            <FaGithub size={20} />
          </a>
          <a
            href="https://www.linkedin.com/in/anuj-kumar-nishad"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-slate-700 dark:text-gray-300 hover:text-sky-600 dark:hover:text-[#38bdf8] transition-colors"
          >
            <FaLinkedin size={20} />
          </a>
          <button
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            title={isDark ? "Light Mode" : "Dark Mode"}
            className="p-2 rounded-full border border-slate-300 dark:border-sky-400/30 bg-slate-100 dark:bg-neutral-900 text-slate-800 dark:text-[#38bdf8] hover:border-sky-500 dark:hover:border-[#38bdf8] transition-colors"
          >
            {isDark ? <FiSun size={17} /> : <FiMoon size={17} />}
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center space-x-2.5 md:hidden">
          <button
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className="p-2 rounded-full border border-slate-300 dark:border-sky-400/30 bg-slate-100 dark:bg-neutral-900 text-slate-800 dark:text-[#38bdf8]"
          >
            {isDark ? <FiSun size={17} /> : <FiMoon size={17} />}
          </button>
          <button
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            className="p-1 text-sky-600 dark:text-[#38bdf8]"
          >
            {isOpen ? <FiX className="text-2xl" /> : <FiMenu className="text-2xl" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="absolute top-full left-3 right-3 mt-1 bg-white/95 dark:bg-neutral-950/95 backdrop-blur-lg z-50 rounded-xl shadow-xl border border-slate-200 dark:border-sky-400/25 md:hidden overflow-hidden">
          <ul className="grid grid-cols-2 gap-1 p-3 text-sm text-slate-800 dark:text-gray-200">
            {menuItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => handleMenuItemClick(item.id)}
                  className={`w-full text-center py-2.5 px-3 rounded-lg transition-colors ${
                    activeSection === item.id
                      ? "bg-sky-500/15 text-sky-600 dark:text-[#38bdf8] font-semibold"
                      : "hover:bg-slate-100 dark:hover:bg-neutral-900"
                  }`}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
          <div className="flex justify-center items-center space-x-6 py-3 border-t border-slate-200 dark:border-white/10">
            <a
              href="https://github.com/anuj9569"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex items-center space-x-1.5 text-sm text-slate-700 dark:text-gray-300 hover:text-sky-600 dark:hover:text-[#38bdf8]"
            >
              <FaGithub size={18} />
              <span>GitHub</span>
            </a>
            <a
              href="https://www.linkedin.com/in/anuj-kumar-nishad"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex items-center space-x-1.5 text-sm text-slate-700 dark:text-gray-300 hover:text-sky-600 dark:hover:text-[#38bdf8]"
            >
              <FaLinkedin size={18} />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

Navbar.propTypes = {
  isDark: PropTypes.bool.isRequired,
  toggleTheme: PropTypes.func.isRequired,
};

export default Navbar;
