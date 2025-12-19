"use client";
import SectionWrapper from "@/components/ui/SectionWrapper";
import { Youtube, Instagram, PlayCircle } from "lucide-react";
import SectionDivider from "@/components/ui/SectionDivider";
import Ornament from "@/components/ui/Ornament";

export default function LiveStream() {
  return (
    <section className="py-16 md:py-24 px-6 bg-[#1A1512] relative overflow-hidden">
        <SectionDivider position="top" color="#1A1512" />
        <SectionDivider position="bottom" color="#1A1512" />

        {/* Background Texture */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')] opacity-30"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#1A1512] via-transparent to-[#1A1512] pointer-events-none"></div>

      <div className="max-w-4xl mx-auto text-center space-y-8 md:space-y-12 relative z-10">
        <SectionWrapper>
          <div className="flex flex-col items-center gap-4">
               <div className="p-3 rounded-full border border-jawa-gold/30 bg-[#2D1E15] shadow-[0_0_15px_rgba(198,168,124,0.3)]">
                    <PlayCircle size={32} className="text-jawa-gold" />
               </div>
               <div>
                    <h2 className="text-3xl md:text-4xl font-cinzel text-transparent bg-clip-text bg-gradient-to-r from-[#F2E6D6] to-[#C6A87C] mb-4 drop-shadow-sm">
                        Live Streaming
                    </h2>
                    <p className="text-jawa-cream/70 font-light max-w-lg mx-auto leading-relaxed text-sm md:text-base">
                        "Bagi keluarga dan sahabat yang tidak dapat hadir secara langsung, 
                        silakan bergabung bersama kami secara virtual."
                    </p>
               </div>
          </div>
        </SectionWrapper>

        <SectionWrapper delay={0.2} className="relative aspect-video bg-[#2D1E15] rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] border-4 border-[#2D1E15] group">
            {/* Ornate Frame Corners */}
            <div className="absolute top-0 left-0 p-2 z-20 pointer-events-none">
                <Ornament className="w-10 h-10 md:w-16 md:h-16 text-jawa-gold opacity-80" />
            </div>
            <div className="absolute top-0 right-0 p-2 z-20 pointer-events-none transform scale-x-[-1]">
                <Ornament className="w-10 h-10 md:w-16 md:h-16 text-jawa-gold opacity-80" />
            </div>
            <div className="absolute bottom-0 left-0 p-2 z-20 pointer-events-none transform scale-y-[-1]">
                <Ornament className="w-10 h-10 md:w-16 md:h-16 text-jawa-gold opacity-80" />
            </div>
            <div className="absolute bottom-0 right-0 p-2 z-20 pointer-events-none transform scale-[-1]">
                <Ornament className="w-10 h-10 md:w-16 md:h-16 text-jawa-gold opacity-80" />
            </div>
            
            {/* Inner Border */}
            <div className="absolute inset-2 border border-jawa-gold/30 rounded-lg pointer-events-none z-10"></div>

           {/* Placeholder for YouTube Embed */}
           <iframe 
                className="w-full h-full relative z-0"
                src="https://www.youtube.com/embed/dQw4w9WgXcQ?si=VideoPlaceholder" 
                title="Live Streaming Pernikahan" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                allowFullScreen
            ></iframe>
            
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none z-10 backdrop-blur-sm">
                <p className="text-[#F2E6D6] font-cinzel text-xl tracking-wide mb-2">Saksikan Momen Bahagia Kami</p>
                <div className="w-16 h-[1px] bg-jawa-gold/50"></div>
            </div>
        </SectionWrapper>

        <SectionWrapper delay={0.4} className="flex flex-col md:flex-row justify-center gap-4">
            <a 
                href="#" 
                className="flex items-center justify-center gap-3 px-8 py-4 bg-[#FF0000] text-white rounded-full hover:bg-[#CC0000] hover:shadow-[0_0_20px_rgba(255,0,0,0.4)] transition-all duration-300 shadow-lg group font-cinzel"
            >
                <Youtube size={24} className="group-hover:scale-110 transition-transform" />
                <span className="font-bold tracking-wide uppercase text-xs">Tonton di YouTube</span>
            </a>
            <a 
                href="#" 
                className="flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-[#833AB4] via-[#FD1D1D] to-[#F77737] text-white rounded-full hover:opacity-90 hover:shadow-[0_0_20px_rgba(253,29,29,0.4)] transition-all duration-300 shadow-lg group font-cinzel"
            >
                <Instagram size={24} className="group-hover:scale-110 transition-transform" />
                <span className="font-bold tracking-wide uppercase text-xs">Live Instagram</span>
            </a>
        </SectionWrapper>
      </div>
    </section>
  );
}
