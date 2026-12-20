// Skills Section Logo's
import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';
import sassLogo from './assets/tech_logo/sass.png';
import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';
import reduxLogo from './assets/tech_logo/redux.png';
import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';
import bootstrapLogo from './assets/tech_logo/bootstrap.png';
import nodejsLogo from './assets/tech_logo/nodejs.png';
import expressjsLogo from './assets/tech_logo/express.png';
import mysqlLogo from './assets/tech_logo/mysql.png';
import mongodbLogo from './assets/tech_logo/mongodb.png';
import firebaseLogo from './assets/tech_logo/firebase.png';
import cLogo from './assets/tech_logo/c.png';
import cppLogo from './assets/tech_logo/cpp.png';
import javaLogo from './assets/tech_logo/java.png';
import pythonLogo from './assets/tech_logo/python.png';
import SQLLogo from './assets/tech_logo/sql.png';
import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import vscodeLogo from './assets/tech_logo/vscode.png';
import postmanLogo from './assets/tech_logo/postman.png';
import mcLogo from './assets/tech_logo/mc.png';
import netlifyLogo from './assets/tech_logo/netlify.png';
import vercelLogo from './assets/tech_logo/vercel.png';
import mssqlLogo from './assets/tech_logo/mssql.png';
import chatly from './assets/work_logo/chatly.png';
import Shifra from './assets/work_logo/shifra.png';

// Experience Section Logo's
import techpileLogo from './assets/company_logo/techpile_logo.jpg';

// Education Section Logo's
import rrgiLogo from './assets/education_logo/rrgi_logo.png';
import upboard from './assets/education_logo/up_board_logo.png';

// Project Section Logo's
import interviewAILogo from './assets/work_logo/interview_ai.png';
import weatherlogo from './assets/work_logo/weather_forecast.png';
import rps from './assets/work_logo/rps_game.png';
import ttt from './assets/work_logo/ttt_game.png';
import aiGeneratorLogo from './assets/work_logo/ai_generator.png';
import foodibaeLogo from './assets/work_logo/foodibae.png';



export const SkillsInfo = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
      { name: 'SASS', logo: sassLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'React JS', logo: reactjsLogo },
      { name: 'Redux', logo: reduxLogo },
      { name: 'Tailwind CSS', logo: tailwindcssLogo },
      { name: 'Bootstrap', logo: bootstrapLogo },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Node JS', logo: nodejsLogo },
      { name: 'Express JS', logo: expressjsLogo },
      { name: 'MySQL', logo: mysqlLogo },
      { name: 'MongoDB', logo: mongodbLogo },
      { name: 'Firebase', logo: firebaseLogo },
      { name: 'MSSQL', logo: mssqlLogo },
    ],
  },
  {
    title: 'Languages',
    skills: [
      { name: 'C', logo: cLogo },
      { name: 'C++', logo: cppLogo },
      { name: 'Java', logo: javaLogo },
      { name: 'Python', logo: pythonLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'SQL', logo: SQLLogo },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'VS Code', logo: vscodeLogo },
      { name: 'Postman', logo: postmanLogo },
      { name: 'Compass', logo: mcLogo },
      { name: 'Vercel', logo: vercelLogo },
      { name: 'Netlify', logo: netlifyLogo },
    ],
  },
];

export const experiences = [
  {
    id: 0,
    img: techpileLogo,
    role: "Fullstack Developer",
    company: "Techpile Technology pvt ltd Lucknow",
    date: "June 2025 - August 2025",
    desc: "Developed dynamic and scalable web applications using the MERN stack, handling both frontend and backend development. Collaborated with cross-functional teams to build responsive UI, implement RESTful APIs, and optimize application performance in an agile environment.",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "React JS",
      "Node JS",
      "Express JS",
      "Tailwind CSS",
      "Bootstrap",
      "MongoDb",
      "Redux",
    ],
  }
];

export const education = [
  {
    id: 0,
    img: rrgiLogo,
    school: "RR Group Of Institutions",
    date: "Aug 2022 - July 2026",
    grade: "7.6 CGPA",
    desc: "I am persuing Bachelor Of Technology (BTech) in Computer Science Engineering from AKTU University, Lucknow. During my time at AKTU, I gained a strong foundation in programming, software development, and computer science principles. I have studied courses such as Data Structures, Algorithms, Object-Oriented Programming, Database Management Systems, Web Development, and Software Engineering. I actively participated in various workshops and technical events, which enhanced my skills and knowledge. ",
    degree: "Bachelor of Technology - CSE(AIML)",
  },
  {
    id: 2,
    img: upboard,
    school: "Ch. VSBV Inter College, Auraiya",
    date: "2022",
    grade: "80.80%",
    gradeLabel: "Percentage",
    desc: "I completed my class 12 education from Ch. VSBV Inter College (Chaudhary Vishambhar Singh Bharatiya Vidyalaya Inter College), Auraiya, Uttar Pradesh, under the UP Board, where I studied Physics, Chemistry, and Mathematics (PCM).",
    degree: "UP Board (XII) - PCM",
  },
  {
    id: 3,
    img: upboard,
    school: "SGRTD Inter College, Kanpur Dehat",
    date: "2019",
    grade: "81.33%",
    gradeLabel: "Percentage",
    desc: "I completed my class 10 education from SGRTD Inter College, Sihura, Kanpur Dehat, Uttar Pradesh, under the UP Board.",
    degree: "UP Board (X)",
  },
];

