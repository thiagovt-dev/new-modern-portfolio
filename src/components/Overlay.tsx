"use client";

import { useScroll, useTransform, motion } from "framer-motion";
import { useRef } from "react";

export default function Overlay() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Section 1: 0% - 30%
  const opacity1 = useTransform(scrollYProgress, [0, 0.1, 0.2, 0.3], [1, 1, 1, 0]);
  const y1 = useTransform(scrollYProgress, [0, 0.3], [0, -50]);

  // Section 2: 30% - 60%
  const opacity2 = useTransform(scrollYProgress, [0.25, 0.35, 0.5, 0.6], [0, 1, 1, 0]);
  const y2 = useTransform(scrollYProgress, [0.25, 0.6], [50, -50]);

  // Section 3: 60% - 100%
  const opacity3 = useTransform(scrollYProgress, [0.55, 0.7, 0.9, 1], [0, 1, 1, 0]);
  const y3 = useTransform(scrollYProgress, [0.55, 1], [50, -50]);

  return (
    <div ref={containerRef} className="absolute inset-0 w-full h-full pointer-events-none z-10">
      <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center">
        
        {/* Section 1: Center */}
        <motion.div 
          style={{ opacity: opacity1, y: y1 }}
          className="absolute inset-0 flex flex-col items-center justify-center text-center px-4"
        >
          <h1 className="text-5xl md:text-8xl font-bold tracking-tighter text-white drop-shadow-2xl">
            My Name.
          </h1>
          <p className="mt-4 text-xl md:text-2xl text-gray-300 font-light tracking-wide uppercase">
            Creative Developer
          </p>

          <motion.div 
            className="absolute bottom-12 flex flex-col items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 2 }}
          >
            <span className="text-[10px] uppercase tracking-[0.3em] text-white/50 mb-4">Scroll</span>
            <div className="w-[1px] h-16 bg-white/20 relative overflow-hidden">
              <motion.div 
                className="absolute top-0 left-0 w-full h-1/2 bg-white"
                initial={{ y: "-100%" }}
                animate={{ y: "200%" }}
                transition={{
                  repeat: Infinity,
                  duration: 1.5,
                  ease: "easeInOut"
                }}
              />
            </div>
          </motion.div>
        </motion.div>

        {/* Section 2: Left */}
        <motion.div 
          style={{ opacity: opacity2, y: y2 }}
          className="absolute inset-0 flex flex-col items-start justify-center max-w-6xl mx-auto w-full px-8 md:px-16"
        >
          <h2 className="text-5xl md:text-7xl font-semibold leading-tight text-white drop-shadow-2xl">
            I build digital <br/>
            <span className="text-gray-400 italic">experiences.</span>
          </h2>
        </motion.div>

        {/* Section 3: Right */}
        <motion.div 
          style={{ opacity: opacity3, y: y3 }}
          className="absolute inset-0 flex flex-col items-end justify-center max-w-6xl mx-auto w-full px-8 md:px-16 text-right"
        >
          <h2 className="text-5xl md:text-7xl font-semibold leading-tight text-white drop-shadow-2xl">
            Bridging design <br/>
            <span className="text-gray-400 italic">and engineering.</span>
          </h2>
        </motion.div>

      </div>
    </div>
  );
}
