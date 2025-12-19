"use client";
import SectionWrapper from "@/components/ui/SectionWrapper";
import Ornament from "@/components/ui/Ornament";
import TiltCard from "@/components/ui/TiltCard";
import { motion } from "framer-motion";

import SectionDivider from "@/components/ui/SectionDivider";

export default function Couple() {
  return (
    <section className="py-16 md:py-24 px-6 bg-gradient-to-b from-jawa-bg to-[#F7F1E3] relative overflow-hidden perspective-1000">
       {/* Frame Border for this section */}
       <div className="absolute inset-4 md:inset-8 border-frame z-0"></div>

       {/* Background Decoration - Rotating Mandala */}
       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-5 pointer-events-none">
            <div className="w-[500px] h-[500px] md:w-[800px] md:h-[800px] border-[1px] border-jawa-brown rounded-full animate-spin-slow-reverse"></div>
            <div className="absolute inset-10 md:inset-20 border-[1px] border-jawa-brown rounded-full animate-spin-slow"></div>
       </div>

       {/* Background Wayang */}
       <div className="absolute top-0 left-0 opacity-5 pointer-events-none hidden md:block">
            <Ornament className="w-[300px] h-[300px] text-jawa-brown" />
       </div>
       <div className="absolute bottom-0 right-0 opacity-5 pointer-events-none rotate-180 hidden md:block">
            <Ornament className="w-[300px] h-[300px] text-jawa-brown" />
       </div>

      <div className="max-w-6xl mx-auto text-center space-y-16 md:space-y-24 relative z-10">
        <SectionWrapper>
          <div className="inline-block relative p-6">
              <Ornament className="absolute -top-4 -left-4 w-12 h-12 md:-top-6 md:-left-6 md:w-20 md:h-20 text-jawa-gold" rotate={0} />
              <Ornament className="absolute -top-4 -right-4 w-12 h-12 md:-top-6 md:-right-6 md:w-20 md:h-20 text-jawa-gold" rotate={90} />
              
              <div className="relative z-10">
                  <p className="text-jawa-gold text-xs md:text-sm tracking-[0.4em] uppercase font-cinzel mb-2">Maha Suci Allah</p>
                  <h2 className="text-4xl md:text-7xl font-cinzel text-jawa-brown drop-shadow-sm">
                    Mempelai
                  </h2>
              </div>

              <Ornament className="absolute -bottom-4 -left-4 w-12 h-12 md:-bottom-6 md:-left-6 md:w-20 md:h-20 text-jawa-gold" rotate={270} />
              <Ornament className="absolute -bottom-4 -right-4 w-12 h-12 md:-bottom-6 md:-right-6 md:w-20 md:h-20 text-jawa-gold" rotate={180} />
          </div>
          
          <p className="text-jawa-light-brown italic mt-8 md:mt-12 max-w-2xl mx-auto leading-relaxed text-base md:text-lg px-4">
            "Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang."
            <br />
            <span className="font-bold text-jawa-gold mt-4 md:mt-6 block text-lg md:text-xl font-cinzel">(QS. Ar-Rum: 21)</span>
          </p>
        </SectionWrapper>

        <div className="flex flex-col md:flex-row gap-12 md:gap-0 items-center justify-center relative">
          
          {/* Groom */}
          <SectionWrapper delay={0.2} className="relative group w-full max-w-sm md:mr-[-30px] z-10 perspective-1000">
             <TiltCard className="relative cursor-pointer">
                 {/* Decorative Back Layers */}
                 <div className="absolute inset-0 bg-[#2D1E15] rotate-6 rounded-tl-[100px] rounded-br-[20px] transition-transform group-hover:rotate-12 duration-700 transform-style-3d translate-z-[-20px] shadow-2xl"></div>
                 <div className="absolute inset-0 bg-jawa-gold/40 -rotate-3 rounded-tl-[100px] rounded-br-[20px] transition-transform group-hover:-rotate-6 duration-700 transform-style-3d translate-z-[-10px]"></div>
                 
                 {/* Main Card */}
                 <div className="relative bg-[#FDF8F0] p-3 shadow-2xl rounded-tl-[100px] rounded-br-[20px] overflow-hidden transform-style-3d border border-jawa-gold/20">
                    <div className="aspect-[3/4] bg-gray-200 flex items-center justify-center relative overflow-hidden rounded-tl-[90px] rounded-br-[10px] group-hover:scale-[1.02] transition-transform duration-700">
                       {/* Frame Border */}
                       <div className="absolute inset-3 border border-white/40 z-10 rounded-tl-[80px] rounded-br-[5px] translate-z-[20px]"></div>
                       <span className="text-gray-400 font-cinzel tracking-widest text-sm">PRIA</span>
                       
                       {/* Hover Overlay */}
                       <div className="absolute inset-0 bg-gradient-to-t from-[#2D1E15]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"></div>
                       <div className="absolute bottom-0 left-0 w-full p-6 text-left translate-y-10 group-hover:translate-y-0 transition-transform duration-500 z-20 opacity-0 group-hover:opacity-100">
                          <p className="text-jawa-gold font-cinzel text-lg mb-1">Putra Ketiga dari</p>
                          <p className="text-white text-sm font-cinzel tracking-wide">Bpk. Prabu Dasarata & Ibu Kosalya</p>
                       </div>
                    </div>
                 </div>

                 <div className="mt-8 relative transform-style-3d translate-z-[40px]">
                    <h3 className="text-4xl font-cursive text-jawa-brown group-hover:text-jawa-gold transition-colors duration-300">Rama Wijaya</h3>
                 </div>
             </TiltCard>
          </SectionWrapper>

          {/* Separator - Gunungan Silhouette */}
          <div className="z-20 md:-mb-32 transform-style-3d translate-z-[60px] relative">
             <div className="w-32 h-32 md:w-48 md:h-48 bg-jawa-gold/10 backdrop-blur-sm rounded-full flex items-center justify-center border border-jawa-gold/30 shadow-lg animate-pulse-slow">
                <span className="font-cursive text-6xl text-jawa-brown">&</span>
             </div>
          </div>

          {/* Bride */}
           <SectionWrapper delay={0.4} className="relative group w-full max-w-sm md:ml-[-30px] z-10 perspective-1000">
             <TiltCard className="relative cursor-pointer">
                 {/* Decorative Back Layers */}
                 <div className="absolute inset-0 bg-[#2D1E15] -rotate-6 rounded-tr-[100px] rounded-bl-[20px] transition-transform group-hover:-rotate-12 duration-700 transform-style-3d translate-z-[-20px] shadow-2xl"></div>
                 <div className="absolute inset-0 bg-jawa-gold/40 rotate-3 rounded-tr-[100px] rounded-bl-[20px] transition-transform group-hover:rotate-6 duration-700 transform-style-3d translate-z-[-10px]"></div>
                 
                 {/* Main Card */}
                 <div className="relative bg-[#FDF8F0] p-3 shadow-2xl rounded-tr-[100px] rounded-bl-[20px] overflow-hidden transform-style-3d border border-jawa-gold/20">
                    <div className="aspect-[3/4] bg-gray-200 flex items-center justify-center relative overflow-hidden rounded-tr-[90px] rounded-bl-[10px] group-hover:scale-[1.02] transition-transform duration-700">
                       {/* Frame Border */}
                       <div className="absolute inset-3 border border-white/40 z-10 rounded-tr-[80px] rounded-bl-[5px] translate-z-[20px]"></div>
                       <span className="text-gray-400 font-cinzel tracking-widest text-sm">WANITA</span>

                       {/* Hover Overlay */}
                       <div className="absolute inset-0 bg-gradient-to-t from-[#2D1E15]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"></div>
                       <div className="absolute bottom-0 right-0 w-full p-6 text-right translate-y-10 group-hover:translate-y-0 transition-transform duration-500 z-20 opacity-0 group-hover:opacity-100">
                          <p className="text-jawa-gold font-cinzel text-lg mb-1">Putri Pertama dari</p>
                          <p className="text-white text-sm font-cinzel tracking-wide">Bpk. Prabu Janaka & Ibu Permaisuri</p>
                       </div>
                    </div>
                 </div>

                 <div className="mt-8 relative transform-style-3d translate-z-[40px]">
                    <h3 className="text-4xl font-cursive text-jawa-brown group-hover:text-jawa-gold transition-colors duration-300">Dewi Shinta</h3>
                 </div>
             </TiltCard>
          </SectionWrapper>
        </div>
      </div>

      {/* Bottom Divider */}
      <SectionDivider position="bottom" color="#FDF8F0" />
    </section>
  );
}
