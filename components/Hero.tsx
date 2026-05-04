
// ----------------      hero section first  ---------------------



// "use client";

// import { useEffect, useRef } from "react";
// import { motion, useScroll, useTransform } from "framer-motion";

// const roles = ["Full Stack Developer", "UI/UX Enthusiast", "Open Source Contributor", "Problem Solver"];

// export default function Hero() {
//   const ref = useRef<HTMLDivElement>(null);
//   const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
//   const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
//   const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

//   const container = {
//     hidden: { opacity: 0 },
//     show: {
//       opacity: 1,
//       transition: { staggerChildren: 0.1, delayChildren: 0.3 },
//     },
//   };

//   const item = {
//     hidden: { y: 60, opacity: 0 },
//     show: { y: 0, opacity: 1, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
//   };

//   return (
//     <section
//       id="home"
//       ref={ref}
//       className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 md:px-12"
//     >
//       {/* Background grid */}
//       <div
//         className="absolute inset-0 opacity-[0.03]"
//         style={{
//           backgroundImage: `linear-gradient(#efefef 1px, transparent 1px), linear-gradient(90deg, #efefef 1px, transparent 1px)`,
//           backgroundSize: "60px 60px",
//         }}
//       />

//       {/* Glow */}
//       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[120px] pointer-events-none" />

//       <motion.div
//         style={{ y, opacity }}
//         className="relative z-10 max-w-6xl mx-auto w-full pt-24"
//       >
//         <motion.div variants={container} initial="hidden" animate="show">
//           {/* Greeting */}
//           <motion.div variants={item} className="flex items-center gap-3 mb-6">
//             <span className="font-mono text-accent text-sm tracking-wider">  </span>
//             <span className="font-mono text-muted text-sm tracking-widest uppercase">Hello, World</span>
//             <div className="h-px flex-1 max-w-[60px] bg-border" />
//           </motion.div>

//           {/* Name */}
//           <motion.h1
//             variants={item}
//             className="font-display font-extrabold leading-none tracking-tight mb-4"
//             style={{ fontSize: "clamp(3.5rem, 10vw, 9rem)" }}
//           >
//             <span className="block text-foreground">Vishal</span>
//             <span className="block gradient-text">Kumar.</span>
//           </motion.h1>

//           {/* Role */}
//           <motion.div variants={item} className="flex flex-wrap gap-2 mb-8">
//             {roles.map((role) => (
//               <span
//                 key={role}
//                 className="font-mono text-xs text-muted border border-border px-3 py-1.5 hover:border-accent hover:text-accent transition-all duration-200"
//               >
//                 {role}
//               </span>
//             ))}
//           </motion.div>

//           {/* Bio */}
//           <motion.p
//             variants={item}
//             className="font-body text-muted text-lg max-w-xl leading-relaxed mb-12"
//           >
//             I craft exceptional digital experiences through clean code and thoughtful design. 
//             Currently building scalable web applications at{" "}
//             <span className="text-accent font-medium">@TechCorp</span>.
//           </motion.p>

//           {/* CTAs */}
//           <motion.div variants={item} className="flex flex-wrap gap-4 mb-16">
//             <a
//               href="#projects"
//               className="group inline-flex items-center gap-2 bg-accent text-background font-mono text-sm font-bold px-6 py-3 hover:bg-accent-dim transition-all duration-200"
//             >
//               View My Work
//               <motion.span
//                 animate={{ x: [0, 4, 0] }}
//                 transition={{ repeat: Infinity, duration: 1.5 }}
//               >
//                 →
//               </motion.span>
//             </a>
//             <a
//               href="#contact"
//               className="inline-flex items-center gap-2 border border-border text-foreground font-mono text-sm px-6 py-3 hover:border-accent hover:text-accent transition-all duration-200"
//             >
//               Get in Touch
//             </a>
//           </motion.div>

