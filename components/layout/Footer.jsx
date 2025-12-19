"use client";
import SectionWrapper from "@/components/ui/SectionWrapper";
import { ArrowUp, Instagram, Facebook, Twitter } from "lucide-react";
import SectionDivider from "@/components/ui/SectionDivider";
import Ornament from "@/components/ui/Ornament";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="pt-16 pb-32 md:pt-24 md:pb-32 bg-[#1A1512] text-center relative text-jawa-gold overflow-hidden">
      <SectionDivider position="top" color="#1A1512" />

      {/* Background Texture */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')] opacity-40"></div>
      
      {/* Decorative Ornaments */}
      <div className="absolute -left-20 bottom-0 opacity-10 pointer-events-none hidden md:block">
          <Ornament className="w-64 h-64 text-jawa-gold animate-spin-slow" />
      </div>
      <div className="absolute -right-20 bottom-0 opacity-10 pointer-events-none hidden md:block">
          <Ornament className="w-64 h-64 text-jawa-gold animate-spin-slow-reverse" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6">
        <SectionWrapper>
          <div className="mb-8">
               <Ornament className="w-16 h-16 text-jawa-gold mx-auto opacity-50" />
          </div>
          <p className="font-serif mb-8 leading-loose italic text-base md:text-xl text-jawa-cream/90 font-light">
            "Merupakan suatu kehormatan dan kebahagiaan bagi kami <br />
            apabila Bapak/Ibu/Saudara/i berkenan hadir <br />
            untuk memberikan doa restu kepada kedua mempelai."
          </p>
          
          <h2 className="text-5xl md:text-7xl font-cursive text-transparent bg-clip-text bg-gradient-to-r from-[#C6A87C] via-[#F2E6D6] to-[#C6A87C] mt-12 mb-8 drop-shadow-sm">
            Rama & Shinta
          </h2>

          <div className="flex justify-center gap-8 mb-12 text-jawa-gold/60">
            <a href="#" className="hover:text-jawa-gold transition-colors hover:scale-125 transform duration-300 p-2 border border-transparent hover:border-jawa-gold/30 rounded-full"><Instagram size={24} /></a>
            <a href="#" className="hover:text-jawa-gold transition-colors hover:scale-125 transform duration-300 p-2 border border-transparent hover:border-jawa-gold/30 rounded-full"><Facebook size={24} /></a>
            <a href="#" className="hover:text-jawa-gold transition-colors hover:scale-125 transform duration-300 p-2 border border-transparent hover:border-jawa-gold/30 rounded-full"><Twitter size={24} /></a>
          </div>

          <div className="flex items-center justify-center gap-4 mb-12 opacity-30">
              <div className="w-24 h-[1px] bg-jawa-gold"></div>
              <div className="w-2 h-2 rotate-45 border border-jawa-gold"></div>
              <div className="w-24 h-[1px] bg-jawa-gold"></div>
          </div>

          <p className="text-[10px] md:text-xs text-jawa-gold/40 font-serif tracking-[0.3em] uppercase mb-16">
            &copy; 2025 Wedding Invitation. Created with <span className="text-red-500 mx-1">❤</span> by Ilham
          </p>

          <button 
            onClick={scrollToTop}
            className="group flex flex-col items-center gap-3 mx-auto text-jawa-gold/50 hover:text-jawa-gold transition-colors"
          >
            <div className="p-4 rounded-full border border-current group-hover:-translate-y-2 transition-transform duration-500 bg-white/5 backdrop-blur-sm group-hover:bg-jawa-gold group-hover:text-[#1A1512] group-hover:border-transparent">
                <ArrowUp size={24} />
            </div>
            <span className="text-[10px] uppercase tracking-[0.2em] font-cinzel">Kembali ke Atas</span>
          </button>
        </SectionWrapper>
      </div>
    </footer>
  );
}
