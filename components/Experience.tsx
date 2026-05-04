// "use client";

// import { useRef, useState } from "react";
// import { motion, useInView, AnimatePresence } from "framer-motion";

// const experiences = [
//   {
//     company: "TechCorp",
//     role: "Senior Full Stack Engineer",
//     period: "2022 — Present",
//     type: "Full-time",
//     description:
//       "Leading the development of a next-gen analytics platform used by 500+ enterprise clients. Architected a microservices migration that reduced infrastructure costs by 40%. Mentoring a team of 6 engineers.",
//     achievements: [
//       "Reduced page load times by 65% through aggressive code splitting and edge caching",
//       "Built real-time collaboration features serving 10k concurrent users",
//       "Led migration from monolith to microservices architecture",
//     ],
//     tech: ["Next.js", "TypeScript", "Go", "Kubernetes", "PostgreSQL"],
//   },
//   {
//     company: "StartupXYZ",
//     role: "Full Stack Developer",
//     period: "2020 — 2022",
//     type: "Full-time",
//     description:
//       "First engineering hire at a Series A startup. Built the entire product from scratch, growing it to 50k users. Shipped 200+ features across web and mobile platforms.",
//     achievements: [
//       "Built and launched the core product in 3 months",
//       "Grew engineering team from 1 to 8 engineers",
//       "Achieved 99.9% uptime through robust monitoring and failover systems",
//     ],
//     tech: ["React", "Node.js", "React Native", "AWS", "MongoDB"],
//   },
//   {
//     company: "Freelance",
//     role: "Frontend Developer",
//     period: "2019 — 2020",
//     type: "Contract",
//     description:
//       "Worked with 15+ clients across e-commerce, fintech, and media industries. Delivered high-performance web applications and design systems.",
//     achievements: [
//       "Delivered 15+ projects across diverse industries",
//       "Built reusable component library used across 5 client projects",
//       "Improved Core Web Vitals scores by average of 45% for all clients",
//     ],
//     tech: ["React", "Vue.js", "Gatsby", "Sass", "Figma"],
//   },
// ];

// export default function Experience() {
//   const ref = useRef(null);
//   const inView = useInView(ref, { once: true, margin: "-100px" });
//   const [active, setActive] = useState(0);

//   return (
//     <section id="experience" className="py-28 px-6 md:px-12 max-w-6xl mx-auto">
//       <motion.div ref={ref}>
//         <motion.div
//           initial={{ opacity: 0, y: 40 }}
//           animate={inView ? { opacity: 1, y: 0 } : {}}
//           transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
//           className="flex items-center gap-4 mb-16"
//         >
//           <span className="font-mono text-accent text-sm">  </span>
//           <h2 className="font-display font-bold text-4xl md:text-5xl">Experience</h2>
//           <div className="h-px flex-1 max-w-[120px] bg-border" />
//         </motion.div>

//         <div className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-0 md:gap-12">
//           {/* Company tabs */}
//           <motion.div
//             initial={{ opacity: 0, x: -30 }}
//             animate={inView ? { opacity: 1, x: 0 } : {}}
//             transition={{ delay: 0.2, duration: 0.6 }}
//             className="flex md:flex-col overflow-x-auto md:overflow-visible border-b md:border-b-0 md:border-l border-border mb-8 md:mb-0"
//           >
//             {experiences.map((exp, i) => (
//               <button
//                 key={exp.company}
//                 onClick={() => setActive(i)}
//                 className={`relative px-5 py-3 text-left font-mono text-sm whitespace-nowrap transition-all duration-200 ${
//                   active === i
//                     ? "text-accent"
//                     : "text-muted hover:text-foreground hover:bg-surface"
//                 }`}
//               >
//                 {active === i && (
//                   <motion.div
//                     layoutId="tab-indicator"
//                     className="absolute left-0 top-0 bottom-0 w-0.5 bg-accent md:block hidden"
//                   />
//                 )}
//                 {exp.company}
//               </button>
//             ))}
//           </motion.div>

//           {/* Content */}
//           <AnimatePresence mode="wait">
//             <motion.div
//               key={active}
//               initial={{ opacity: 0, x: 20 }}
//               animate={{ opacity: 1, x: 0 }}
//               exit={{ opacity: 0, x: -20 }}
//               transition={{ duration: 0.3 }}
//             >
//               <div className="mb-1">
//                 <h3 className="font-display font-bold text-2xl">
//                   {experiences[active].role}{" "}
//                   <span className="text-accent">@ {experiences[active].company}</span>
//                 </h3>
//               </div>
//               <div className="flex items-center gap-3 mb-6">
//                 <span className="font-mono text-xs text-muted">{experiences[active].period}</span>
//                 <span className="font-mono text-xs border border-border text-muted px-2 py-0.5">
//                   {experiences[active].type}
//                 </span>
//               </div>

//               <p className="text-muted leading-relaxed mb-6">{experiences[active].description}</p>

//               <ul className="space-y-3 mb-8">
//                 {experiences[active].achievements.map((ach, i) => (
//                   <li key={i} className="flex items-start gap-3 text-sm text-muted">
//                     <span className="text-accent mt-0.5 shrink-0">▸</span>
//                     {ach}
//                   </li>
//                 ))}
//               </ul>