//           {/* Stats */}
//           <motion.div variants={item} className="flex flex-wrap gap-8 border-t border-border pt-8">
//             {[
//               { value: "5+", label: "Years Experience" },
//               { value: "50+", label: "Projects Shipped" },
//               { value: "20k+", label: "GitHub Stars" },
//               { value: "10+", label: "Open Source Libs" },
//             ].map((stat) => (
//               <div key={stat.label}>
//                 <div className="font-display font-bold text-2xl text-accent">{stat.value}</div>
//                 <div className="font-mono text-xs text-muted tracking-wider uppercase mt-1">{stat.label}</div>
//               </div>
//             ))}
//           </motion.div>
//         </motion.div>
//       </motion.div>

//       {/* Scroll indicator */}
//       <motion.div
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         transition={{ delay: 2 }}
//         className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
//       >
//         <span className="font-mono text-xs text-muted tracking-widest uppercase">Scroll</span>
//         <motion.div
//           animate={{ y: [0, 8, 0] }}
//           transition={{ repeat: Infinity, duration: 1.5 }}
//           className="w-px h-12 bg-gradient-to-b from-accent to-transparent"
//         />
//       </motion.div>
//     </section>
//   );
// }




// ----------------      hero section second  ---------------------




// "use client";

// import React, { useEffect, useRef } from "react";
// import { motion, useScroll, useTransform, Variants } from "framer-motion";

// // --- Types & Constants ---
// const roles: string[] = [
//   "Full Stack Developer",
//   "UI/UX Enthusiast",
//   "Open Source Contributor",
//   "Problem Solver"
// ];

// const stats = [
//   { value: "5+", label: "Years Experience" },
//   { value: "50+", label: "Projects Shipped" },
//   { value: "20k+", label: "GitHub Stars" },
//   { value: "10+", label: "Open Source Libs" },
// ];

// // --- Animation Variants ---
// const containerVariants: Variants = {
//   hidden: { opacity: 0 },
//   show: {
//     opacity: 1,
//     transition: { staggerChildren: 0.15, delayChildren: 0.3 },
//   },
// };

// const itemVariants: Variants = {
//   hidden: { y: 40, opacity: 0 },
//   show: { 
//     y: 0, 
//     opacity: 1, 
//     transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } 
//   },
// };

// export default function Hero() {
//   const ref = useRef<HTMLDivElement>(null);
  
//   // Parallax and Fade on scroll
//   const { scrollYProgress } = useScroll({ 
//     target: ref, 
//     offset: ["start start", "end start"] 
//   });
  
//   const y = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
//   const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

//   return (
//     <section
//       id="home"
//       ref={ref}
//       className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0a0a0a] text-white px-6 md:px-12"
//     >
//       {/* Background Decorative Grid */}
//       <div
//         className="absolute inset-0 opacity-[0.15] pointer-events-none"
//         style={{
//           backgroundImage: `linear-gradient(#333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)`,
//           backgroundSize: "50px 50px",
//         }}
//       />

//       {/* Radial Glow Effect */}
//       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none" />

//       <motion.div
//         style={{ y, opacity }}
//         className="relative z-10 max-w-6xl mx-auto w-full pt-12"
//       >
//         <motion.div 
//           variants={containerVariants} 
//           initial="hidden" 
//           animate="show"
//         >
//           {/* Top Label */}
//           <motion.div variants={itemVariants} className="flex items-center gap-3 mb-6">
//             <span className="font-mono text-blue-400 text-sm tracking-widest uppercase">
//               Hello, World
//             </span>
//             <div className="h-[1px] w-12 bg-gray-700" />
//           </motion.div>

//           {/* Headline */}
//           <motion.h1
//             variants={itemVariants}
//             className="font-bold leading-[0.9] tracking-tighter mb-6"
//             style={{ fontSize: "clamp(4rem, 12vw, 8.5rem)" }}
//           >
//             <span className="block text-white">Vishal</span>
//             <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
//               Kumar.
//             </span>
//           </motion.h1>

