// "use client";

// import { useRef, useState } from "react";
// import { motion, useInView, AnimatePresence } from "framer-motion";
// import { FiGithub, FiExternalLink } from "react-icons/fi";

// const projects = [
//   {
//     id: 1,
//     title: "NovaDash",
//     category: "Full Stack",
//     description:
//       "A real-time analytics dashboard for SaaS companies. Built with Next.js, Prisma, and WebSockets. Handles 1M+ events/day with sub-100ms latency.",
//     tech: ["Next.js", "TypeScript", "Prisma", "WebSocket", "PostgreSQL"],
//     github: "#",
//     live: "#",
//     featured: true,
//     year: "2024",
//     color: "#F5A623",
//   },
//   {
//     id: 2,
//     title: "Verse AI",
//     category: "AI / ML",
//     description:
//       "AI-powered writing assistant that helps developers write better documentation. Trained on 10k+ open-source projects using GPT-4 fine-tuning.",
//     tech: ["Python", "OpenAI", "React", "FastAPI", "Redis"],
//     github: "#",
//     live: "#",
//     featured: true,
//     year: "2024",
//     color: "#60a5fa",
//   },
//   {
//     id: 3,
//     title: "FlowState",
//     category: "Mobile",
//     description:
//       "Productivity app for developers with Pomodoro timer, task management, and GitHub integration. 50k+ downloads on App Store.",
//     tech: ["React Native", "Expo", "Zustand", "GitHub API"],
//     github: "#",
//     live: "#",
//     featured: true,
//     year: "2023",
//     color: "#34d399",
//   },
//   {
//     id: 4,
//     title: "OpenGraph Studio",
//     category: "Tool",
//     description:
//       "Visual editor for generating dynamic OpenGraph images. Used by 5,000+ developers worldwide.",
//     tech: ["Next.js", "Satori", "Canvas API", "Tailwind"],
//     github: "#",
//     live: "#",
//     featured: false,
//     year: "2023",
//     color: "#f472b6",
//   },
//   {
//     id: 5,
//     title: "Hono Auth",
//     category: "Open Source",
//     description:
//       "Authentication middleware for Hono.js with support for JWT, OAuth2, and API keys. 2k+ GitHub stars.",
//     tech: ["TypeScript", "Hono.js", "JWT", "OAuth2"],
//     github: "#",
//     live: "#",
//     featured: false,
//     year: "2023",
//     color: "#a78bfa",
//   },
//   {
//     id: 6,
//     title: "CSS Grid Visualizer",
//     category: "Tool",
//     description:
//       "Interactive visual tool for learning and debugging CSS Grid layouts in real-time.",
//     tech: ["React", "CSS Grid", "CodeMirror", "Vite"],
//     github: "#",
//     live: "#",
//     featured: false,
//     year: "2022",
//     color: "#fb923c",
//   },
// ];

// export default function Projects() {
//   const ref = useRef(null);
//   const inView = useInView(ref, { once: true, margin: "-100px" });
//   const [filter, setFilter] = useState("All");
//   const categories = ["All", "Full Stack", "AI / ML", "Mobile", "Tool", "Open Source"];

//   const filtered =
//     filter === "All" ? projects : projects.filter((p) => p.category === filter);

//   return (
//     <section id="projects" className="py-28 px-6 md:px-12 max-w-6xl mx-auto">
//       <motion.div
//         ref={ref}
//         initial={{ opacity: 0 }}
//         animate={inView ? { opacity: 1 } : {}}
//         transition={{ duration: 0.5 }}
//       >
//         {/* Section header */}
//         <motion.div
//           initial={{ opacity: 0, y: 40 }}
//           animate={inView ? { opacity: 1, y: 0 } : {}}
//           transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
//           className="flex items-center gap-4 mb-8"
//         >
//           <span className="font-mono text-accent text-sm">  </span>
//           <h2 className="font-display font-bold text-4xl md:text-5xl">Projects</h2>
//           <div className="h-px flex-1 max-w-[120px] bg-border" />
//         </motion.div>

//         {/* Filter tabs */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={inView ? { opacity: 1, y: 0 } : {}}
//           transition={{ delay: 0.2 }}
//           className="flex flex-wrap gap-2 mb-12"
//         >
//           {categories.map((cat) => (
//             <button
//               key={cat}
//               onClick={() => setFilter(cat)}
//               className={`font-mono text-xs px-4 py-2 border transition-all duration-200 tracking-wider ${
//                 filter === cat
//                   ? "border-accent bg-accent text-background"
//                   : "border-border text-muted hover:border-accent hover:text-accent"
//               }`}
//             >
//               {cat}
//             </button>
//           ))}
//         </motion.div>

