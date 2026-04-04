"use client";

import { motion } from "framer-motion";

const projects = [
  {
    id: 1,
    title: "Project Zero",
    category: "Web App",
    description: "A high-performance ecommerce experience built with Next.js and WebGL.",
  },
  {
    id: 2,
    title: "Neon Dynamics",
    category: "Interactive",
    description: "Award-winning promotional site with particle-based interactions.",
  },
  {
    id: 3,
    title: "Aura System",
    category: "Design System",
    description: "A comprehensive React design system and component library.",
  },
  {
    id: 4,
    title: "Spatial Audio Hub",
    category: "Mobile App",
    description: "Immersive audio player built with React Native and Reanimated.",
  }
];

export default function Projects() {
  return (
    <section className="relative z-20 w-full bg-[#121212] py-32 px-6 md:px-24">
      <div className="max-w-7xl mx-auto flex flex-col gap-16">
        
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h3 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
            Selected Works
          </h3>
          <p className="mt-4 text-xl text-white/50">A glimpse into recent explorations.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
          {projects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.1 * idx, ease: "easeOut" }}
              whileHover={{ scale: 1.02 }}
              className="group relative flex flex-col justify-end h-80 md:h-[400px] p-8 rounded-3xl overflow-hidden cursor-pointer"
            >
              {/* Glassmorphism Background layer */}
              <div className="absolute inset-0 bg-white/[0.03] backdrop-blur-md border border-white/10 rounded-3xl transition-colors duration-500 group-hover:bg-white/[0.08]" />
              
              {/* Decorative gradient blob on hover */}
              <div className="absolute -inset-10 opacity-0 group-hover:opacity-100 blur-2xl transition-opacity duration-700 pointer-events-none">
                <div className="w-full h-full bg-gradient-to-tr from-blue-500/20 via-purple-500/10 to-transparent rounded-full" />
              </div>

              {/* Content */}
              <div className="relative z-10">
                <div className="text-xs uppercase tracking-widest text-blue-400 mb-3 ml-1 font-semibold">
                  {project.category}
                </div>
                <h4 className="text-3xl font-medium text-white mb-2 tracking-tight group-hover:text-blue-200 transition-colors duration-300">
                  {project.title}
                </h4>
                <p className="text-white/60 text-lg leading-relaxed">
                  {project.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
