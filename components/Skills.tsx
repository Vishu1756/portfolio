// "use client";

// import { useRef } from "react";
// import { motion, useInView } from "framer-motion";

// const skillCategories = [
//   {
//     title: "Frontend",
//     skills: [
//       { name: "React / Next.js", level: 95 },
//       { name: "TypeScript", level: 92 },
//       { name: "Tailwind CSS", level: 90 },
//       { name: "Framer Motion", level: 85 },
//       { name: "React Native", level: 80 },
//     ],
//   },
//   {
//     title: "Backend",
//     skills: [
//       { name: "Node.js", level: 90 },
//       { name: "Python / FastAPI", level: 82 },
//       { name: "PostgreSQL", level: 85 },
//       { name: "Redis", level: 78 },
//       { name: "GraphQL", level: 75 },
//     ],
//   },
//   {
//     title: "DevOps / Cloud",
//     skills: [
//       { name: "Docker / K8s", level: 80 },
//       { name: "AWS / Vercel", level: 85 },
//       { name: "CI/CD (GitHub Actions)", level: 88 },
//       { name: "Terraform", level: 70 },
//       { name: "Linux / Bash", level: 82 },
//     ],
//   },
// ];

// const marqueeItems = [
//   "React", "Next.js", "TypeScript", "Node.js", "PostgreSQL",
//   "Docker", "AWS", "Python", "GraphQL", "Redis",
//   "Tailwind", "Prisma", "Kubernetes", "Rust", "Go",
// ];

// export default function Skills() {
//   const ref = useRef(null);
//   const inView = useInView(ref, { once: true, margin: "-100px" });

//   return (
//     <section id="skills" className="py-28 overflow-hidden">
//       {/* Marquee */}
//       <div className="relative border-y border-border py-4 mb-20 overflow-hidden">
//         <div className="flex animate-marquee whitespace-nowrap">
//           {[...marqueeItems, ...marqueeItems].map((item, i) => (
//             <span key={i} className="inline-flex items-center gap-6 mx-6">
//               <span className="font-mono text-sm text-muted tracking-widest uppercase">{item}</span>
//               <span className="text-accent text-xs">✦</span>
//             </span>
//           ))}
//         </div>
//       </div>

//       <div className="px-6 md:px-12 max-w-6xl mx-auto">
//         <motion.div
//           ref={ref}
//           initial={{ opacity: 0, y: 40 }}
//           animate={inView ? { opacity: 1, y: 0 } : {}}
//           transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
//           className="flex items-center gap-4 mb-16"
//         >
//           <span className="font-mono text-accent text-sm">  </span>
//           <h2 className="font-display font-bold text-4xl md:text-5xl">Skills</h2>
//           <div className="h-px flex-1 max-w-[120px] bg-border" />
//         </motion.div>

//         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//           {skillCategories.map((category, ci) => (
//             <motion.div
//               key={category.title}
//               initial={{ opacity: 0, y: 50 }}
//               animate={inView ? { opacity: 1, y: 0 } : {}}
//               transition={{ delay: ci * 0.15, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
//               className="bg-surface border border-border p-6"
//             >
//               <h3 className="font-display font-bold text-lg mb-6 flex items-center gap-2">
//                 <span className="w-2 h-2 bg-accent rounded-full" />
//                 {category.title}
//               </h3>

//               <div className="space-y-5">
//                 {category.skills.map((skill, si) => (
//                   <div key={skill.name}>
//                     <div className="flex justify-between items-center mb-1.5">
//                       <span className="font-mono text-xs text-foreground/70">{skill.name}</span>
//                       <span className="font-mono text-xs text-accent">{skill.level}%</span>
//                     </div>
//                     <div className="h-px bg-border relative overflow-hidden">
//                       <motion.div
//                         className="absolute inset-y-0 left-0 bg-gradient-to-r from-accent to-accent-dim"
//                         initial={{ width: 0 }}
//                         animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
//                         transition={{
//                           duration: 1,
//                           delay: ci * 0.15 + si * 0.07 + 0.3,
//                           ease: [0.22, 1, 0.36, 1],
//                         }}
//                       />
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }





"use client";

