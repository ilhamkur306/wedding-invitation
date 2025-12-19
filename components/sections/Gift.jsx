"use client";
import { useState } from "react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import { Copy, Gift as GiftIcon, Check, MessageCircle, CreditCard } from "lucide-react";
import Ornament from "@/components/ui/Ornament";
import SectionDivider from "@/components/ui/SectionDivider";

export default function Gift() {
  const [copied, setCopied] = useState("");

  const handleCopy = (text, type) => {
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(""), 2000);
  };

  const handleConfirm = () => {
    const message = "Halo, saya ingin konfirmasi pengiriman kado pernikahan untuk Rama & Shinta.";
    const waUrl = `https://wa.me/6281234567890?text=${encodeURIComponent(message)}`;
    window.open(waUrl, "_blank");
  };

  const banks = [
    { name: "BCA", number: "1234567890", owner: "Rama Wijaya", color: "from-[#103385] to-[#0A2259]" },
    { name: "MANDIRI", number: "0987654321", owner: "Dewi Shinta", color: "from-[#0060AF] to-[#004075]" },
  ];

  return (
    <section className="py-16 md:py-24 px-4 md:px-6 relative bg-[#1A1512] overflow-hidden">
        <SectionDivider position="top" color="#1A1512" />
        <SectionDivider position="bottom" color="#1A1512" />

        {/* Background Texture */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')] opacity-30"></div>
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-[#1A1512] via-transparent to-[#1A1512] z-0 pointer-events-none"></div>

      <div className="max-w-4xl mx-auto space-y-12 relative z-10">
        <SectionWrapper className="text-center">
            <div className="inline-flex items-center justify-center p-6 border border-jawa-gold/30 rounded-full mb-6 relative">
                 <div className="absolute inset-1 border border-jawa-gold/10 rounded-full animate-spin-slow"></div>
                 <GiftIcon size={32} className="text-jawa-gold relative z-10" />
            </div>
          <h2 className="text-3xl md:text-5xl font-cinzel text-transparent bg-clip-text bg-gradient-to-r from-[#C6A87C] via-[#F2E6D6] to-[#C6A87C] mb-6 drop-shadow-sm">
            Wedding Gift
          </h2>
          <p className="text-jawa-cream/80 italic max-w-2xl mx-auto font-light leading-relaxed font-serif">
            "Doa restu Anda merupakan karunia yang sangat berarti bagi kami. Namun jika memberi adalah ungkapan tanda kasih Anda, kami menyediakan dompet digital untuk memudahkan Anda."
          </p>
        </SectionWrapper>

        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {banks.map((bank, idx) => (
            <SectionWrapper key={idx} delay={idx * 0.2}>
                <div className="relative group perspective-1000">
                    <div className={`relative h-56 rounded-2xl p-8 text-white shadow-2xl bg-gradient-to-br ${bank.color} overflow-hidden transform transition-transform duration-500 group-hover:scale-[1.02] group-hover:rotate-y-2 border border-white/10`}>
                        {/* Chip & Logo Placeholder */}
                        <div className="flex justify-between items-start mb-8">
                            <div className="w-12 h-10 bg-gradient-to-br from-yellow-200 to-yellow-500 rounded-lg opacity-80 shadow-inner flex items-center justify-center">
                                <div className="w-8 h-6 border border-yellow-600/30 rounded"></div>
                            </div>
                            <span className="font-bold text-xl tracking-widest opacity-80 font-cinzel">{bank.name}</span>
                        </div>

                        {/* Card Number */}
                        <div className="mb-6">
                            <p className="font-mono text-2xl md:text-3xl tracking-widest drop-shadow-md">{bank.number}</p>
                        </div>

                        {/* Owner & Copy Button */}
                        <div className="flex justify-between items-end">
                            <div>
                                <p className="text-xs opacity-60 uppercase tracking-widest mb-1 font-cinzel">Card Holder</p>
                                <p className="font-medium tracking-wide uppercase font-cinzel">{bank.owner}</p>
                            </div>
                            <button
                                onClick={() => handleCopy(bank.number, bank.name)}
                                className="p-2 bg-white/20 hover:bg-white/30 rounded-full backdrop-blur-sm transition-colors"
                                title="Salin Nomor Rekening"
                            >
                                {copied === bank.name ? <Check size={20} /> : <Copy size={20} />}
                            </button>
                        </div>
                        
                        {/* Shimmer Effect */}
                        <div className="absolute top-0 -left-[100%] w-[50%] h-full bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-[-25deg] group-hover:animate-shimmer pointer-events-none"></div>
                    </div>
                </div>
            </SectionWrapper>
          ))}
        </div>
        
        <div className="flex justify-center mt-8">
             <button
                onClick={handleConfirm}
                className="inline-flex items-center gap-3 px-8 py-3 bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-full transition-all duration-300 shadow-lg hover:shadow-green-500/30 font-bold tracking-wide group font-cinzel"
            >
                <MessageCircle size={20} className="group-hover:scale-110 transition-transform" />
                Konfirmasi Via WhatsApp
            </button>
        </div>

        <SectionWrapper delay={0.4} className="text-center relative mt-12">
             <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
                 <Ornament className="w-64 h-64 text-jawa-gold" />
             </div>
            <div className="bg-[#2D1E15]/80 backdrop-blur-sm p-8 rounded-2xl shadow-xl border border-jawa-gold/20 max-w-lg mx-auto relative z-10">
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-[#1A1512] p-3 rounded-full border border-jawa-gold/30">
                    <GiftIcon size={24} className="text-jawa-gold" />
                </div>
                <h3 className="text-xl font-serif text-jawa-gold mb-4 mt-2">Kirim Kado Fisik</h3>
                <p className="text-jawa-cream/80 mb-6 text-sm leading-relaxed">
                    Jl. Keraton No. 1, Yogyakarta <br/> (Kediaman Bapak Prabu Dasarata)
                </p>
                <button
                     onClick={() => handleCopy("Jl. Keraton No. 1, Yogyakarta", "address")}
                     className="inline-flex items-center gap-2 px-6 py-2 bg-transparent border border-jawa-gold text-jawa-gold rounded-full hover:bg-jawa-gold hover:text-[#2D1E15] transition-all duration-300 text-sm font-medium"
                  >
                    {copied === "address" ? <Check size={16} /> : <Copy size={16} />}
                    {copied === "address" ? "Alamat Disalin" : "Salin Alamat"}
                  </button>
            </div>
        </SectionWrapper>
      </div>
    </section>
  );
}
