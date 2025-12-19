"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Wayang from "@/components/ui/Wayang";
import Ornament from "@/components/ui/Ornament";
import { ArrowDown } from "lucide-react";

import SectionDivider from "@/components/ui/SectionDivider";

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const yText = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  return (
    <section ref={ref} className="relative min-h-screen flex flex-col items-center justify-center text-center overflow-hidden bg-jawa-bg p-6 perspective-1000">
      {/* Frame Border */}
      <div className="absolute inset-4 md:inset-8 border-frame z-0"></div>

      {/* Rotating Mandala/Cakra Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] md:w-[900px] md:h-[900px] opacity-10 pointer-events-none z-0">
         <div className="w-full h-full border-[2px] border-dashed border-jawa-gold rounded-full animate-spin-slow"></div>
         <div className="absolute inset-4 border border-jawa-gold/30 rounded-full animate-spin-slow-reverse"></div>
         <div className="absolute inset-20 border-[20px] border-jawa-gold/5 rounded-full"></div>
      </div>

      {/* Ornaments */}
      <div className="absolute top-4 left-4 md:top-8 md:left-8 p-0 transform-style-3d translate-z-[20px] z-10">
        <Ornament rotate={0} className="w-12 h-12 md:w-32 md:h-32 text-jawa-gold" />
      </div>
      <div className="absolute top-4 right-4 md:top-8 md:right-8 p-0 transform-style-3d translate-z-[20px] z-10">
        <Ornament rotate={90} className="w-12 h-12 md:w-32 md:h-32 text-jawa-gold" />
      </div>
      <div className="absolute bottom-4 left-4 md:bottom-8 md:left-8 p-0 transform-style-3d translate-z-[20px] z-10">
        <Ornament rotate={270} className="w-12 h-12 md:w-32 md:h-32 text-jawa-gold" />
      </div>
      <div className="absolute bottom-4 right-4 md:bottom-8 md:right-8 p-0 transform-style-3d translate-z-[20px] z-10">
        <Ornament rotate={180} className="w-12 h-12 md:w-32 md:h-32 text-jawa-gold" />
      </div>

      {/* Animated Background Wayang */}
      <motion.div
        style={{ y: yBg }}
        className="absolute top-10 md:top-20 opacity-10 pointer-events-none transform-style-3d translate-z-[-50px]"
      >
        <Wayang className="w-[400px] h-[400px] md:w-[700px] md:h-[700px] text-jawa-brown" />
      </motion.div>

      <motion.div style={{ y: yText }} className="z-10 space-y-8 relative transform-style-3d px-4">
        <motion.div
          initial={{ opacity: 0, y: -20, z: 50 }}
          animate={{ opacity: 1, y: 0, z: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="transform-style-3d translate-z-[50px]"
        >
          <div className="flex items-center justify-center gap-4 mb-4">
             <div className="h-[1px] w-12 bg-jawa-gold"></div>
             <p className="text-sm md:text-base tracking-[0.4em] uppercase font-cinzel text-jawa-brown">
                The Wedding of
             </p>
             <div className="h-[1px] w-12 bg-jawa-gold"></div>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, scale: 0.9, rotateX: 20 }}
          animate={{ opacity: 1, scale: 1, rotateX: 0 }}
          transition={{ delay: 1, duration: 1 }}
          className="text-5xl md:text-9xl font-cursive text-gradient-gold drop-shadow-lg py-4 transform-style-3d translate-z-[80px]"
        >
          Rama & Shinta
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="transform-style-3d translate-z-[30px]"
        >
          <p className="text-lg md:text-2xl italic font-cinzel text-jawa-brown">
            Sabtu, 25 Desember 2025
          </p>
          <div className="flex items-center justify-center gap-2 mt-4 text-jawa-light-brown">
             <span className="w-2 h-2 bg-jawa-gold rounded-full"></span>
             <p className="text-sm md:text-base font-cinzel tracking-widest uppercase">
                Yogyakarta, Indonesia
             </p>
             <span className="w-2 h-2 bg-jawa-gold rounded-full"></span>
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-16 animate-bounce z-20"
      >
        <div className="flex flex-col items-center gap-2 text-jawa-brown/60">
            <span className="text-[10px] uppercase tracking-[0.3em]">Scroll Down</span>
            <div className="w-[1px] h-12 bg-gradient-to-b from-transparent via-jawa-gold to-transparent"></div>
        </div>
      </motion.div>
      
      {/* Bottom Divider */}
      <SectionDivider position="bottom" color="#FDF8F0" />
    </section>
  );
}
