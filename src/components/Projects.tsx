"use client";

import { motion } from "framer-motion";
import NanoBanana from "./NanoBanana";

export default function Projects() {
  const projects = [
    { title: "Ethereal", category: "WebGL" },
    { title: "Neuromorph", category: "Interface" },
    { title: "Chronos", category: "Experience" },
    { title: "Lumina", category: "E-Commerce" },
  ];

  return (
    <section className="relative z-20 min-h-screen bg-gradient-to-b from-transparent via-black/80 to-black text-white px-8 py-32 md:px-24 flex flex-col justify-center border-t border-white/5 pt-48">
      <div className="max-w-7xl mx-auto w-full">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-20"
        >
          <h2 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 drop-shadow-lg">Selected Works</h2>
          <p className="text-gray-300 text-xl font-light max-w-2xl leading-relaxed drop-shadow-md">
            A collection of robust, visually captivating digital products. Crafting aesthetics that perform.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group relative aspect-video rounded-3xl overflow-hidden bg-white/5 border border-white/10 backdrop-blur-md p-8 md:p-12 flex flex-col justify-end transition-colors hover:bg-white/10 cursor-pointer shadow-xl hover:shadow-2xl"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10 transition-transform duration-500 group-hover:-translate-y-2">
                <p className="text-xs tracking-[0.2em] text-gray-400 uppercase mb-3 font-semibold">{project.category}</p>
                <h3 className="text-3xl md:text-4xl font-semibold text-white tracking-tight">
                  {project.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-32 flex justify-center pb-20">
          <NanoBanana />
        </div>
      </div>
    </section>
  );
}
