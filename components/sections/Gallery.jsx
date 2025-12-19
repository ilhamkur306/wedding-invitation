"use client";
import { useState } from "react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn } from "lucide-react";
import Ornament from "@/components/ui/Ornament";
import SectionDivider from "@/components/ui/SectionDivider";

const photos = [
  "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=600&auto=format&fit=crop", // Wedding 1
  "https://images.unsplash.com/photo-1510076857177-7470076d4098?q=80&w=600&auto=format&fit=crop", // Wedding 2 (New)
  "https://images.unsplash.com/photo-1606800052052-a08af7148866?q=80&w=600&auto=format&fit=crop", // Wedding 3
  "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=600&auto=format&fit=crop", // Wedding 4
  "https://images.unsplash.com/photo-1532712938310-34cb3982ef74?q=80&w=600&auto=format&fit=crop", // Wedding 5 (New)
  "https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=600&auto=format&fit=crop", // Wedding 6 (New)
];

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <section className="py-16 md:py-24 px-4 md:px-6 relative bg-[#1A1512] overflow-hidden">
       {/* Section Dividers */}
       <SectionDivider position="top" color="#1A1512" />
       <SectionDivider position="bottom" color="#1A1512" />

       {/* Background Textures */}
       <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')] opacity-30"></div>
       <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-[#1A1512] via-transparent to-[#1A1512] z-0 pointer-events-none"></div>

       {/* Ornaments */}
       <div className="absolute top-10 right-0 opacity-10 pointer-events-none hidden md:block">
            <Ornament className="w-48 h-48 text-jawa-gold animate-spin-slow" />
       </div>
       <div className="absolute bottom-10 left-0 opacity-10 pointer-events-none hidden md:block">
            <Ornament className="w-48 h-48 text-jawa-gold animate-spin-slow-reverse" />
       </div>
       
       {/* Border Frame */}
       <div className="absolute inset-4 md:inset-8 border border-jawa-gold/20 z-0 pointer-events-none"></div>
       <div className="absolute inset-6 md:inset-10 border border-jawa-gold/10 z-0 pointer-events-none"></div>

       <div className="absolute top-4 left-4 md:top-8 md:left-8 w-16 h-16 border-t-2 border-l-2 border-jawa-gold opacity-50"></div>
       <div className="absolute top-4 right-4 md:top-8 md:right-8 w-16 h-16 border-t-2 border-r-2 border-jawa-gold opacity-50"></div>
       <div className="absolute bottom-4 left-4 md:bottom-8 md:left-8 w-16 h-16 border-b-2 border-l-2 border-jawa-gold opacity-50"></div>
       <div className="absolute bottom-4 right-4 md:bottom-8 md:right-8 w-16 h-16 border-b-2 border-r-2 border-jawa-gold opacity-50"></div>

      <div className="max-w-6xl mx-auto space-y-12 relative z-10">
        <SectionWrapper className="text-center">
          <h2 className="text-4xl md:text-5xl font-cinzel text-transparent bg-clip-text bg-gradient-to-r from-[#C6A87C] via-[#F2E6D6] to-[#C6A87C] mb-4 drop-shadow-sm">
            Galeri Momen
          </h2>
          <div className="flex items-center justify-center gap-4 mb-4">
              <div className="h-[1px] w-12 bg-jawa-gold/50"></div>
              <Ornament className="w-6 h-6 text-jawa-gold" />
              <div className="h-[1px] w-12 bg-jawa-gold/50"></div>
          </div>
          <p className="text-jawa-cream/80 italic font-light font-serif">
            "Setiap detik adalah kenangan yang abadi dalam bingkai cinta"
          </p>
        </SectionWrapper>

        <div className="columns-1 md:columns-3 gap-6 space-y-6">
          {photos.map((src, idx) => (
            <SectionWrapper key={idx} delay={idx * 0.1} className="break-inside-avoid">
              <motion.div
                whileHover={{ scale: 1.02, rotate: 1 }}
                className="relative overflow-hidden rounded-sm cursor-pointer group shadow-[0_0_15px_rgba(198,168,124,0.1)] border-[6px] border-[#2D1E15]"
                onClick={() => setSelectedImage(src)}
                layoutId={`gallery-img-${idx}`}
              >
                 {/* Inner Gold Border */}
                 <div className="absolute inset-0 border border-jawa-gold/30 z-20 pointer-events-none"></div>
                 
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 flex items-center justify-center backdrop-blur-[2px]">
                    <div className="transform translate-y-8 group-hover:translate-y-0 transition-transform duration-500 flex flex-col items-center text-jawa-gold">
                        <div className="p-3 border border-jawa-gold/50 rounded-full mb-3">
                            <ZoomIn size={24} />
                        </div>
                        <span className="font-cinzel tracking-widest text-sm uppercase">Lihat Foto</span>
                    </div>
                </div>
                {/* Note: Using img tag for simplicity with external placeholder URLs. In production use next/image with configured domains */}
                <img
                  src={src}
                  alt={`Gallery ${idx + 1}`}
                  className="w-full h-auto object-cover sepia-[0.2] group-hover:sepia-0 transition-all duration-500"
                  loading="lazy"
                />
              </motion.div>
            </SectionWrapper>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-[60] bg-black/95 flex items-center justify-center p-4 backdrop-blur-md"
          >
            <button
              className="absolute top-4 right-4 text-white/70 hover:text-jawa-gold transition-colors p-2 bg-white/5 rounded-full border border-white/10"
              onClick={() => setSelectedImage(null)}
            >
              <X size={32} />
            </button>
            
            <motion.div
                initial={{ scale: 0.8, opacity: 0, rotateX: 20 }}
                animate={{ scale: 1, opacity: 1, rotateX: 0 }}
                exit={{ scale: 0.8, opacity: 0, rotateX: -20 }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                className="relative max-w-full max-h-[90vh] p-2 bg-[#2D1E15] shadow-2xl border border-jawa-gold/30 rounded-sm"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="absolute inset-0 border border-jawa-gold/20 pointer-events-none m-1"></div>
                <img
                src={selectedImage}
                alt="Gallery Preview"
                className="max-w-full max-h-[85vh] object-contain"
                />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
