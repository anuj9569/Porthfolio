import React from "react";
import ReactTypingEffect from "react-typing-effect";
import profileImage from "../../assets/profile1.jpeg";

const About = () => {
  return (
    <section
      id="about"
      className="py-6 sm:py-10 px-4 sm:px-6 md:px-[7vw] lg:px-[14vw] font-sans mt-4 md:mt-14 lg:mt-20"
    >
      <div className="flex flex-col-reverse md:flex-row justify-between items-center gap-6 md:gap-10">
        {/* Left Side */}
        <div className="md:w-1/2 text-center md:text-left">
          {/* Greeting */}
          <h1 className="text-xl sm:text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-1 leading-tight">
            Hi, I am
          </h1>
          {/* Name */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 dark:text-white mb-2 sm:mb-3 leading-tight">
            Anuj Kumar
          </h2>
          {/* Skills Heading with Typing Effect */}
          <h3 className="text-base sm:text-xl md:text-2xl font-semibold mb-3 text-sky-600 dark:text-[#38bdf8] leading-tight min-h-[1.75rem]">
            <span className="text-slate-900 dark:text-white">I am a </span>
            <ReactTypingEffect
              text={[
                "Mern stack Developer",
                "Frontend Developer",
                "Backend Developer",
                "UI/UX Designer",
                "Coder",
              ]}
              speed={100}
              eraseSpeed={50}
              typingDelay={5}
              eraseDelay={2000}
              cursorRenderer={(cursor) => (
                <span className="text-sky-600 dark:text-[#38bdf8]">{cursor}</span>
              )}
            />
          </h3>
          {/* About Me Paragraph */}
          <p className="text-sm sm:text-base md:text-lg text-slate-600 dark:text-gray-400 mb-6 sm:mb-8 mt-3 sm:mt-5 leading-relaxed">
            I'm a full-stack developer with a sharp focus on the MERN
            stack—MongoDB, Express.js, React.js, and Node.js. I craft dynamic
            web applications using HTML, CSS, and JavaScript, and bring
            interfaces to life with modern tools like Bootstrap and Tailwind
            CSS. Alongside my web expertise, I'm proficient in programming
            languages like C, C++, Python, and SQL giving me versatility in
            both frontend and backend development.
          </p>
          {/* Resume Button */}
          <a
            href="/Anuj_Kumar_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-white dark:text-black py-2.5 px-7 sm:py-3 sm:px-8 rounded-full text-sm sm:text-base font-bold transition duration-300 transform hover:scale-105 bg-gradient-to-r from-sky-600 to-sky-400 dark:from-[#38bdf8] dark:to-[#7dd3fc] shadow-[0_0_18px_rgba(56,189,248,0.45)]"
          >
            RESUME
          </a>
        </div>

        {/* Right Side - Static Stable Photo (no tilt / no animation) */}
        <div className="md:w-1/2 flex justify-center md:justify-end">
          <div className="w-40 h-40 sm:w-56 sm:h-56 md:w-80 md:h-80 lg:w-[26rem] lg:h-[26rem] border-4 border-sky-500 dark:border-sky-400 rounded-full overflow-hidden shadow-[0_8px_24px_rgba(56,189,248,0.35)] flex-shrink-0">
            <img
              src={profileImage}
              alt="Anuj Kumar"
              draggable="false"
              className="w-full h-full object-cover object-top select-none"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
