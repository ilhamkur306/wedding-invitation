"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MailOpen } from "lucide-react";
import Wayang from "@/components/ui/Wayang";

export default function Cover({ onOpen, guestName }) {
  const [isOpen, setIsOpen] = useState(false);

  const [isUnlocking, setIsUnlocking] = useState(false);

    const handleOpen = () => {
        setIsUnlocking(true); // Start unlocking animation
        
        // Trigger main content appearance earlier (while doors are still closed)
        setTimeout(() => {
            onOpen();
        }, 500);

        // Wait for unlock animation (e.g. 1s) then open doors
        setTimeout(() => {
            setIsOpen(true);
        }, 1500); // Slightly longer for the "heavy" door feel
    };

  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden perspective-1000 bg-transparent"
            initial={{ opacity: 1 }}
            exit={{ pointerEvents: "none" }} 
            transition={{ duration: 4 }}
        >
            {/* Ambient Background (Behind Doors) - Fades out to reveal Hero */}
            <motion.div 
                className="absolute inset-0 bg-[#1a110d]"
                exit={{ opacity: 0 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
            ></motion.div>

            {/* ================= LEFT DOOR ================= */}
            <motion.div 
                className="absolute left-0 top-0 w-1/2 h-full bg-[#2A1D15] flex items-center justify-end overflow-hidden origin-left z-20"
                initial={{ rotateY: 0 }}
                exit={{ rotateY: -105, x: -50, opacity: 0 }}
                transition={{ duration: 4, ease: [0.22, 1, 0.36, 1] }} // Custom luxurious easing
                style={{ transformStyle: "preserve-3d" }}
            >
                {/* 1. Base Texture (Wood Grain) */}
                <div className="absolute inset-0 opacity-40 bg-[url('https://www.transparenttextures.com/patterns/wood-pattern.png')] mix-blend-overlay"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/40"></div>

                {/* 2. Batik Pattern Overlay (Subtle Gold) */}
                <div className="absolute inset-0 opacity-10 bg-batik-dark mix-blend-color-dodge"></div>

                {/* 3. Carved Frame Borders (Inner) */}
                <div className="absolute top-10 bottom-10 right-8 left-8 border-2 border-[#8B5E3C]/30 rounded-full opacity-50"></div>
                <div className="absolute top-12 bottom-12 right-10 left-10 border border-[#C6A87C]/10 rounded-full border-dashed"></div>

                {/* 4. Split Gunungan (Left Half) */}
                <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-[400px] h-[400px] md:w-[700px] md:h-[700px] opacity-20 mix-blend-screen pointer-events-none">
                     <Wayang className="w-full h-full text-[#C6A87C] drop-shadow-[0_0_15px_rgba(198,168,124,0.3)]" />
                </div>
                
                {/* 5. Left Door Pillar (Decorative Edge) */}
                <div className="absolute left-0 top-0 w-12 h-full bg-gradient-to-r from-[#1a110d] via-[#3D2B1F] to-[#1a110d] border-r border-[#5C4030] shadow-2xl flex flex-col items-center justify-between py-10 z-30">
                     <div className="w-1 h-full bg-[#C6A87C]/10"></div>
                </div>

                {/* 6. Left Lock Mechanism (Connected to Center) */}
                 <motion.div 
                    animate={isUnlocking ? { x: -60, opacity: 0 } : { x: 0, opacity: 1 }}
                    transition={{ duration: 1.2, ease: "easeInOut" }}
                    className="absolute right-0 top-1/2 -translate-y-1/2 w-24 h-40 bg-gradient-to-l from-[#3D2B1F] to-[#2A1D15] rounded-l-[3rem] border-l border-t border-b border-[#C6A87C]/40 flex items-center justify-center z-30 shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
                >
                    <div className="absolute right-0 w-2 h-32 bg-[#1a110d]"></div> {/* Gap filler */}
                    {/* Decorative etchings */}
                    <div className="w-16 h-28 border border-[#C6A87C]/20 rounded-l-[2rem]"></div>
                </motion.div>

                {/* 3D Thickness Side */}
                <div className="absolute right-0 top-0 w-12 h-full bg-[#150d0a] origin-right rotate-y-90 translate-x-full border-l border-[#3D2B1F]"></div>
            </motion.div>


            {/* ================= RIGHT DOOR ================= */}
            <motion.div 
                className="absolute right-0 top-0 w-1/2 h-full bg-[#2A1D15] flex items-center justify-start overflow-hidden origin-right z-20"
                initial={{ rotateY: 0 }}
                exit={{ rotateY: 105, x: 50, opacity: 0 }}
                transition={{ duration: 4, ease: [0.22, 1, 0.36, 1] }} 
                style={{ transformStyle: "preserve-3d" }}
            >
                {/* 1. Base Texture */}
                <div className="absolute inset-0 opacity-40 bg-[url('https://www.transparenttextures.com/patterns/wood-pattern.png')] mix-blend-overlay"></div>
                <div className="absolute inset-0 bg-gradient-to-l from-black/60 via-transparent to-black/40"></div>

                {/* 2. Batik Pattern */}
                <div className="absolute inset-0 opacity-10 bg-batik-dark mix-blend-color-dodge"></div>

                {/* 3. Carved Frame */}
                <div className="absolute top-10 bottom-10 left-8 right-8 border-2 border-[#8B5E3C]/30 rounded-full opacity-50"></div>
                <div className="absolute top-12 bottom-12 left-10 right-10 border border-[#C6A87C]/10 rounded-full border-dashed"></div>

                {/* 4. Split Gunungan (Right Half) */}
                <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 w-[400px] h-[400px] md:w-[700px] md:h-[700px] opacity-20 mix-blend-screen pointer-events-none">
                     <Wayang className="w-full h-full text-[#C6A87C] drop-shadow-[0_0_15px_rgba(198,168,124,0.3)]" />
                </div>

                {/* 5. Right Door Pillar */}
                <div className="absolute right-0 top-0 w-12 h-full bg-gradient-to-l from-[#1a110d] via-[#3D2B1F] to-[#1a110d] border-l border-[#5C4030] shadow-2xl flex flex-col items-center justify-between py-10 z-30">
                     <div className="w-1 h-full bg-[#C6A87C]/10"></div>
                </div>

                  {/* 6. Right Lock Mechanism */}
                  <motion.div 
                     animate={isUnlocking ? { x: 60, opacity: 0 } : { x: 0, opacity: 1 }}
                     transition={{ duration: 1.2, ease: "easeInOut" }}
                     className="absolute left-0 top-1/2 -translate-y-1/2 w-24 h-40 bg-gradient-to-r from-[#3D2B1F] to-[#2A1D15] rounded-r-[3rem] border-r border-t border-b border-[#C6A87C]/40 flex items-center justify-center z-30 shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
                 >
                    <div className="absolute left-0 w-2 h-32 bg-[#1a110d]"></div>
                    <div className="w-16 h-28 border border-[#C6A87C]/20 rounded-r-[2rem]"></div>
                 </motion.div>
 
                 {/* 3D Thickness Side */}
                 <div className="absolute left-0 top-0 w-12 h-full bg-[#150d0a] origin-left -rotate-y-90 -translate-x-full border-r border-[#3D2B1F]"></div>
            </motion.div>

            {/* ================= CENTER CONTENT (THE ROYAL SEAL) ================= */}
            <motion.div 
                className="absolute inset-0 z-50 flex flex-col items-center justify-center pointer-events-none"
                initial={{ opacity: 1 }}
                animate={isUnlocking ? { opacity: 0, scale: 1.5, filter: "blur(10px)" } : { opacity: 1, scale: 1, filter: "blur(0px)" }}
                transition={{ duration: 1.2 }}
            >
                 {/* Top Spotlight Effect */}
                 <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-lg h-[500px] bg-gradient-to-b from-[#C6A87C]/20 via-transparent to-transparent blur-3xl pointer-events-none"></div>

                 {/* Guest Name & Instructions */}
                <motion.div 
                    className="absolute top-[20%] text-center space-y-4"
                    initial={{ y: -30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.7, duration: 1 }}
                >
                    <p className="text-[#C6A87C]/70 text-[10px] uppercase tracking-[0.3em] animate-pulse font-cinzel">
                        Ketuk Cakra untuk Membuka
                    </p>
                </motion.div>

                {/* THE GOLDEN CAKRA LOCK */}
                <div className="pointer-events-auto relative group cursor-pointer z-50" onClick={handleOpen}>
                    {/* Outer Glow Ring */}
                    <div className="absolute inset-0 bg-[#C6A87C] rounded-full blur-[40px] opacity-20 group-hover:opacity-50 transition-all duration-700 animate-pulse-slow"></div>
                    
                    {/* The Cakra (Wheel) */}
                    <motion.div 
                        className="w-40 h-40 md:w-48 md:h-48 rounded-full bg-gradient-to-br from-[#4A3426] via-[#2D1E15] to-[#1a110d] border-[3px] border-[#C6A87C] shadow-[0_0_40px_rgba(0,0,0,0.6),inset_0_0_20px_rgba(198,168,124,0.2)] flex items-center justify-center relative overflow-hidden"
                        animate={isUnlocking ? { rotate: 360, scale: 0 } : { rotate: 0, scale: 1 }}
                        transition={{ duration: 1, ease: "backIn" }}
                        whileHover={{ scale: 1.05 }}
                    >
                        {/* Rotating Ornament Layers */}
                        <div className="absolute inset-1 border border-[#C6A87C]/30 rounded-full border-dashed animate-spin-slow"></div>
                        <div className="absolute inset-3 border border-[#C6A87C]/20 rounded-full animate-spin-slow-reverse"></div>
                        
                        {/* Decorative Spokes */}
                        <div className="absolute inset-0 flex items-center justify-center opacity-30">
                            <div className="w-full h-[1px] bg-[#C6A87C]"></div>
                            <div className="h-full w-[1px] bg-[#C6A87C]"></div>
                            <div className="w-full h-[1px] bg-[#C6A87C] rotate-45"></div>
                            <div className="h-full w-[1px] bg-[#C6A87C] rotate-45"></div>
                        </div>

                        {/* Center Emblem */}
                        <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-[#C6A87C] to-[#E5D5B7] flex items-center justify-center shadow-lg z-10">
                             <div className="w-12 h-12 rounded-full border border-[#8B5E3C] flex items-center justify-center bg-[#2D1E15]">
                                <MailOpen size={20} className="text-[#C6A87C]" />
                             </div>
                        </div>
                    </motion.div>
                </div>

                {/* Kartu Undangan Kepada Yth. */}
                <motion.div
                    className="absolute top-[65%] md:top-[68%] left-0 right-0 text-center space-y-4 pointer-events-auto z-40 px-4 flex justify-center"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.2, duration: 1 }}
                >
                     <div className="relative bg-[#1A1512]/80 border border-[#C6A87C]/30 rounded-xl p-6 md:p-8 shadow-2xl backdrop-blur-md max-w-sm mx-auto transform hover:scale-[1.02] transition-transform duration-500">
                        {/* Decorative Corners */}
                        <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-[#C6A87C]/60 rounded-tl-lg"></div>
                        <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-[#C6A87C]/60 rounded-tr-lg"></div>
                        <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-[#C6A87C]/60 rounded-bl-lg"></div>
                        <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-[#C6A87C]/60 rounded-br-lg"></div>
                        
                        {/* Inner Border */}
                        <div className="absolute inset-2 border border-[#C6A87C]/10 rounded-lg"></div>

                        <div className="relative z-10 space-y-3">
                            <p className="text-[#C6A87C] text-[10px] uppercase tracking-[0.25em] font-cinzel opacity-90 border-b border-[#C6A87C]/20 pb-3 mb-3">
                                Wedding Invitation
                            </p>
                            
                            <div className="space-y-1">
                                <p className="text-[#E5D5B7]/80 text-xs font-serif italic">
                                    Kepada Yth. Bapak/Ibu/Saudara/i
                                </p>
                                <h2 className="text-xl md:text-2xl font-serif font-bold text-[#FDF8F0] tracking-normal py-1 text-shadow-sm capitalize">
                                    {guestName || "Tamu Undangan"}
                                </h2>
                                <p className="text-[#E5D5B7]/80 text-xs font-serif italic">
                                    Di Tempat
                                </p>
                            </div>

                            <p className="text-[#C6A87C]/50 text-[9px] mt-4 pt-3 border-t border-[#C6A87C]/10">
                                *Mohon maaf apabila ada kesalahan penulisan nama/gelar
                            </p>
                        </div>
                    </div>
                </motion.div>
                
            </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
