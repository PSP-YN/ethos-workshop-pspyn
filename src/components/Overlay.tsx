"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function Overlay() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Section 1: "My Name. Creative Developer." (0% - 20%)
  const y1 = useTransform(scrollYProgress, [0, 0.2], [0, -100]);
  const opacity1 = useTransform(scrollYProgress, [0, 0.1, 0.2], [1, 1, 0]);

  // Section 2: "I build digital experiences." (30%) -> approx 0.25 to 0.45
  const y2 = useTransform(scrollYProgress, [0.2, 0.35, 0.5], [100, 0, -100]);
  const opacity2 = useTransform(scrollYProgress, [0.2, 0.3, 0.4, 0.5], [0, 1, 1, 0]);

  // Section 3: "Bridging design and engineering." (60%) -> approx 0.55 to 0.8
  const y3 = useTransform(scrollYProgress, [0.5, 0.65, 0.8], [100, 0, -100]);
  const opacity3 = useTransform(scrollYProgress, [0.5, 0.6, 0.7, 0.8], [0, 1, 1, 0]);

  return (
    <div ref={containerRef} className="absolute top-0 left-0 w-full h-[500vh] pointer-events-none z-10">
      <div className="sticky top-0 h-screen w-full flex flex-col justify-center px-6 md:px-24">
        
        {/* Section 1 - Center */}
        <motion.div 
          style={{ y: y1, opacity: opacity1 }}
          className="absolute inset-x-0 top-[40%] flex flex-col items-center text-center px-4"
        >
          <h1 className="text-4xl md:text-7xl font-bold tracking-tighter text-white drop-shadow-2xl">
            My Name.
          </h1>
          <p className="mt-4 text-xl md:text-3xl font-light text-white/80 tracking-wide">
            Creative Developer.
          </p>
        </motion.div>

        {/* Section 2 - Left */}
        <motion.div 
          style={{ y: y2, opacity: opacity2 }}
          className="absolute left-6 md:left-24 top-[45%] max-w-2xl"
        >
          <h2 className="text-3xl md:text-6xl font-semibold tracking-tight text-white leading-tight drop-shadow-xl">
            I build digital <span className="text-white/60 italic">experiences.</span>
          </h2>
        </motion.div>

        {/* Section 3 - Right */}
        <motion.div 
          style={{ y: y3, opacity: opacity3 }}
          className="absolute right-6 md:right-24 top-[45%] max-w-2xl text-right"
        >
          <h2 className="text-3xl md:text-6xl font-semibold tracking-tight text-white leading-tight drop-shadow-xl">
            Bridging <br className="hidden md:block"/> design and <span className="text-blue-400">engineering.</span>
          </h2>
        </motion.div>

      </div>
    </div>
  );
}
