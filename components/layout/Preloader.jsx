"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Wayang from "@/components/ui/Wayang";

export default function Preloader({ onComplete }) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoading(false);
      setTimeout(onComplete, 1000); // Give time for exit animation
    }, 2500);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          className="fixed inset-0 z-[100] bg-[#1A1512] flex flex-col items-center justify-center text-[#C6A87C] overflow-hidden perspective-1000"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 1.5, ease: "easeInOut" } }}
        >
          {/* Background Texture */}
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/wood-pattern.png')] opacity-30"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-[#1A1512] via-transparent to-[#1A1512] pointer-events-none"></div>

          {/* Decorative Corner Ornaments */}
          <div className="absolute top-0 left-0 w-16 h-16 md:w-32 md:h-32 border-t-[3px] border-l-[3px] border-[#C6A87C]/40 rounded-tl-[2rem]"></div>
          <div className="absolute top-0 right-0 w-16 h-16 md:w-32 md:h-32 border-t-[3px] border-r-[3px] border-[#C6A87C]/40 rounded-tr-[2rem]"></div>
          <div className="absolute bottom-0 left-0 w-16 h-16 md:w-32 md:h-32 border-b-[3px] border-l-[3px] border-[#C6A87C]/40 rounded-bl-[2rem]"></div>
          <div className="absolute bottom-0 right-0 w-16 h-16 md:w-32 md:h-32 border-b-[3px] border-r-[3px] border-[#C6A87C]/40 rounded-br-[2rem]"></div>

          {/* Inner Frame */}
          <div className="absolute inset-4 md:inset-8 border border-[#C6A87C]/20 rounded-[1.5rem] border-dashed"></div>

          {/* Wayang Silhouette */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotateY: 90 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 1.2, ease: "circOut" }}
            className="mb-10 relative z-10"
            style={{ transformStyle: "preserve-3d" }}
          >
            <div className="absolute inset-0 bg-[#C6A87C] blur-[80px] opacity-20 animate-pulse-slow"></div>
            <Wayang className="w-40 h-40 md:w-72 md:h-72 text-[#C6A87C] drop-shadow-[0_0_25px_rgba(198,168,124,0.4)]" />
            
            {/* Circular Orbit Animation */}
            <div className="absolute inset-0 border border-[#C6A87C]/30 rounded-full scale-125 animate-spin-slow-reverse opacity-50 border-dashed"></div>
            <div className="absolute inset-0 border border-[#C6A87C]/30 rounded-full scale-150 animate-spin-slow opacity-30"></div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-center space-y-5 relative z-10"
          >
            <h1 className="text-4xl md:text-5xl font-cursive text-transparent bg-clip-text bg-gradient-to-r from-[#E5D5B7] via-[#C6A87C] to-[#E5D5B7] tracking-wider drop-shadow-md">
              Rama & Shinta
            </h1>
            <div className="flex items-center gap-4 justify-center">
                <div className="w-16 h-[1px] bg-gradient-to-r from-transparent to-[#C6A87C]"></div>
                <p className="text-xs font-cinzel uppercase tracking-[0.4em] text-[#E5D5B7]/80">The Wedding</p>
                <div className="w-16 h-[1px] bg-gradient-to-l from-transparent to-[#C6A87C]"></div>
            </div>
          </motion.div>

          {/* Loading Bar */}
          <div className="mt-16 relative z-10">
            <div className="w-64 h-[2px] bg-[#C6A87C]/20 rounded-full overflow-hidden relative">
                <motion.div
                className="absolute top-0 left-0 h-full bg-gradient-to-r from-[#8B6E4E] via-[#C6A87C] to-[#FDF8F0] shadow-[0_0_15px_#C6A87C]"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 2.5, ease: "easeInOut" }}
                />
            </div>
            <p className="text-center text-[10px] text-[#C6A87C]/60 mt-2 font-cinzel tracking-widest uppercase">Memuat Undangan...</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
