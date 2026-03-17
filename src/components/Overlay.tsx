"use client";

import { motion, MotionValue, useTransform } from "framer-motion";

export default function Overlay({ scrollYProgress }: { scrollYProgress: MotionValue<number> }) {
    // Parallax values synchronized with scrollYProgress mapped 0 to 1
    
    // Section 1: Starts center, fades out early
    const y1 = useTransform(scrollYProgress, [0, 0.2], ["0vh", "-50vh"]);
    const opacity1 = useTransform(scrollYProgress, [0, 0.1, 0.2], [1, 1, 0]);

    // Section 2: Fades in left at 20%, peaks at 35%, disappears at 50%
    const y2 = useTransform(scrollYProgress, [0.2, 0.35, 0.5], ["50vh", "0vh", "-50vh"]);
    const opacity2 = useTransform(scrollYProgress, [0.2, 0.3, 0.4, 0.5], [0, 1, 1, 0]);

    // Section 3: Fades in right at 50%, peaks at 65%, stays near end
    const y3 = useTransform(scrollYProgress, [0.5, 0.65, 0.8], ["50vh", "0vh", "-30vh"]);
    const opacity3 = useTransform(scrollYProgress, [0.5, 0.6, 0.7, 0.8], [0, 1, 1, 0]);

    return (
        <div className="absolute inset-0 pointer-events-none flex flex-col items-center justify-center p-8 overflow-hidden">
            {/* Section 1 */}
            <motion.div 
                style={{ y: y1, opacity: opacity1 }}
                className="absolute text-center text-white"
            >
                <h1 className="text-6xl md:text-8xl font-bold tracking-tighter">
                    Thiago Vasconcelos
                </h1>
                <p className="text-xl md:text-3xl mt-4 text-white/70 font-light">
                    Full-Stack Software Engineer.
                </p>
                                <motion.div 
                    className="absolute -bottom-32 left-1/2 -translate-x-1/2 flex flex-col items-center"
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

            {/* Section 2 */}
            <motion.div 
                style={{ y: y2, opacity: opacity2 }}
                className="absolute left-8 md:left-24 lg:left-32 top-1/2 -translate-y-1/2 text-left text-white max-w-xl"
            >
                <h2 className="text-5xl md:text-6xl font-semibold tracking-tight leading-tight mix-blend-screen">
                     I build robust web platforms.
                </h2>
                <div className="h-[2px] w-24 bg-white/40 my-6" />
                <p className="text-xl md:text-2xl text-white/70 font-light">
                    Combining high performance and clean architecture into cohesive, scalable solutions.
                </p>
            </motion.div>

            {/* Section 3 */}
            <motion.div 
                style={{ y: y3, opacity: opacity3 }}
                className="absolute right-8 md:right-24 lg:right-32 top-1/2 -translate-y-1/2 text-right text-white max-w-xl"
            >
                <h2 className="text-5xl md:text-6xl font-semibold tracking-tight leading-tight mix-blend-screen">
                    From end-to-end deployment.
                </h2>
                <div className="h-[2px] w-24 bg-white/40 ml-auto my-6" />
                <p className="text-xl md:text-2xl text-white/70 font-light">
                    Delivering production-ready systems, APIs, and modern front-ends with solid data models.
                </p>
            </motion.div>
        </div>
    );
}