//               <div className="flex flex-wrap gap-2">
//                 {experiences[active].tech.map((t) => (
//                   <span
//                     key={t}
//                     className="font-mono text-xs text-accent border border-accent/30 px-3 py-1"
//                   >
//                     {t}
//                   </span>
//                 ))}
//               </div>
//             </motion.div>
//           </AnimatePresence>
//         </div>
//       </motion.div>
//     </section>
//   );
// }





"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

const experiences = [
  {
    company: "EDXcellence",
    role: "Full Stack Web Development Intern",
    period: "20/01/26 — 20/03/26",
    type: "Full-time (Remote) ",
    description:
      "Leading the development of a next-gen analytics platform used by 500+ enterprise clients. Architected a microservices migration that reduced infrastructure costs by 40%. Mentoring a team of 6 engineers.",
    achievements: [
      "Built and launched the core product in 3 months",
      "Grew engineering team from 1 to 8 engineers",
      "Achieved 99.9% uptime through robust monitoring and failover systems",
    ],
    tech: ["Node.js", "React","React Native", "AWS", "MongoDB", "Render"],
  },
  {
    company: "Bluestock Fintech",
    role: "Software Development Engineer Intern",
    period: "01/08/25 — 30/09/25",
    type: "Full-time (Remote)",
    description:
      "First engineering hire at a Series A startup. Built the entire product from scratch, growing it to 50k users. Shipped 200+ features across web and mobile platforms.",
    achievements: [
      "Reduced page load times by 65% through aggressive code splitting and edge caching",
      "Built real-time collaboration features serving 10k concurrent users",
      "Led migration from monolith to microservices architecture",
    ],
    tech: ["TypeScript", "Next.js", "Docker", "AWS", "LangChain","PostgreSQL","WebRTC / Socket.io"],
  },
  {
    company: "Freelance",
    role: "Frontend Developer",
    period: "2019 — 2020",
    type: "Contract",
    description:
      "Worked with 15+ clients across e-commerce, fintech, and media industries. Delivered high-performance web applications and design systems.",
    achievements: [
      "Delivered 15+ projects across diverse industries",
      "Built reusable component library used across 5 client projects",
      "Improved Core Web Vitals scores by average of 45% for all clients",
    ],
    tech: ["React", "Vue.js", "Gatsby", "Sass", "Figma"],
  },
];

export default function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [active, setActive] = useState(0);

  return (
    <section id="experience" className="bg-[#020617] py-32 px-6 md:px-12">
      <motion.div ref={ref} className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center gap-6 mb-20"
        >
          <h2 className="font-black text-4xl md:text-6xl text-white tracking-tighter uppercase">
            Career <span className="text-blue-500 italic font-serif lowercase">history</span>
          </h2>
          <div className="h-[1px] flex-1 bg-gradient-to-r from-blue-500/30 via-blue-500/10 to-transparent" />
          <span className="font-mono text-[10px] text-blue-400 tracking-[0.3em] uppercase hidden md:block">
            04 / Experience
          </span>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-12">
          {/* Company tabs */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="flex md:flex-col overflow-x-auto md:overflow-visible border-b md:border-b-0 md:border-l border-blue-900/40 mb-8 md:mb-0 scrollbar-hide"
          >
            {experiences.map((exp, i) => (
              <button
                key={exp.company}
                onClick={() => setActive(i)}
                className={`relative px-6 py-4 text-left font-mono text-xs tracking-widest uppercase transition-all duration-300 ${
                  active === i
                    ? "text-blue-400 bg-blue-500/5"
                    : "text-blue-100/30 hover:text-white hover:bg-white/5"
                }`}
              >
                {active === i && (
                  <motion.div
                    layoutId="active-tab"
                    className="absolute left-0 top-0 bottom-0 w-0.5 bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.5)] md:block hidden"
                  />
                )}
                {exp.company}
              </button>
            ))}
          </motion.div>

          {/* Content */}
          <div className="min-h-[400px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4, ease: "circOut" }}
              >
                <div className="mb-4">
                  <h3 className="text-white font-bold text-3xl tracking-tight">
                    {experiences[active].role}{" "}
                    <span className="text-blue-500 font-serif italic ml-2">@ {experiences[active].company}</span>
                  </h3>
                </div>

                <div className="flex items-center gap-4 mb-8">
                  <span className="font-mono text-[10px] text-blue-400 bg-blue-500/10 px-3 py-1 rounded-full border border-blue-500/20 uppercase tracking-widest">
                    {experiences[active].period}
                  </span>
                  <span className="font-mono text-[10px] text-blue-100/40 uppercase tracking-widest">
                    {experiences[active].type}
                  </span>
                </div>

                <p className="text-blue-100/60 text-lg leading-relaxed mb-8 max-w-3xl">
                  {experiences[active].description}
                </p>

                <ul className="space-y-4 mb-10">
                  {experiences[active].achievements.map((ach, i) => (
                    <li key={i} className="flex items-start gap-4 text-blue-100/80 group">
                      <span className="text-blue-500 mt-1.5 shrink-0 transition-transform group-hover:translate-x-1">▸</span>
                      <span className="text-sm md:text-base leading-relaxed">{ach}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-3">
                  {experiences[active].tech.map((t) => (
                    <span
                      key={t}
                      className="font-mono text-[10px] text-blue-100/60 bg-blue-900/20 border border-blue-500/10 px-4 py-2 rounded-md hover:border-blue-500/40 transition-colors"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </section>
  );
}