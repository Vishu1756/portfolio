// "use client";

// import { useRef, useState } from "react";
// import { motion, useInView } from "framer-motion";
// import { FiGithub, FiTwitter, FiLinkedin, FiMail, FiSend } from "react-icons/fi";

// const socials = [
//   { icon: FiGithub, label: "GitHub", href: "https://github.com", username: "@alexchen" },
//   { icon: FiTwitter, label: "Twitter", href: "https://twitter.com", username: "@alexchen_dev" },
//   { icon: FiLinkedin, label: "LinkedIn", href: "https://linkedin.com", username: "alex-chen" },
//   { icon: FiMail, label: "Email", href: "mailto:alex@example.com", username: "alex@example.com" },
// ];

// export default function Contact() {
//   const ref = useRef(null);
//   const inView = useInView(ref, { once: true, margin: "-100px" });
//   const [sending, setSending] = useState(false);
//   const [sent, setSent] = useState(false);
//   const [form, setForm] = useState({ name: "", email: "", message: "" });

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setSending(true);
//     // Simulate API call
//     await new Promise((r) => setTimeout(r, 1500));
//     setSending(false);
//     setSent(true);
//   };

//   return (
//     <section id="contact" className="py-28 px-6 md:px-12 max-w-6xl mx-auto">
//       <motion.div ref={ref}>
//         <motion.div
//           initial={{ opacity: 0, y: 40 }}
//           animate={inView ? { opacity: 1, y: 0 } : {}}
//           transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
//           className="flex items-center gap-4 mb-16"
//         >
//           <span className="font-mono text-accent text-sm">  </span>
//           <h2 className="font-display font-bold text-4xl md:text-5xl">Contact</h2>
//           <div className="h-px flex-1 max-w-[120px] bg-border" />
//         </motion.div>

//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
//           {/* Left */}
//           <motion.div
//             initial={{ opacity: 0, x: -40 }}
//             animate={inView ? { opacity: 1, x: 0 } : {}}
//             transition={{ delay: 0.2, duration: 0.7 }}
//           >
//             <h3 className="font-display font-bold text-3xl mb-4">
//               Let's build something
//               <br />
//               <span className="gradient-text">remarkable together.</span>
//             </h3>
//             <p className="text-muted leading-relaxed mb-10">
//               Whether you have a project in mind, want to collaborate, or just want to say hi — 
//               my inbox is always open. I'll do my best to get back to you!
//             </p>

//             <div className="space-y-4">
//               {socials.map((social, i) => (
//                 <motion.a
//                   key={social.label}
//                   href={social.href}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   initial={{ opacity: 0, x: -20 }}
//                   animate={inView ? { opacity: 1, x: 0 } : {}}
//                   transition={{ delay: 0.3 + i * 0.1 }}
//                   className="flex items-center gap-4 group p-3 -ml-3 hover:bg-surface transition-colors duration-200"
//                 >
//                   <div className="w-10 h-10 border border-border group-hover:border-accent flex items-center justify-center transition-colors duration-200">
//                     <social.icon size={16} className="text-muted group-hover:text-accent transition-colors duration-200" />
//                   </div>
//                   <div>
//                     <div className="font-mono text-xs text-muted tracking-wider uppercase">{social.label}</div>
//                     <div className="font-body text-sm text-foreground group-hover:text-accent transition-colors duration-200">
//                       {social.username}
//                     </div>
//                   </div>
//                 </motion.a>
//               ))}
//             </div>
//           </motion.div>

//           {/* Form */}
//           <motion.div
//             initial={{ opacity: 0, x: 40 }}
//             animate={inView ? { opacity: 1, x: 0 } : {}}
//             transition={{ delay: 0.3, duration: 0.7 }}
//           >
//             {sent ? (
//               <motion.div
//                 initial={{ scale: 0.9, opacity: 0 }}
//                 animate={{ scale: 1, opacity: 1 }}
//                 className="h-full flex flex-col items-center justify-center text-center p-12 bg-surface border border-accent/30"
//               >
//                 <motion.div
//                   animate={{ scale: [1, 1.2, 1] }}
//                   transition={{ duration: 0.5 }}
//                   className="w-16 h-16 bg-accent/10 border border-accent rounded-full flex items-center justify-center mb-4"
//                 >
//                   <span className="text-2xl">✓</span>
//                 </motion.div>
//                 <h4 className="font-display font-bold text-xl mb-2">Message Sent!</h4>
//                 <p className="text-muted text-sm">Thanks for reaching out. I'll reply within 24 hours.</p>
//               </motion.div>
//             ) : (
//               <form onSubmit={handleSubmit} className="space-y-5">
//                 {[
//                   { label: "Name", key: "name", type: "text", placeholder: "John Doe" },
//                   { label: "Email", key: "email", type: "email", placeholder: "john@example.com" },
//                 ].map((field) => (
//                   <div key={field.key}>
//                     <label className="font-mono text-xs text-muted tracking-wider uppercase block mb-2">
//                       {field.label}
//                     </label>
//                     <input
//                       type={field.type}
//                       placeholder={field.placeholder}
//                       value={form[field.key as keyof typeof form]}
//                       onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
//                       required
//                       className="w-full bg-surface border border-border focus:border-accent outline-none px-4 py-3 font-mono text-sm text-foreground placeholder-muted transition-colors duration-200"
//                     />
//                   </div>
//                 ))}

//                 <div>
//                   <label className="font-mono text-xs text-muted tracking-wider uppercase block mb-2">
//                     Message
//                   </label>
//                   <textarea
//                     rows={5}
//                     placeholder="Tell me about your project..."
//                     value={form.message}
//                     onChange={(e) => setForm({ ...form, message: e.target.value })}
//                     required
//                     className="w-full bg-surface border border-border focus:border-accent outline-none px-4 py-3 font-mono text-sm text-foreground placeholder-muted resize-none transition-colors duration-200"
//                   />
//                 </div>

