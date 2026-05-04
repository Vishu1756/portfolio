// "use client";

// import { motion } from "framer-motion";
// import { FiGithub, FiTwitter, FiLinkedin } from "react-icons/fi";

// export default function Footer() {
//   const currentYear = new Date().getFullYear();

//   return (
//     <footer className="border-t border-border px-6 md:px-12 py-10">
//       <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
//         <div className="font-mono text-xs text-muted">
//           Designed &amp; Built by{" "}
//           <span className="text-accent">Alex Chen</span> © {currentYear}
//         </div>

//         <div className="flex items-center gap-4">
//           <span className="font-mono text-xs text-muted/40">v2.0.0</span>
//           <span className="w-px h-3 bg-border" />
//           {[
//             { icon: FiGithub, href: "https://github.com" },
//             { icon: FiTwitter, href: "https://twitter.com" },
//             { icon: FiLinkedin, href: "https://linkedin.com" },
//           ].map(({ icon: Icon, href }) => (
//             <motion.a
//               key={href}
//               href={href}
//               target="_blank"
//               rel="noopener noreferrer"
//               whileHover={{ y: -2 }}
//               className="text-muted hover:text-accent transition-colors duration-200"
//             >
//               <Icon size={15} />
//             </motion.a>
//           ))}
//         </div>

//         <motion.button
//           onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
//           whileHover={{ y: -2 }}
//           className="font-mono text-xs text-muted hover:text-accent transition-colors duration-200"
//         >
//           Back to top ↑
//         </motion.button>
//       </div>
//     </footer>
//   );
// }




"use client";

import { motion } from "framer-motion";
import { FiGithub, FiTwitter, FiLinkedin } from "react-icons/fi";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#020617] border-t border-blue-900/30 px-6 md:px-12 py-12">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        
        {/* Attribution */}
        <div className="font-mono text-[10px] text-blue-100/40 tracking-wider text-center md:text-left">
          Designed &amp; Built by{" "}
          <span className="text-blue-400 font-bold uppercase tracking-widest px-1">
            Vishal Kumar
          </span> 
          <span className="mx-2">©</span> {currentYear}
        </div>

        {/* Socials & Version */}
        <div className="flex items-center gap-6">
          <span className="font-mono text-[9px] text-blue-900 tracking-tighter uppercase font-black">v3.0.1</span>
          <span className="w-[1px] h-3 bg-blue-900/50" />
          <div className="flex items-center gap-5">
            {[
              { icon: FiGithub, href: "https://github.com/yourusername" },
              { icon: FiTwitter, href: "https://twitter.com/yourusername" },
              { icon: FiLinkedin, href: "https://linkedin.com/in/yourusername" },
            ].map(({ icon: Icon, href }) => (
              <motion.a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -3, scale: 1.1 }}
                className="text-blue-100/30 hover:text-blue-400 transition-all duration-300"
              >
                <Icon size={16} />
              </motion.a>
            ))}
          </div>
        </div>

        {/* Scroll to Top */}
        <motion.button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          whileHover={{ y: -3 }}
          className="group font-mono text-[10px] text-blue-100/30 hover:text-blue-400 transition-all duration-300 flex items-center gap-2 uppercase tracking-widest font-bold"
        >
          Back to top 
          <span className="group-hover:-translate-y-1 transition-transform duration-300 inline-block text-xs">↑</span>
        </motion.button>
        
      </div>

      {/* Final Bottom Decor */}
      <div className="mt-8 text-center">
        <div className="h-[2px] w-8 bg-blue-500/20 mx-auto rounded-full" />
      </div>
    </footer>
  );
}