//         {/* Featured projects */}
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
//           <AnimatePresence mode="popLayout">
//             {filtered
//               .filter((p) => p.featured)
//               .map((project, i) => (
//                 <motion.div
//                   key={project.id}
//                   layout
//                   initial={{ opacity: 0, scale: 0.9 }}
//                   animate={{ opacity: 1, scale: 1 }}
//                   exit={{ opacity: 0, scale: 0.9 }}
//                   transition={{ duration: 0.4, delay: i * 0.1 }}
//                   className="group relative bg-surface border border-border hover:border-accent/50 transition-all duration-300 p-7 overflow-hidden"
//                 >
//                   {/* Background accent */}
//                   <div
//                     className="absolute top-0 right-0 w-32 h-32 opacity-[0.04] blur-2xl rounded-full transition-all duration-500 group-hover:opacity-[0.08] group-hover:scale-150"
//                     style={{ background: project.color }}
//                   />

//                   <div className="relative z-10">
//                     <div className="flex items-start justify-between mb-4">
//                       <div>
//                         <span
//                           className="font-mono text-xs tracking-wider uppercase px-2 py-1 rounded-sm"
//                           style={{ color: project.color, background: `${project.color}15` }}
//                         >
//                           {project.category}
//                         </span>
//                         <span className="font-mono text-xs text-muted ml-3">{project.year}</span>
//                       </div>
//                       <div className="flex gap-3">
//                         <a href={project.github} className="text-muted hover:text-accent transition-colors">
//                           <FiGithub size={16} />
//                         </a>
//                         <a href={project.live} className="text-muted hover:text-accent transition-colors">
//                           <FiExternalLink size={16} />
//                         </a>
//                       </div>
//                     </div>

//                     <h3 className="font-display font-bold text-2xl mb-3 group-hover:text-accent transition-colors duration-200">
//                       {project.title}
//                     </h3>
//                     <p className="text-muted text-sm leading-relaxed mb-6">{project.description}</p>

//                     <div className="flex flex-wrap gap-2">
//                       {project.tech.map((t) => (
//                         <span key={t} className="font-mono text-xs text-muted">
//                           {t}
//                         </span>
//                       ))}
//                     </div>
//                   </div>
//                 </motion.div>
//               ))}
//           </AnimatePresence>
//         </div>

//         {/* Other projects */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
//           <AnimatePresence mode="popLayout">
//             {filtered
//               .filter((p) => !p.featured)
//               .map((project, i) => (
//                 <motion.div
//                   key={project.id}
//                   layout
//                   initial={{ opacity: 0, y: 20 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   exit={{ opacity: 0, y: 20 }}
//                   transition={{ duration: 0.4, delay: i * 0.05 }}
//                   className="group bg-surface border border-border hover:border-accent/50 transition-all duration-300 p-5"
//                 >
//                   <div className="flex items-start justify-between mb-3">
//                     <span
//                       className="font-mono text-xs tracking-wider"
//                       style={{ color: project.color }}
//                     >
//                       {project.category}
//                     </span>
//                     <div className="flex gap-2">
//                       <a href={project.github} className="text-muted hover:text-accent transition-colors">
//                         <FiGithub size={14} />
//                       </a>
//                       <a href={project.live} className="text-muted hover:text-accent transition-colors">
//                         <FiExternalLink size={14} />
//                       </a>
//                     </div>
//                   </div>
//                   <h3 className="font-display font-bold text-lg mb-2 group-hover:text-accent transition-colors duration-200">
//                     {project.title}
//                   </h3>
//                   <p className="text-muted text-xs leading-relaxed">{project.description}</p>
//                 </motion.div>
//               ))}
//           </AnimatePresence>
//         </div>
//       </motion.div>
//     </section>
//   );
// }





"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { FiGithub, FiExternalLink } from "react-icons/fi";