//           {/* Roles Tags */}
//           <motion.div variants={itemVariants} className="flex flex-wrap gap-2 mb-10">
//             {roles.map((role) => (
//               <span
//                 key={role}
//                 className="font-mono text-[10px] md:text-xs text-gray-400 border border-gray-800 px-3 py-1.5 hover:border-blue-400 hover:text-blue-400 transition-colors duration-300 rounded-full"
//               >
//                 {role}
//               </span>
//             ))}
//           </motion.div>

//           {/* Short Bio */}
//           <motion.p
//             variants={itemVariants}
//             className="text-gray-400 text-lg md:text-xl max-w-2xl leading-relaxed mb-12"
//           >
//             I craft exceptional digital experiences through clean code and thoughtful design. 
//             Currently building scalable web applications at{" "}
//             <span className="text-blue-400 font-medium font-mono">@TechCorp</span>.
//           </motion.p>

//           {/* Action Buttons */}
//           <motion.div variants={itemVariants} className="flex flex-wrap gap-5 mb-20">
//             <a
//               href="#projects"
//               className="group flex items-center gap-2 bg-white text-black font-mono text-sm font-bold px-8 py-4 hover:bg-blue-400 hover:text-white transition-all duration-300 rounded-sm"
//             >
//               VIEW MY WORK
//               <motion.span
//                 animate={{ x: [0, 5, 0] }}
//                 transition={{ repeat: Infinity, duration: 1.5 }}
//               >
//                 →
//               </motion.span>
//             </a>
//             <a
//               href="#contact"
//               className="flex items-center gap-2 border border-gray-700 text-white font-mono text-sm px-8 py-4 hover:border-blue-400 hover:text-blue-400 transition-all duration-300 rounded-sm"
//             >
//               GET IN TOUCH
//             </a>
//           </motion.div>

//           {/* Metrics / Stats */}
//           <motion.div 
//             variants={itemVariants} 
//             className="grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-gray-800/50 pt-10"
//           >
//             {stats.map((stat) => (
//               <div key={stat.label} className="group">
//                 <div className="text-3xl font-bold text-white group-hover:text-blue-400 transition-colors">
//                   {stat.value}
//                 </div>
//                 <div className="font-mono text-[10px] text-gray-500 tracking-widest uppercase mt-1">
//                   {stat.label}
//                 </div>
//               </div>
//             ))}
//           </motion.div>
//         </motion.div>
//       </motion.div>

//       {/* Scroll Indicator */}
//       <motion.div
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         transition={{ delay: 2.5 }}
//         className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
//       >
//         <span className="font-mono text-[10px] text-gray-500 tracking-[0.3em] uppercase rotate-90 mb-8">
//           Scroll
//         </span>
//         <motion.div
//           animate={{ y: [0, 12, 0] }}
//           transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
//           className="w-[1px] h-16 bg-gradient-to-b from-blue-400 to-transparent"
//         />
//       </motion.div>
//     </section>
//   );
// }







// ----------------      hero section third  ---------------------



// "use client";

// import React, { useRef } from "react";
// import { motion, useScroll, useTransform, Variants } from "framer-motion";

// const roles: string[] = [
//   "Full Stack Developer",
//   "UI/UX Enthusiast",
//   "Open Source Contributor",
//   "Problem Solver",
// ];

// const containerVariants: Variants = {
//   hidden: { opacity: 0 },
//   show: {
//     opacity: 1,
//     transition: { staggerChildren: 0.1, delayChildren: 0.2 },
//   },
// };

// const itemVariants: Variants = {
//   hidden: { y: 30, opacity: 0 },
//   show: {
//     y: 0,
//     opacity: 1,
//     transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
//   },
// };

// export default function Hero() {
//   const ref = useRef<HTMLDivElement>(null);
//   const { scrollYProgress } = useScroll({
//     target: ref,
//     offset: ["start start", "end start"],
//   });

