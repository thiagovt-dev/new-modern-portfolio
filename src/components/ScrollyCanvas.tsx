"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useMotionValueEvent } from "framer-motion";

export default function ScrollyCanvas({ children }: { children?: React.ReactNode }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  // Track scroll on the entire page to expand sequence into the next section
  const { scrollYProgress } = useScroll();

  const frameCount = 192; // frame_000 to frame_191
  const images = useRef<HTMLImageElement[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [progress, setProgress] = useState(0);
  
  useEffect(() => {
    let loadedCount = 0;
    // Preload sequence
    for (let i = 0; i < frameCount; i++) {
      const img = new Image();
      const numStr = i.toString().padStart(3, '0');
      img.src = `/sequence/frame_${numStr}_delay-0.041s.png`;
      
      img.onload = () => {
        loadedCount++;
        setProgress(Math.round((loadedCount / frameCount) * 100));
        if (loadedCount === frameCount) {
          setLoaded(true);
        }
      };
      // To ensure no 0-frames are undefined if they load out of order, assign to exact index
      images.current[i] = img;
    }
  }, []);

  const drawFrame = (index: number) => {
    if (!canvasRef.current || images.current.length === 0) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = images.current[index];
    if (!img) return;

    // object-fit: cover equivalent logic for canvas
    const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
    const x = (canvas.width / 2) - (img.width / 2) * scale;
    const y = (canvas.height / 2) - (img.height / 2) * scale;
    
    // Smooth rendering
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
  };

  useEffect(() => {
    if (loaded && canvasRef.current) {
      const canvas = canvasRef.current;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      
      // Draw first frame immediately
      drawFrame(0);
      
      // Handle resizing cleanly
      const handleResize = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        drawFrame(Math.floor(scrollYProgress.get() * (frameCount - 1)));
      };
      window.addEventListener("resize", handleResize);
      return () => window.removeEventListener("resize", handleResize);
    }
  }, [loaded, scrollYProgress]);

  // High performance scrub taking advantage of framer motion
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (!loaded) return;
    const frameIndex = Math.floor(latest * (frameCount - 1));
    requestAnimationFrame(() => drawFrame(frameIndex));
  });

  return (
    <>
      <div className="fixed inset-0 z-0 bg-black flex items-center justify-center pointer-events-none overflow-hidden">
        {!loaded && (
          <div className="absolute z-50 text-white font-mono text-sm tracking-widest flex flex-col items-center gap-4">
            <div className="w-48 h-[1px] bg-white/20">
              <div 
                className="h-full bg-white transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span>LOADING SEQUENCE [{progress}%]</span>
          </div>
        )}
        <canvas 
          ref={canvasRef} 
          className="w-full h-full block"
          style={{ opacity: loaded ? 1 : 0, transition: 'opacity 1s ease-in-out' }}
        />
      </div>
      <main className="relative z-10 text-white selection:bg-white/20">
        {loaded && children}
      </main>
    </>
  );
}