const projects = [
  {
    id: 1,
    title: "NovaDash",
    category: "Full Stack",
    description:
      "A real-time analytics dashboard for SaaS companies. Built with Next.js, Prisma, and WebSockets. Handles 1M+ events/day with sub-100ms latency.",
    tech: ["Next.js", "TypeScript", "Prisma", "WebSocket", "PostgreSQL"],
    github: "#",
    live: "#",
    featured: true,
    year: "2024",
    color: "#60a5fa", // Adjusted to blue-friendly tones
  },
  {
    id: 2,
    title: "Verse AI",
    category: "AI / ML",
    description:
      "AI-powered writing assistant that helps developers write better documentation. Trained on 10k+ open-source projects using GPT-4 fine-tuning.",
    tech: ["Python", "OpenAI", "React", "FastAPI", "Redis"],
    github: "#",
    live: "#",
    featured: true,
    year: "2024",
    color: "#a78bfa",
  },
  {
    id: 3,
    title: "FlowState",
    category: "Mobile",
    description:
      "Productivity app for developers with Pomodoro timer, task management, and GitHub integration. 50k+ downloads on App Store.",
    tech: ["React Native", "Expo", "Zustand", "GitHub API"],
    github: "#",
    live: "#",
    featured: true,
    year: "2023",
    color: "#34d399",
  },
  {
    id: 4,
    title: "OpenGraph Studio",
    category: "Tool",
    description:
      "Visual editor for generating dynamic OpenGraph images. Used by 5,000+ developers worldwide.",
    tech: ["Next.js", "Satori", "Canvas API", "Tailwind"],
    github: "#",
    live: "#",
    featured: false,
    year: "2023",
    color: "#f472b6",
  },
  {
    id: 5,
    title: "Hono Auth",
    category: "Open Source",
    description:
      "Authentication middleware for Hono.js with support for JWT, OAuth2, and API keys. 2k+ GitHub stars.",
    tech: ["TypeScript", "Hono.js", "JWT", "OAuth2"],
    github: "#",
    live: "#",
    featured: false,
    year: "2023",
    color: "#818cf8",
  },
  {
    id: 6,
    title: "CSS Grid Visualizer",
    category: "Tool",
    description:
      "Interactive visual tool for learning and debugging CSS Grid layouts in real-time.",
    tech: ["React", "CSS Grid", "CodeMirror", "Vite"],
    github: "#",
    live: "#",
    featured: false,
    year: "2022",
    color: "#fb923c",
  },
];

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [filter, setFilter] = useState("All");
  const categories = ["All", "Full Stack", "AI / ML", "Mobile", "Tool", "Open Source"];

  const filtered =
    filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="bg-[#020617] py-28 px-6 md:px-12">
      <motion.div
        ref={ref}
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.5 }}
        className="max-w-6xl mx-auto"
      >
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center gap-6 mb-12"
        >
          <h2 className="font-black text-4xl md:text-6xl text-white tracking-tighter uppercase">
            Work <span className="text-blue-500 italic font-serif lowercase">projects</span>
          </h2>
          <div className="h-[1px] flex-1 bg-gradient-to-r from-blue-500/30 to-transparent" />
          <span className="font-mono text-[10px] text-blue-400 tracking-[0.3em] uppercase hidden md:block">
            02 / work
          </span>
        </motion.div>

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap gap-3 mb-16"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`font-mono text-[10px] px-6 py-2 border transition-all duration-300 tracking-[0.2em] uppercase rounded-full ${
                filter === cat
                  ? "border-blue-500 bg-blue-500 text-white"
                  : "border-blue-500/20 text-blue-100/40 hover:border-blue-500/50 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Featured projects */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <AnimatePresence mode="popLayout">
            {filtered
              .filter((p) => p.featured)
              .map((project, i) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="group relative bg-blue-900/10 backdrop-blur-md border border-blue-500/10 hover:border-blue-500/40 transition-all duration-500 p-8 rounded-2xl overflow-hidden"
                >
                  {/* Glowing background effect */}
                  <div
                    className="absolute -top-24 -right-24 w-64 h-64 opacity-[0.08] blur-[80px] rounded-full transition-all duration-700 group-hover:opacity-[0.15] group-hover:scale-110"
                    style={{ background: project.color }}
                  />

                  <div className="relative z-10">
                    <div className="flex items-start justify-between mb-6">
                      <div className="flex flex-col gap-1">
                        <span
                          className="font-mono text-[10px] tracking-[0.2em] uppercase font-bold"
                          style={{ color: project.color }}
                        >
                          {project.category}
                        </span>
                        <span className="font-mono text-[10px] text-blue-100/30 uppercase tracking-widest">{project.year}</span>
                      </div>
                      <div className="flex gap-4">
                        <a href={project.github} className="text-blue-100/40 hover:text-blue-400 transition-colors">
                          <FiGithub size={18} />
                        </a>
                        <a href={project.live} className="text-blue-100/40 hover:text-blue-400 transition-colors">
                          <FiExternalLink size={18} />
                        </a>
                      </div>
                    </div>

                    <h3 className="text-white font-bold text-3xl mb-4 group-hover:text-blue-400 transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="text-blue-100/60 text-sm leading-relaxed mb-8 h-12 line-clamp-2">{project.description}</p>

                    <div className="flex flex-wrap gap-x-4 gap-y-2 border-t border-blue-500/10 pt-6">
                      {project.tech.map((t) => (
                        <span key={t} className="font-mono text-[10px] text-blue-500/80 uppercase tracking-wider">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
          </AnimatePresence>
        </div>

        {/* Small projects grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {filtered
              .filter((p) => !p.featured)
              .map((project, i) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="group bg-blue-900/5 border border-blue-500/5 hover:border-blue-500/30 hover:bg-blue-900/10 transition-all duration-300 p-6 rounded-xl"
                >
                  <div className="flex items-start justify-between mb-4">
                    <span
                      className="font-mono text-[9px] tracking-[0.2em] uppercase font-bold"
                      style={{ color: project.color }}
                    >
                      {project.category}
                    </span>
                    <div className="flex gap-3">
                      <a href={project.github} className="text-blue-100/20 hover:text-blue-400 transition-colors">
                        <FiGithub size={14} />
                      </a>
                      <a href={project.live} className="text-blue-100/20 hover:text-blue-400 transition-colors">
                        <FiExternalLink size={14} />
                      </a>
                    </div>
                  </div>
                  <h3 className="text-white font-bold text-lg mb-2 group-hover:text-blue-400 transition-colors duration-200">
                    {project.title}
                  </h3>
                  <p className="text-blue-100/40 text-xs leading-relaxed line-clamp-3">{project.description}</p>
                </motion.div>
              ))}
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
}
