"use client";
import SectionWrapper from "@/components/ui/SectionWrapper";
import { QrCode, Download, Share2 } from "lucide-react";
import { motion } from "framer-motion";
import SectionDivider from "@/components/ui/SectionDivider";
import Ornament from "@/components/ui/Ornament";

export default function DigitalTicket({ guestName = "Tamu Undangan" }) {
  // Generate a consistent "dummy" QR code pattern or use a placeholder API
  // For this demo, we use a QR code API
  const qrValue = `Wedding of Rama & Shinta - Guest: ${guestName}`;
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(qrValue)}&color=2C241B&bgcolor=F5F2EB`;

  return (
    <section className="py-16 md:py-24 px-6 relative bg-[#1A1512] overflow-hidden">
        <SectionDivider position="top" color="#1A1512" />
        <SectionDivider position="bottom" color="#1A1512" />

        {/* Background Texture */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')] opacity-30"></div>
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-[#1A1512] via-transparent to-[#1A1512] z-0 pointer-events-none"></div>

      <div className="max-w-md mx-auto relative z-10">
        <SectionWrapper className="text-center mb-12">
          <div className="inline-block mb-4 p-3 rounded-full border border-jawa-gold/30 bg-[#2D1E15]">
               <QrCode size={24} className="text-jawa-gold" />
          </div>
          <h2 className="text-3xl md:text-4xl font-cinzel text-transparent bg-clip-text bg-gradient-to-r from-[#C6A87C] via-[#F2E6D6] to-[#C6A87C] mb-4 drop-shadow-sm">
            Digital Ticket
          </h2>
          <p className="text-jawa-cream/70 text-sm font-light italic">
            "Mohon tunjukkan kode QR ini kepada penerima tamu saat memasuki venue acara."
          </p>
        </SectionWrapper>

        <SectionWrapper delay={0.2}>
            <div className="relative group perspective-1000">
                <div className="relative bg-[#F5F2EB] rounded-2xl shadow-[0_0_30px_rgba(198,168,124,0.2)] overflow-hidden border-4 border-[#2D1E15] transform transition-transform duration-500 group-hover:rotate-y-2">
                    {/* Inner Gold Border */}
                    <div className="absolute inset-2 border border-jawa-gold/40 rounded-xl pointer-events-none z-20"></div>
                    <div className="absolute inset-3 border border-jawa-gold/20 rounded-lg pointer-events-none z-20"></div>

                    {/* Ticket Header */}
                    <div className="bg-[#2D1E15] p-6 text-center relative overflow-hidden">
                        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/wood-pattern.png')]"></div>
                         {/* Ornaments */}
                        <div className="absolute top-2 left-2 opacity-30">
                            <Ornament className="w-12 h-12 text-jawa-gold" />
                        </div>
                        <div className="absolute top-2 right-2 opacity-30">
                            <Ornament className="w-12 h-12 text-jawa-gold transform scale-x-[-1]" />
                        </div>

                        <h3 className="text-jawa-gold font-cursive text-3xl mb-1 relative z-10 drop-shadow-md">Rama & Shinta</h3>
                        <p className="text-jawa-cream/60 text-[10px] uppercase tracking-[0.3em] relative z-10 font-cinzel">The Wedding Celebration</p>
                        
                        {/* Punch Hole */}
                        <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-8 h-8 bg-[#1A1512] rounded-full z-20 border-4 border-[#F5F2EB]"></div>
                    </div>

                    {/* Ticket Body */}
                    <div className="p-6 md:p-8 flex flex-col items-center gap-6 relative pt-10">
                        {/* Dashed Line */}
                        <div className="absolute top-0 left-4 right-4 border-t-2 border-dashed border-[#2D1E15]/20"></div>

                        <div className="text-center space-y-2 mt-2">
                            <p className="text-[10px] text-jawa-brown/60 uppercase tracking-widest font-cinzel">Guest Name</p>
                            <h4 className="text-2xl font-bold text-[#2D1E15] font-serif border-b border-jawa-gold/30 pb-2 px-4 capitalize">{guestName}</h4>
                            <span className="inline-block px-4 py-1 bg-[#2D1E15] text-jawa-gold text-[10px] font-bold uppercase tracking-widest rounded-full mt-2 shadow-sm font-cinzel">
                                VIP ACCESS
                            </span>
                        </div>

                        <div className="p-4 bg-white rounded-xl border-2 border-jawa-gold/20 shadow-inner">
                            <img src={qrUrl} alt="QR Code" className="w-40 h-40 mix-blend-multiply opacity-90" />
                        </div>

                        <div className="text-center">
                            <p className="text-[10px] text-jawa-brown/60 mb-1 uppercase tracking-widest font-cinzel">Date & Time</p>
                            <p className="text-sm font-bold text-[#2D1E15] font-cinzel">Sabtu, 25 Desember 2025 • 11:00 WIB</p>
                        </div>
                    </div>

                    {/* Ticket Footer / Actions */}
                    <div className="bg-[#E5D5B7]/30 p-4 border-t border-[#2D1E15]/10 flex justify-around relative z-30">
                        <button className="flex flex-col items-center gap-1 text-[10px] uppercase tracking-wider font-bold text-[#2D1E15]/60 hover:text-[#2D1E15] transition-colors group font-cinzel">
                            <div className="p-2 rounded-full bg-white/50 group-hover:bg-white transition-colors shadow-sm">
                                <Download size={16} />
                            </div>
                            <span>Simpan</span>
                        </button>
                        <button className="flex flex-col items-center gap-1 text-[10px] uppercase tracking-wider font-bold text-[#2D1E15]/60 hover:text-[#2D1E15] transition-colors group font-cinzel">
                            <div className="p-2 rounded-full bg-white/50 group-hover:bg-white transition-colors shadow-sm">
                                <Share2 size={16} />
                            </div>
                            <span>Bagikan</span>
                        </button>
                    </div>
                </div>
            </div>
        </SectionWrapper>
      </div>
    </section>
  );
}