//   const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
//   const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

//   return (
//     <section
//       id="home"
//       ref={ref}
//       className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#050505] text-white px-6 md:px-12"
//     >
//       {/* Background Decor */}
//       <div className="absolute inset-0 opacity-[0.05] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
//       <div
//         className="absolute inset-0 opacity-[0.08]"
//         style={{
//           backgroundImage: `radial-gradient(circle at 2px 2px, #444 1px, transparent 0)`,
//           backgroundSize: "40px 40px",
//         }}
//       />

//       <motion.div style={{ y, opacity }} className="relative z-10 max-w-5xl mx-auto w-full">
//         <motion.div variants={containerVariants} initial="hidden" animate="show">
          
//           {/* Status Label */}
//           <motion.div variants={itemVariants} className="flex items-center gap-4 mb-8">
//             <span className="font-mono text-[10px] text-blue-500 tracking-[0.5em] uppercase border-l-2 border-blue-500 pl-3">
//               Available for Hire
//             </span>
//           </motion.div>

//           {/* Name Section */}
//           <motion.div variants={itemVariants} className="relative group mb-10">
//             <h1
//               className="font-black leading-[1.1] tracking-tight"
//               style={{ fontSize: "clamp(2.5rem, 8vw, 5.5rem)" }}
//             >
//               <span className="relative inline-block text-white transition-all duration-500 group-hover:tracking-wider">
//                 Vishal
//                 <span className="absolute -bottom-2 left-0 w-0 h-[3px] bg-blue-500 transition-all duration-500 group-hover:w-full" />
//               </span>
//               <br />
//               <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-400 via-white to-gray-500 italic font-serif opacity-90">
//                 Kumar.
//               </span>
//             </h1>
//           </motion.div>

//           {/* Roles */}
//           <motion.div variants={itemVariants} className="flex flex-wrap gap-3 mb-12">
//             {roles.map((role) => (
//               <span
//                 key={role}
//                 className="font-mono text-[10px] text-gray-300 bg-white/5 backdrop-blur-md border border-white/10 px-4 py-2 hover:bg-blue-500/10 hover:border-blue-500/50 transition-all duration-300 rounded-lg"
//               >
//                 {role}
//               </span>
//             ))}
//           </motion.div>

//           {/* Actions */}
//           <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-start sm:items-center gap-8">
//             <a
//               href="#projects"
//               className="relative overflow-hidden group px-8 py-4 bg-white text-black font-bold tracking-tighter"
//             >
//               <span className="relative z-10 transition-colors duration-300 group-hover:text-white">
//                 EXPLORE WORK
//               </span>
//               <div className="absolute inset-0 w-0 bg-blue-600 transition-all duration-300 ease-out group-hover:w-full" />
//             </a>

//             <div className="flex gap-6">
//               {["Github", "LinkedIn", "Twitter"].map((social) => (
//                 <a
//                   key={social}
//                   href="#"
//                   className="text-xs font-mono text-gray-500 hover:text-blue-400 transition-colors flex items-center gap-1"
//                 >
//                   <span className="text-[8px]">●</span> {social}
//                 </a>
//               ))}
//             </div>
//           </motion.div>
//         </motion.div>
//       </motion.div>

//       {/* Side Decorative Text */}
//       <div className="absolute right-8 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-4">
//         <div className="w-[1px] h-20 bg-gray-800" />
//         <span
//           className="text-[10px] font-mono text-gray-600 uppercase tracking-[0.3em]"
//           style={{ writingMode: "vertical-rl" }}
//         >
//           Portfolio 2026
//         </span>
//         <div className="w-[1px] h-20 bg-gray-800" />
//       </div>
//     </section>
//   );
// }




"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, Variants } from "framer-motion";

