import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar/Navbar";
import About from "./components/About/About";
import Skills from "./components/Skills/Skills";
import Experience from "./components/Experience/Experience";
import Work from "./components/Work/Work";
import Education from "./components/Education/Education";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";
import BlurBlob from './components/BlurBlob';

const App = () => {
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem("theme");
    return saved ? saved === "dark" : true;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", isDark ? "#000000" : "#f8fafc");
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark((prev) => !prev);

  return (
    <div className="bg-slate-50 dark:bg-black text-slate-900 dark:text-white relative overflow-hidden min-h-screen transition-colors duration-300">
      {/* Decorative Glow Blobs */}
      <BlurBlob position={{ top: '20%', left: '15%' }} size={{ width: '25%', height: '30%' }} />
      <BlurBlob position={{ top: '55%', left: '85%' }} size={{ width: '30%', height: '40%' }} />
      <BlurBlob position={{ top: '85%', left: '20%' }} size={{ width: '25%', height: '35%' }} />

      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0284c714_1px,transparent_1px),linear-gradient(to_bottom,#0284c714_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#38bdf818_1px,transparent_1px),linear-gradient(to_bottom,#38bdf818_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none"></div>
      
      <div className="relative pt-14 md:pt-20">
        <Navbar isDark={isDark} toggleTheme={toggleTheme} />
        <About />
        <Skills />
        <Experience />
        <Work />
        <Education />
        <Contact isDark={isDark} />
        <Footer />
      </div>
    </div>
  );
};

export default App;
