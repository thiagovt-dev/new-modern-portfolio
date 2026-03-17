"use client";

import { motion } from "framer-motion";
import { 
  SiReact, SiTailwindcss, SiTypescript, SiNodedotjs, 
  SiNestjs, SiPhp, SiLaravel, SiPostgresql, SiMysql, 
  SiRedis, SiDart, SiFlutter, SiDocker, SiNginx, 
  SiPython
} from "react-icons/si";
import { AiOutlineRobot } from "react-icons/ai"; // Custom placeholder for LLM/RAG

import { SiNextdotjs } from "react-icons/si";
import { SparklesIcon } from "lucide-react";

export default function Arsenal() {
  const row1 = [
    { name: "Next.js", icon: <SiNextdotjs className="text-white" /> },
    { name: "React", icon: <SiReact className="text-[#61DAFB]" /> },
    { name: "Tailwind", icon: <SiTailwindcss className="text-[#06B6D4]" /> },
    { name: "Node.js", icon: <SiNodedotjs className="text-[#339933]" /> },
    { name: "TypeScript", icon: <SiTypescript className="text-[#3178C6]" /> },
    { name: "NestJS", icon: <SiNestjs className="text-[#E0234E]" /> },
    { name: "PHP", icon: <SiPhp className="text-[#777BB4]" /> },
    { name: "Laravel", icon: <SiLaravel className="text-[#FF2D20]" /> },
    { name: "Python", icon: <SiPython className="text-[#3776AB]" /> },

  ];

  const row2 = [
    { name: "PostgreSQL", icon: <SiPostgresql className="text-[#4169E1]" /> },
    { name: "MySQL", icon: <SiMysql className="text-[#4479A1]" /> },
    { name: "Redis", icon: <SiRedis className="text-[#DC382D]" /> },
    { name: "LLMs / RAG", icon: <AiOutlineRobot className="text-[#8E75B2]" /> },
    { name: "N8N", icon: <AiOutlineRobot className="text-[#FF6600]" /> }, 
    { name: "Flutter", icon: <SiFlutter className="text-[#02569B]" /> },
    { name: "Dart", icon: <SiDart className="text-[#0175C2]" /> },
    { name: "Docker", icon: <SiDocker className="text-[#2496ED]" /> },
    { name: "NGINX", icon: <SiNginx className="text-[#009639]" /> },
    { name: "Antigravity", icon: <SparklesIcon className="text-cyan-400" /> }
  ];

  return (
    <div className="w-full bg-transparent py-20 overflow-hidden relative z-20">
      
      {/* Gradients to fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-black to-transparent z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-black to-transparent z-10" />

      <div className="flex flex-col gap-8 w-[200%] md:w-[150%] lg:w-[120%] mb-12">
        <h3 className="text-xl md:text-2xl text-center font-semibold text-white/80 w-1/2 mx-auto drop-shadow-md pb-4 pt-10">
          Technologies & Tools
        </h3>
        
        {/* Row 1 - Moves Left */}
        <motion.div 
            animate={{ x: ["0%", "-50%"] }}
            transition={{ repeat: Infinity, ease: "linear", duration: 25 }}
            className="flex gap-6"
        >
          {/* Double array to create seamless loop */}
          {[...row1, ...row1, ...row1].map((tech, idx) => (
            <div key={`r1-${idx}`} className="flex items-center gap-3 px-6 py-4 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm whitespace-nowrap group hover:border-[#3B82F6]/50 transition-colors">
              <span className="text-2xl group-hover:scale-110 transition-transform">{tech.icon}</span>
              <span className="text-sm font-medium text-white/90">{tech.name}</span>
            </div>
          ))}
        </motion.div>

        {/* Row 2 - Moves Right */}
        <motion.div 
            animate={{ x: ["-50%", "0%"] }}
            transition={{ repeat: Infinity, ease: "linear", duration: 30 }}
            className="flex gap-6 relative left-[-200px]"
        >
          {[...row2, ...row2, ...row2].map((tech, idx) => (
            <div key={`r2-${idx}`} className="flex items-center gap-3 px-6 py-4 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm whitespace-nowrap group hover:border-[#06B6D4]/50 transition-colors">
              <span className="text-2xl group-hover:scale-110 transition-transform">{tech.icon}</span>
              <span className="text-sm font-medium text-white/90">{tech.name}</span>
            </div>
          ))}
        </motion.div>

      </div>
    </div>
  );
}