import React, { useRef } from "react";
import { motion, useInView, Variants } from "framer-motion";

const skillCategories = [
  {
    title: "Frontend",
    skills: [
      { name: "React / Next.js", level: 95 },
      { name: "TypeScript", level: 92 },
      { name: "Tailwind CSS", level: 90 },
      { name: "Framer Motion", level: 85 },
      { name: "React Native", level: 80 },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Node.js", level: 90 },
      { name: "Python / FastAPI", level: 82 },
      { name: "PostgreSQL", level: 85 },
      { name: "Redis", level: 78 },
      { name: "GraphQL", level: 75 },
    ],
  },
  {
    title: "DevOps / Cloud",
    skills: [
      { name: "Docker / K8s", level: 80 },
      { name: "AWS / Vercel", level: 85 },
      { name: "CI/CD (GitHub Actions)", level: 88 },
      { name: "Terraform", level: 70 },
      { name: "Linux / Bash", level: 82 },
    ],
  },
];

const marqueeItems = [
  "React", "Next.js", "TypeScript", "Node.js", "PostgreSQL",
  "Docker", "AWS", "Python", "GraphQL", "Redis",
  "Tailwind", "Prisma", "Kubernetes", "Rust", "Go",
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

const itemVariants: Variants = {
  hidden: { y: 30, opacity: 0 },
  show: { 
    y: 0, 
    opacity: 1, 
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } 
  },
};

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section 
      id="skills" 
      className="relative py-32 bg-[#020617] overflow-hidden px-6 md:px-12"
    >
      {/* Dynamic Marquee */}
      <div className="absolute top-0 left-0 right-0 border-y border-blue-950/40 bg-[#020617] py-6 mb-20 overflow-hidden z-20">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className="inline-flex items-center gap-6 mx-6">
              <span className="font-mono text-[10px] text-blue-200/50 tracking-[0.3em] uppercase font-bold">
                {item}
              </span>
              <span className="text-blue-600 text-[10px]">✦</span>
            </span>
          ))}
        </div>
      </div>

      <motion.div
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={inView ? "show" : "hidden"}
        className="max-w-6xl mx-auto pt-24 relative z-10"
      >
        {/* Section Header */}
        <motion.div variants={itemVariants} className="flex items-center gap-6 mb-20">
          <h2 className="font-black text-4xl md:text-6xl text-white tracking-tighter uppercase">
            Core <span className="text-blue-500 italic font-serif lowercase">skills</span>
          </h2>
          <div className="h-[1px] flex-1 bg-gradient-to-r from-blue-500/30 via-blue-500/10 to-transparent" />
          <span className="font-mono text-[10px] text-blue-400 tracking-[0.3em] uppercase hidden md:block">
            03 / Capabilities
          </span>
        </motion.div>

        {/* Skill Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skillCategories.map((category, ci) => (
            <motion.div
              key={category.title}
              variants={itemVariants}
              transition={{ delay: ci * 0.15 + 0.3 }} // Fixed overlap with container delay
              className="group bg-blue-900/10 backdrop-blur-md border border-blue-500/10 p-8 rounded-xl hover:border-blue-500/30 transition-all duration-300 shadow-lg shadow-blue-950/20"
            >
              <h3 className="font-display font-bold text-xl text-white mb-8 flex items-center gap-3">
                <span className="w-2 h-2 bg-blue-500 rounded-full group-hover:scale-150 transition-transform duration-300" />
                {category.title}
              </h3>

              <div className="space-y-6">
                {category.skills.map((skill, si) => (
                  <div key={skill.name}>
                    <div className="flex justify-between items-center mb-2.5">
                      <span className="font-mono text-xs text-blue-100/70">{skill.name}</span>
                      <span className="font-mono text-xs text-blue-400">{skill.level}%</span>
                    </div>
                    {/* Simplified 1px Line Style */}
                    <div className="h-px bg-blue-950/60 relative overflow-hidden">
                      <motion.div
                        className="absolute inset-y-0 left-0 bg-blue-500"
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
                        transition={{
                          duration: 1.2,
                          delay: si * 0.08 + 0.6,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Subtle Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-[120px] pointer-events-none" />
    </section>
  );
}