// "use client";

// import { useRef } from "react";
// import { motion, useInView } from "framer-motion";

// export default function About() {
//   const ref = useRef(null);
//   const inView = useInView(ref, { once: true, margin: "-100px" });

//   const containerVariants = {
//     hidden: { opacity: 0 },
//     show: {
//       opacity: 1,
//       transition: { staggerChildren: 0.15 },
//     },
//   };

//   const itemVariants = {
//     hidden: { opacity: 0, y: 40 },
//     show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
//   };

//   return (
//     <section id="about" className="py-28 px-6 md:px-12 max-w-6xl mx-auto">
//       <motion.div
//         ref={ref}
//         variants={containerVariants}
//         initial="hidden"
//         animate={inView ? "show" : "hidden"}
//       >
//         {/* Section header */}
//         <motion.div variants={itemVariants} className="flex items-center gap-4 mb-16">
//           <span className="font-mono text-accent text-sm">  </span>
//           <h2 className="font-display font-bold text-4xl md:text-5xl">About Me</h2>
//           <div className="h-px flex-1 max-w-[120px] bg-border" />
//         </motion.div>

//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
//           {/* Text */}
//           <div className="space-y-6">
//             {[
//               "I'm a full-stack developer with a passion for building products that live at the intersection of design and engineering. I believe great software isn't just functional — it's a craft.",
//               "With 5+ years of experience, I've worked across the entire stack — from pixel-perfect UIs to distributed backend systems. I care deeply about performance, accessibility, and developer experience.",
//               "When I'm not coding, you'll find me contributing to open source projects, writing technical articles, or exploring the mountains with my camera.",
//             ].map((text, i) => (
//               <motion.p
//                 key={i}
//                 variants={itemVariants}
//                 className="text-muted leading-relaxed"
//               >
//                 {text}
//               </motion.p>
//             ))}

//             <motion.div variants={itemVariants} className="pt-4">
//               <p className="font-mono text-sm text-foreground/60 mb-4 tracking-wider uppercase">
//                 Currently working with:
//               </p>
//               <div className="grid grid-cols-2 gap-2">
//                 {[
//                   "TypeScript",
//                   "Next.js",
//                   "Node.js",
//                   "PostgreSQL",
//                   "React Native",
//                   "Docker / K8s",
//                 ].map((tech) => (
//                   <div key={tech} className="flex items-center gap-2 font-mono text-sm text-muted">
//                     <span className="text-accent">▸</span>
//                     {tech}
//                   </div>
//                 ))}
//               </div>
//             </motion.div>
//           </div>

//           {/* Profile image / card */}
//           <motion.div variants={itemVariants} className="relative">
//             {/* Decorative frame */}
//             <div className="relative w-full max-w-sm mx-auto">
//               <div className="absolute inset-0 border border-accent translate-x-4 translate-y-4 z-0" />
//               <div className="relative z-10 bg-surface border border-border overflow-hidden aspect-[3/4]">
//                 {/* Placeholder avatar */}
//                 <div className="absolute inset-0 bg-gradient-to-br from-surface to-background flex items-center justify-center">
//                   <div className="text-center p-8">
//                     <div className="w-32 h-32 rounded-full bg-accent/10 border border-accent/30 flex items-center justify-center mx-auto mb-4">
//                       <span className="font-display font-bold text-5xl text-accent">AC</span>
//                     </div>
//                     <div className="font-mono text-xs text-muted tracking-widest uppercase">Full Stack Developer</div>
//                   </div>
//                 </div>
//                 {/* Overlay lines */}
//                 <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background to-transparent">
//                   <div className="font-display font-bold text-xl">Alex Chen</div>
//                   <div className="font-mono text-xs text-accent tracking-wider">@alexchen_dev</div>
//                 </div>
//               </div>

//               {/* Floating badge */}
//               <motion.div
//                 animate={{ y: [0, -6, 0] }}
//                 transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
//                 className="absolute -bottom-4 -right-4 bg-accent text-background font-mono text-xs font-bold px-4 py-2 z-20"
//               >
//                 Available for hire
//               </motion.div>
//             </div>
//           </motion.div>
//         </div>
//       </motion.div>
//     </section>
//   );
// }



"use client";