//                 <motion.button
//                   type="submit"
//                   disabled={sending}
//                   whileHover={{ scale: 1.02 }}
//                   whileTap={{ scale: 0.98 }}
//                   className="w-full flex items-center justify-center gap-2 bg-accent text-background font-mono text-sm font-bold py-4 hover:bg-accent-dim transition-colors duration-200 disabled:opacity-70"
//                 >
//                   {sending ? (
//                     <motion.div
//                       animate={{ rotate: 360 }}
//                       transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
//                       className="w-4 h-4 border border-background border-t-transparent rounded-full"
//                     />
//                   ) : (
//                     <>
//                       Send Message <FiSend size={14} />
//                     </>
//                   )}
//                 </motion.button>
//               </form>
//             )}
//           </motion.div>
//         </div>
//       </motion.div>
//     </section>
//   );
// }




"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { FiGithub, FiTwitter, FiLinkedin, FiMail, FiSend } from "react-icons/fi";

const socials = [
  { icon: FiGithub, label: "GitHub", href: "https://github.com", username: "@vishalkumar" },
  { icon: FiTwitter, label: "Twitter", href: "https://twitter.com", username: "@vishal_dev" },
  { icon: FiLinkedin, label: "LinkedIn", href: "https://linkedin.com", username: "vishal-kumar" },
  { icon: FiMail, label: "Email", href: "mailto:vishal637848@gmail.com", username: "vishal637848@gmail.com" },
];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1500));
    setSending(false);
    setSent(true);
  };

  return (
    <section id="contact" className="bg-[#020617] py-32 px-6 md:px-12">
      <motion.div ref={ref} className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center gap-6 mb-20"
        >
          <h2 className="font-black text-4xl md:text-6xl text-white tracking-tighter uppercase">
            Get in <span className="text-blue-500 italic font-serif lowercase">touch</span>
          </h2>
          <div className="h-[1px] flex-1 bg-gradient-to-r from-blue-500/30 via-blue-500/10 to-transparent" />
          <span className="font-mono text-[10px] text-blue-400 tracking-[0.3em] uppercase hidden md:block">
            05 / Connection
          </span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left Column: Socials & Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.7 }}
          >
            <h3 className="font-bold text-3xl md:text-4xl text-white mb-6 tracking-tight">
              Let's build something
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">
                remarkable together.
              </span>
            </h3>
            <p className="text-blue-100/60 leading-relaxed text-lg mb-12 max-w-md">
              Whether you have a project in mind, want to collaborate, or just want to say hi — 
              my inbox is always open. I'll do my best to get back to you!
            </p>

            <div className="space-y-6">
              {socials.map((social, i) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="flex items-center gap-5 group"
                >
                  <div className="w-12 h-12 border border-blue-500/20 bg-blue-500/5 group-hover:bg-blue-500 group-hover:border-blue-500 flex items-center justify-center transition-all duration-300 rounded-lg">
                    <social.icon size={18} className="text-blue-400 group-hover:text-white transition-colors duration-300" />
                  </div>
                  <div>
                    <div className="font-mono text-[10px] text-blue-500 tracking-[0.2em] uppercase font-bold">{social.label}</div>
                    <div className="text-blue-100/80 group-hover:text-blue-400 transition-colors duration-300">
                      {social.username}
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.7 }}
          >
            {sent ? (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="h-full flex flex-col items-center justify-center text-center p-12 bg-blue-900/10 border border-blue-500/20 rounded-2xl backdrop-blur-sm"
              >
                <div className="w-16 h-16 bg-blue-500/20 border border-blue-500 rounded-full flex items-center justify-center mb-6">
                  <span className="text-blue-400 text-2xl">✓</span>
                </div>
                <h4 className="text-white font-bold text-2xl mb-3">Message Sent!</h4>
                <p className="text-blue-100/60">Thanks for reaching out. I'll reply within 24 hours.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[
                    { label: "Name", key: "name", type: "text", placeholder: "Your Name" },
                    { label: "Email", key: "email", type: "email", placeholder: "your@email.com" },
                  ].map((field) => (
                    <div key={field.key}>
                      <label className="font-mono text-[10px] text-blue-400 tracking-[0.2em] uppercase block mb-3 font-bold">
                        {field.label}
                      </label>
                      <input
                        type={field.type}
                        placeholder={field.placeholder}
                        value={form[field.key as keyof typeof form]}
                        onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                        required
                        className="w-full bg-blue-900/10 border border-blue-500/10 focus:border-blue-500/50 outline-none px-5 py-4 font-mono text-sm text-white placeholder-blue-100/20 transition-all duration-300 rounded-xl"
                      />
                    </div>
                  ))}
                </div>

                <div>
                  <label className="font-mono text-[10px] text-blue-400 tracking-[0.2em] uppercase block mb-3 font-bold">
                    Message
                  </label>
                  <textarea
                    rows={5}
                    placeholder="Tell me about your project..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    required
                    className="w-full bg-blue-900/10 border border-blue-500/10 focus:border-blue-500/50 outline-none px-5 py-4 font-mono text-sm text-white placeholder-blue-100/20 resize-none transition-all duration-300 rounded-xl"
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={sending}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  className="w-full flex items-center justify-center gap-3 bg-blue-600 text-white font-mono text-xs font-bold py-5 hover:bg-blue-500 transition-all duration-300 disabled:opacity-70 rounded-xl tracking-[0.2em] shadow-lg shadow-blue-950/20"
                >
                  {sending ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                      className="w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                    />
                  ) : (
                    <>
                      SEND MESSAGE <FiSend size={16} />
                    </>
                  )}
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}