const roles: string[] = [
  "Full Stack Developer",
  "UI/UX Enthusiast",
  "Open Source Contributor",
  "Problem Solver",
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
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section
      id="home"
      ref={ref}
      // Changed bg-[#050505] to a deep navy bg-[#020617]
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#020617] text-white px-6 md:px-12"
    >
      {/* Background Decor */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
      
      {/* Subtle Blue Radial Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(30,58,138,0.2),transparent_70%)]" />

      {/* Dotted Grid with a light blue tint */}
      <div
        className="absolute inset-0 opacity-[0.1]"
        style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, #3b82f6 1px, transparent 0)`,
          backgroundSize: "40px 40px",
        }}
      />

      <motion.div style={{ y, opacity }} className="relative z-10 max-w-5xl mx-auto w-full">
        <motion.div variants={containerVariants} initial="hidden" animate="show">
          
          {/* Status Label */}
          <motion.div variants={itemVariants} className="flex items-center gap-4 mb-8">
            <span className="font-mono text-[10px] text-blue-400 tracking-[0.5em] uppercase border-l-2 border-blue-600 pl-3">
              Available for Hire
            </span>
          </motion.div>

          {/* Name Section */}
          <motion.div variants={itemVariants} className="relative group mb-10">
            <h1
              className="font-black leading-[1.1] tracking-tight"
              style={{ fontSize: "clamp(2.5rem, 8vw, 5.5rem)" }}
            >
              <span className="relative inline-block text-white transition-all duration-500 group-hover:tracking-wider">
                Vishal
                <span className="absolute -bottom-2 left-0 w-0 h-[3px] bg-blue-400 transition-all duration-500 group-hover:w-full" />
              </span>
              <br />
              {/* Gradient adjusted for dark blue background */}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 via-blue-50 to-indigo-300 italic font-serif opacity-90">
                Kumar.
              </span>
            </h1>
          </motion.div>

          {/* Roles */}
          <motion.div variants={itemVariants} className="flex flex-wrap gap-3 mb-12">
            {roles.map((role) => (
              <span
                key={role}
                className="font-mono text-[10px] text-blue-100 bg-blue-500/5 backdrop-blur-md border border-blue-500/20 px-4 py-2 hover:bg-blue-500/20 hover:border-blue-400/50 transition-all duration-300 rounded-lg"
              >
                {role}
              </span>
            ))}
          </motion.div>

          {/* Actions */}
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-start sm:items-center gap-8">
            <a
              href="#projects"
              className="relative overflow-hidden group px-8 py-4 bg-white text-[#020617] font-bold tracking-tighter"
            >
              <span className="relative z-10 transition-colors duration-300 group-hover:text-white">
                EXPLORE WORK
              </span>
              <div className="absolute inset-0 w-0 bg-blue-600 transition-all duration-300 ease-out group-hover:w-full" />
            </a>

            <div className="flex gap-6">
              {/* {["Github", "LinkedIn", "Twitter"].map((social) => ( */}

              {[{name : "Github",link:"https://github.com/vishu1756"},{name : "LinkedIn",link:"https://www.linkedin.com/in/vishal-kumar-781128233/"},{name : "Teligram",link:"https://web.telegram.org/k/#@Viss_hhhhh"}].map((social) => (
                <a
                  key={social.name}
                  
                  href={social.link}
                  target='_blank'
                  className="text-xs font-mono text-blue-300/60 hover:text-blue-400 transition-colors flex items-center gap-1"
                >
                  <span className="text-[8px]">●</span> {social.name}
                </a>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Side Decorative Text */}
      <div className="absolute right-8 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-4">
        <div className="w-[1px] h-20 bg-blue-900/50" />
        <span
          className="text-[10px] font-mono text-blue-800 uppercase tracking-[0.3em]"
          style={{ writingMode: "vertical-rl" }}
        >
          Portfolio 2026
        </span>
        <div className="w-[1px] h-20 bg-blue-900/50" />
      </div>
    </section>
  );
}