import React, { useRef } from "react";
import { motion, useInView, Variants } from "framer-motion";

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    show: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } 
    },
  };

  const techStack = [
    "TypeScript", "Next.js", "Node.js", 
    "PostgreSQL", "React Native", "Tailwind CSS"
  ];

  return (
    <section 
      id="about" 
      className="relative py-32 px-6 md:px-12 bg-[#020617] overflow-hidden"
    >
      {/* Background Ambient Glow */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none" />

      <motion.div
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={inView ? "show" : "hidden"}
        className="max-w-6xl mx-auto relative z-10"
      >
        {/* Section Header */}
        <motion.div variants={itemVariants} className="flex items-center gap-6 mb-20">
          <h2 className="font-black text-4xl md:text-6xl text-white tracking-tighter uppercase">
            About <span className="text-blue-500 italic font-serif lowercase">me</span>
          </h2>
          <div className="h-[1px] flex-1 bg-gradient-to-r from-blue-500/30 via-blue-500/10 to-transparent" />
          <span className="font-mono text-[10px] text-blue-400 tracking-[0.3em] uppercase hidden md:block">
            01 / Profile
          </span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Text Content */}
          <div className="lg:col-span-7 space-y-8">
            <motion.p 
              variants={itemVariants} 
              className="text-blue-50/90 text-lg md:text-xl leading-relaxed font-light"
            >
              I&apos;m a <span className="text-white font-medium underline decoration-blue-500/50 underline-offset-8">Full-Stack Developer</span> based in India. 
              I specialize in crafting high-performance digital solutions where clean architecture meets 
              intuitive user experience.
            </motion.p>

            <motion.p 
              variants={itemVariants} 
              className="text-blue-200/50 leading-relaxed text-base"
            >
              With over 5 years of experience, I’ve navigated the complexities of modern web development, 
              focusing on scalability and speed. I believe in writing code that is as elegant as the 
              interfaces it powers.
            </motion.p>

            {/* Tech Stack Grid */}
            <motion.div variants={itemVariants} className="pt-6">
              <h3 className="font-mono text-[10px] text-blue-400 mb-6 tracking-[0.2em] uppercase font-bold">
                Technical Stack
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {techStack.map((tech) => (
                  <div 
                    key={tech} 
                    className="group flex items-center gap-3 p-3 rounded-md border border-blue-500/10 bg-blue-900/20 backdrop-blur-sm hover:bg-blue-500/10 hover:border-blue-400/40 transition-all duration-300"
                  >
                    <span className="text-blue-500 text-[10px] group-hover:scale-125 transition-transform">■</span>
                    <span className="font-mono text-xs text-blue-100/70 group-hover:text-white transition-colors">
                      {tech}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Profile Visual - FIXED: moved lg:col-span-5 into className */}
          <motion.div 
            variants={itemVariants} 
            className="lg:col-span-5 relative group lg:mt-4"
          >
            <div className="relative w-full max-w-[340px] mx-auto lg:ml-auto">
              
              {/* Animated Accent Frame */}
              <div className="absolute inset-0 border border-blue-500/20 translate-x-4 translate-y-4 transition-all duration-500 group-hover:translate-x-2 group-hover:translate-y-2 group-hover:border-blue-400/50" />
              
              {/* Image Container */}
              <div className="relative z-10 aspect-[4/5] bg-slate-900 border border-blue-500/20 overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
                
                {/* Gradient Mesh Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-transparent to-transparent z-10" />
                
                {/* Placeholder Initials */}
                <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none">
                    <span className="font-serif italic text-[12rem] text-white">VK</span>
                </div>

                {/* Info Bar */}
                <div className="absolute bottom-0 left-0 right-0 p-6 z-20 bg-gradient-to-t from-[#020617] via-[#020617]/80 to-transparent">
                  <p className="font-mono text-[9px] text-blue-400 tracking-[0.4em] uppercase mb-1">
                    Creative Dev
                  </p>
                  <h4 className="font-bold text-xl text-white tracking-tight group-hover:text-blue-400 transition-colors">
                    Vishal Kumar
                  </h4>
                </div>
              </div>

              {/* Floating Hire Badge */}
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="absolute -top-3 -right-3 bg-blue-600 text-white font-mono text-[9px] font-bold px-3 py-1.5 z-30 shadow-lg shadow-blue-900/40"
              >
                HIRE ME
              </motion.div>
            </div>
          </motion.div>

        </div>
      </motion.div>
    </section>
  );
}