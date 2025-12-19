"use client";
import { useState } from "react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import { MessageCircle, Send, User, Heart } from "lucide-react";
import Ornament from "@/components/ui/Ornament";
import SectionDivider from "@/components/ui/SectionDivider";
import { motion, AnimatePresence } from "framer-motion";

const initialWishes = [
  {
    name: "Budi Santoso",
    relation: "Teman SMA Rama",
    msg: "Selamat menempuh hidup baru Bro Rama! Semoga menjadi keluarga yang sakinah, mawaddah, warahmah. Bahagia selalu!",
    color: "bg-blue-100",
  },
  {
    name: "Siti Aminah",
    relation: "Sahabat Shinta",
    msg: "Happy Wedding Shinta sayang! Cantik banget pasti nanti. Langgeng terus yaa sampai kakek nenek.",
    color: "bg-pink-100",
  },
  {
    name: "Keluarga Besar Pak Haryono",
    relation: "Kerabat",
    msg: "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fii khair. Selamat berbahagia untuk kedua mempelai.",
    color: "bg-green-100",
  },
  {
    name: "Dinda & Riko",
    relation: "Teman Kuliah",
    msg: "Selamat yaaa! Akhirnya nyusul juga. Ditunggu makan-makannya hehe. Doa terbaik untuk kalian berdua.",
    color: "bg-purple-100",
  },
];

