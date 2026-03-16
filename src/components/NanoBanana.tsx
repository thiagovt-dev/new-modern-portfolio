"use client";

import { motion } from "framer-motion";

export default function NanoBanana() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="inline-flex items-center gap-3 px-5 py-3 mt-8 rounded-full bg-white/5 border border-white/10 backdrop-blur-xl shadow-[0_0_20px_rgba(255,255,255,0.02)] hover:bg-white/10 hover:shadow-[0_0_30px_rgba(255,255,255,0.08)] transition-all duration-500 cursor-pointer group"
    >
      <div className="w-2.5 h-2.5 rounded-full bg-yellow-400/80 group-hover:bg-yellow-400 group-hover:shadow-[0_0_10px_rgba(250,204,21,0.6)] animate-pulse transition-all" />
      <span className="text-sm font-medium text-gray-400 group-hover:text-white transition-colors duration-300">
        Nano Banana
      </span>
    </motion.div>
  );
}