export const projects = [
  {
    id: 0,
    title: "Interview AI - Interview Preparation Platform",
    description:
      "Interview AI is a comprehensive web application designed to help job candidates prepare for interviews by analyzing target job descriptions and aligning them with the candidate's unique profile (extracted from a resume PDF/DOCX or self-description). By leveraging the cutting-edge Google Gemini AI (via the Google GenAI SDK), the application assesses profile alignment, identifies key skill gaps, generates custom technical and behavioral questions (with model answers), outputs a personalized preparation road map, and exports an ATS-friendly, single-page resume tailored directly to the target role.",
    image: interviewAILogo,
    tags: ["React.js", "Node.js", "Express.js", "MongoDB", "Google Gemini AI", "GenAI SDK"],
    github: "https://github.com/anuj9569",
    webapp: "https://interview-ai-frontend-kc0j.onrender.com/login",
  },
  {
    id: 1,
    title: "Chatly-A Realtime Chat Website",
    description:
      "I built a real-time chat application using the MERN stack (MongoDB, Express.js, React.js, Node.js) with Socket.IO for instant communication. The app allows users to securely register and log in, chat with other online users, and see live updates of user availability. Messages are delivered instantly and stored in MongoDB for persistence, ensuring conversations are not lost on refresh. The frontend, built with React.js, provides a responsive and modern user interface, while the backend uses Node.js and Express.js to handle APIs and WebSocket connections. This project demonstrates seamless integration of real-time features, authentication, and scalable architecture in a full-stack application..",
    image: chatly,
    tags: ["MongoDB", "Express.js", "React.js", "Node.js"],
    github: "https://github.com/anuj9569",
    webapp: "https://realtimechatapp-frontend-pnmu.onrender.com/login",
  },
  {
    id: 2,
    title: "AI Content Generator",
    description:
      "A secure MERN Stack web application that allows authenticated users to generate AI-powered product content based on product details, copy outputs in a single click, and manage history records.",
    image: aiGeneratorLogo,
    tags: ["React.js", "Node.js", "Express.js", "MongoDB", "Gemini API", "Tailwind CSS"],
    github: "https://github.com/anuj9569",
    webapp: "https://ai-content-genrator-1.onrender.com/login",
  },
  {
    id: 3,
    title: "Shifra-AI-Virtual-Assistant",
    description:
      "Shifra is a browser-based, voice-enabled AI assistant built with React.js and Gemini API. It offers natural, conversational interaction through speech recognition, intelligent responses, and expressive voice output—all wrapped in a sleek, responsive UI.",
    image: Shifra,
    tags: ["React.js", "JavaScript", "HTML", "CSS", "Gemini APIs"],
    github: "https://github.com/anuj9569",
    webapp: "https://samagrashifraai.netlify.app/",
  },
  {
    id: 4,
    title: "Weather Forecast",
    description:
      "A simple and dynamic weather forecast application using the OpenWeatherMap API.This project provides real-time weather updates for any city entered by the user. It features dynamic UI elements, weather icons based on conditions, and a responsive design to ensure seamless access across devices.",
    image: weatherlogo,
    tags: ["HTML", "CSS", "JavaScript", "API"],
    github: "https://github.com/anuj9569",
    webapp: "https://samagra12725.github.io/Weather-Forecast/",
  },
  {
    id: 5,
    title: " Rock Paper Scissors Game",
    description:
      "This is a Rock Paper Scissors game built using HTML, CSS, and JavaScript. Users can play against the computer, with real-time scoring and dynamic gameplay.",
    image: rps,
    tags: ["HTML", "CSS", "JavaScript", "Logic"],
    github: "https://github.com/anuj9569",
    webapp: " https://samagra12725.github.io/Rock-Paper-Scissor/",
  },
  {
    id: 6,
    title: " Tic Tac Toe Game ",
    description:
      "This is a simple Tic Tac Toe game built using HTML, CSS, and JavaScript. The game allows two players to take turns marking a 3×3 grid until one of them wins or the game ends in a draw..",
    image: ttt,
    tags: ["HTML", "CSS", "JavaScript", "Logic"],
    github: "https://github.com/anuj9569",
    webapp: " https://samagra12725.github.io/Tic-Tac-Toe/",
  },

  {
    id: 7,
    title: "Foodibae - Food Delivery Website",
    description:
      "A modern, responsive food delivery web app built with React & Vite. Browse categories, add to cart, and order meals with ease! 🍔🍕",
    image: foodibaeLogo,
    tags: ["React.js", "Vite", "Tailwind CSS", "React Router", "Context API"],
    github: "https://github.com/anuj9569",
    webapp: "https://foodibae.netlify.app/",
  },
];  