export default function Wishes() {
  const [wishes, setWishes] = useState(initialWishes);
  const [formData, setFormData] = useState({ name: "", relation: "", msg: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      const newWish = {
        name: formData.name,
        relation: formData.relation,
        msg: formData.msg,
        color: "bg-jawa-cream",
      };
      
      setWishes([newWish, ...wishes]);
      setFormData({ name: "", relation: "", msg: "" });
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <section className="py-16 md:py-24 px-4 md:px-6 bg-[#1A1512] text-jawa-cream relative overflow-hidden">
        <SectionDivider position="top" color="#1A1512" />
        <SectionDivider position="bottom" color="#1A1512" />

        {/* Background Texture */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/wood-pattern.png')] opacity-20"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#1A1512] via-transparent to-[#1A1512] pointer-events-none"></div>
        
        {/* Background Decoration */}
        <div className="absolute top-0 left-0 opacity-10 hidden md:block">
             <Ornament className="w-64 h-64 text-jawa-gold" />
        </div>
        <div className="absolute bottom-0 right-0 opacity-10 hidden md:block">
             <Ornament className="w-64 h-64 text-jawa-gold" rotate={180} />
        </div>

      <div className="max-w-6xl mx-auto relative z-10 grid lg:grid-cols-3 gap-12">
        {/* Form Section */}
        <div className="lg:col-span-1">
            <SectionWrapper className="bg-[#2D1E15]/80 backdrop-blur-md p-6 md:p-8 rounded-2xl border border-jawa-gold/30 sticky top-24 shadow-[0_0_30px_rgba(0,0,0,0.3)]">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/batik-pattern.png')] opacity-5 pointer-events-none"></div>
                <h3 className="text-2xl md:text-3xl font-cinzel text-transparent bg-clip-text bg-gradient-to-r from-[#F2E6D6] to-[#C6A87C] mb-6 flex items-center gap-3 drop-shadow-sm">
                    <MessageCircle size={28} className="text-jawa-gold" />
                    Kirim Ucapan
                </h3>
                <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
                    <div>
                        <label className="block text-[10px] font-bold uppercase tracking-widest text-jawa-gold/70 mb-2 ml-1 font-cinzel">Nama Lengkap</label>
                        <div className="relative group">
                            <User className="absolute left-3 top-3 text-jawa-gold/50 group-focus-within:text-jawa-gold transition-colors" size={18} />
                            <input 
                                type="text" 
                                required
                                value={formData.name}
                                onChange={(e) => setFormData({...formData, name: e.target.value})}
                                className="w-full bg-[#1A1512] border border-jawa-gold/20 text-jawa-cream pl-10 pr-4 py-3 rounded-lg focus:outline-none focus:border-jawa-gold/60 focus:ring-1 focus:ring-jawa-gold/60 transition-all text-sm placeholder:text-white/20"
                                placeholder="Tulis nama anda"
                            />
                        </div>
                    </div>
                    <div>
                        <label className="block text-[10px] font-bold uppercase tracking-widest text-jawa-gold/70 mb-2 ml-1 font-cinzel">Hubungan / Relasi</label>
                        <div className="relative group">
                            <Heart className="absolute left-3 top-3 text-jawa-gold/50 group-focus-within:text-jawa-gold transition-colors" size={18} />
                            <input 
                                type="text" 
                                value={formData.relation}
                                onChange={(e) => setFormData({...formData, relation: e.target.value})}
                                className="w-full bg-[#1A1512] border border-jawa-gold/20 text-jawa-cream pl-10 pr-4 py-3 rounded-lg focus:outline-none focus:border-jawa-gold/60 focus:ring-1 focus:ring-jawa-gold/60 transition-all text-sm placeholder:text-white/20"
                                placeholder="Contoh: Teman SMA, Kerabat, dll"
                            />
                        </div>
                    </div>
                    <div>
                        <label className="block text-[10px] font-bold uppercase tracking-widest text-jawa-gold/70 mb-2 ml-1 font-cinzel">Ucapan & Doa</label>
                        <textarea 
                            required
                            value={formData.msg}
                            onChange={(e) => setFormData({...formData, msg: e.target.value})}
                            className="w-full bg-[#1A1512] border border-jawa-gold/20 text-jawa-cream p-4 rounded-lg focus:outline-none focus:border-jawa-gold/60 focus:ring-1 focus:ring-jawa-gold/60 transition-all text-sm h-32 resize-none placeholder:text-white/20"
                            placeholder="Tuliskan ucapan dan doa restu untuk kedua mempelai..."
                        ></textarea>
                    </div>
                    
                    <button 
                        type="submit" 
                        disabled={isSubmitting}
                        className="w-full bg-gradient-to-r from-jawa-gold to-[#B8860B] text-[#2D1E15] font-bold py-3.5 rounded-lg hover:shadow-[0_0_20px_rgba(198,168,124,0.4)] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 uppercase tracking-widest text-xs font-cinzel"
                    >
                        {isSubmitting ? (
                            <>
                                <div className="w-4 h-4 border-2 border-[#2D1E15] border-t-transparent rounded-full animate-spin"></div>
                                Mengirim...
                            </>
                        ) : (
                            <>
                                <Send size={18} />
                                Kirim Ucapan
                            </>
                        )}
                    </button>
                </form>
            </SectionWrapper>
        </div>

        {/* Wishes List */}
        <div className="lg:col-span-2">
            <SectionWrapper delay={0.2}>
                 <div className="flex items-center justify-between mb-8">
                    <div>
                        <h3 className="text-3xl md:text-4xl font-cinzel text-transparent bg-clip-text bg-gradient-to-r from-[#F2E6D6] to-[#C6A87C] mb-2 drop-shadow-sm">Doa & Ucapan</h3>
                        <p className="text-jawa-cream/60 text-sm font-light italic font-serif">"Doa restu Anda merupakan kado terindah bagi kami"</p>
                    </div>
                    <div className="hidden md:block w-32 h-[1px] bg-gradient-to-l from-transparent to-jawa-gold/50"></div>
                 </div>

                 <div className="h-[400px] md:h-[600px] overflow-y-auto pr-4 custom-scrollbar space-y-4">
                    <AnimatePresence>
                        {wishes.map((wish, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                className="bg-[#2D1E15]/60 backdrop-blur-sm p-6 rounded-xl border border-jawa-gold/10 hover:border-jawa-gold/30 transition-colors group relative overflow-hidden"
                            >
                                <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-jawa-gold/20 to-transparent group-hover:from-jawa-gold/50 transition-colors"></div>
                                
                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-jawa-gold to-[#8B5E3C] flex items-center justify-center text-[#2D1E15] font-bold text-lg shadow-inner">
                                        {wish.name.charAt(0)}
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
                                            <h4 className="font-cinzel text-lg text-jawa-gold">{wish.name}</h4>
                                            <span className="text-[10px] px-2 py-1 rounded-full bg-white/5 text-jawa-cream/60 border border-white/5 uppercase tracking-wider font-cinzel">{wish.relation}</span>
                                        </div>
                                        <p className="text-jawa-cream/80 text-sm leading-relaxed font-light font-serif">"{wish.msg}"</p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                 </div>
            </SectionWrapper>
        </div>
      </div>
    </section>
  );
}