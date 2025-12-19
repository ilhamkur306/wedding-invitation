"use client";
import { useState } from "react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import { Send, CheckCircle2 } from "lucide-react";
import SectionDivider from "@/components/ui/SectionDivider";
import Ornament from "@/components/ui/Ornament";

export default function RSVP() {
  const [form, setForm] = useState({ name: "", attendance: "hadir", guests: 1, message: "" });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    // Simulate submission
    setTimeout(() => {
        alert(`Terima kasih ${form.name} atas konfirmasinya!`);
        setIsSubmitted(false);
        setForm({ name: "", attendance: "hadir", guests: 1, message: "" });
    }, 1000);
  };

  return (
    <section className="py-16 md:py-24 px-6 relative bg-[#2C241B] overflow-hidden">
      <SectionDivider position="top" color="#2C241B" />
      <SectionDivider position="bottom" color="#2C241B" />

      {/* Background Texture */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/wood-pattern.png')] opacity-30"></div>
      
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
         <div className="absolute top-1/2 left-10 -translate-x-1/2 md:translate-x-0 -translate-y-1/2 opacity-5">
             <Ornament className="w-32 h-32 md:w-64 md:h-64 text-jawa-gold animate-spin-slow" />
         </div>
         <div className="absolute top-1/2 right-10 translate-x-1/2 md:translate-x-0 -translate-y-1/2 opacity-5">
             <Ornament className="w-32 h-32 md:w-64 md:h-64 text-jawa-gold animate-spin-slow-reverse" />
         </div>
      </div>

      <div className="max-w-3xl mx-auto space-y-8 md:space-y-12 relative z-10">
        <SectionWrapper className="text-center">
          <div className="inline-block mb-4">
               <Ornament className="w-10 h-10 md:w-12 md:h-12 text-jawa-gold mx-auto mb-2" />
          </div>
          <h2 className="text-3xl md:text-5xl font-cinzel text-transparent bg-clip-text bg-gradient-to-r from-[#C6A87C] via-[#F2E6D6] to-[#C6A87C] mb-4 drop-shadow-sm">
            RSVP
          </h2>
          <p className="text-jawa-cream/80 font-light italic max-w-xl mx-auto leading-relaxed font-serif text-sm md:text-base">
            Kehadiran Anda adalah doa restu bagi kami. Mohon konfirmasi kehadiran Anda untuk menyempurnakan hari bahagia ini.
          </p>
        </SectionWrapper>

        <SectionWrapper delay={0.2}>
          <div className="relative p-1 rounded-2xl bg-gradient-to-br from-jawa-gold/40 via-transparent to-jawa-gold/10">
              <form onSubmit={handleSubmit} className="relative space-y-6 md:space-y-8 bg-[#1A1512]/90 p-6 md:p-12 rounded-xl shadow-2xl backdrop-blur-sm border border-jawa-gold/10">
                {/* Corner Ornaments */}
                <div className="absolute top-4 left-4 w-8 h-8 border-t border-l border-jawa-gold/30"></div>
                <div className="absolute top-4 right-4 w-8 h-8 border-t border-r border-jawa-gold/30"></div>
                <div className="absolute bottom-4 left-4 w-8 h-8 border-b border-l border-jawa-gold/30"></div>
                <div className="absolute bottom-4 right-4 w-8 h-8 border-b border-r border-jawa-gold/30"></div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-jawa-gold uppercase tracking-[0.2em] ml-1 font-cinzel">Nama Lengkap</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-6 py-4 bg-white/5 border border-jawa-gold/20 rounded-lg focus:outline-none focus:border-jawa-gold focus:bg-white/10 text-jawa-cream placeholder-white/20 transition-all duration-300"
                    placeholder="Masukkan nama Anda"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-jawa-gold uppercase tracking-[0.2em] ml-1 font-cinzel">Konfirmasi Kehadiran</label>
                  <div className="grid grid-cols-2 gap-4">
                    <label className={`flex items-center justify-center gap-3 p-4 rounded-lg border cursor-pointer transition-all duration-300 ${form.attendance === "hadir" ? "bg-jawa-gold/20 border-jawa-gold text-jawa-gold" : "bg-white/5 border-white/10 text-white/60 hover:bg-white/10"}`}>
                      <input
                        type="radio"
                        name="attendance"
                        value="hadir"
                        checked={form.attendance === "hadir"}
                        onChange={(e) => setForm({ ...form, attendance: e.target.value })}
                        className="hidden"
                      />
                      <CheckCircle2 size={18} className={form.attendance === "hadir" ? "opacity-100" : "opacity-0"} />
                      <span className="font-cinzel text-sm">Hadir</span>
                    </label>
                    <label className={`flex items-center justify-center gap-3 p-4 rounded-lg border cursor-pointer transition-all duration-300 ${form.attendance === "tidak" ? "bg-red-500/20 border-red-500 text-red-400" : "bg-white/5 border-white/10 text-white/60 hover:bg-white/10"}`}>
                      <input
                        type="radio"
                        name="attendance"
                        value="tidak"
                        checked={form.attendance === "tidak"}
                        onChange={(e) => setForm({ ...form, attendance: e.target.value })}
                        className="hidden"
                      />
                      <CheckCircle2 size={18} className={form.attendance === "tidak" ? "opacity-100" : "opacity-0"} />
                      <span className="font-cinzel text-sm">Berhalangan</span>
                    </label>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-jawa-gold uppercase tracking-[0.2em] ml-1 font-cinzel">Jumlah Tamu</label>
                   <div className="relative">
                       <select
                         value={form.guests}
                         onChange={(e) => setForm({ ...form, guests: parseInt(e.target.value) })}
                         className="w-full px-6 py-4 bg-white/5 border border-jawa-gold/20 rounded-lg focus:outline-none focus:border-jawa-gold text-jawa-cream transition-all appearance-none cursor-pointer"
                       >
                         {[1, 2, 3, 4, 5].map(num => (
                           <option key={num} value={num} className="bg-[#2C241B] text-jawa-cream">{num} Orang</option>
                         ))}
                       </select>
                       <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-jawa-gold/50">
                           ▼
                       </div>
                   </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-jawa-gold uppercase tracking-[0.2em] ml-1 font-cinzel">Pesan & Doa</label>
                  <textarea
                    rows="4"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-6 py-4 bg-white/5 border border-jawa-gold/20 rounded-lg focus:outline-none focus:border-jawa-gold focus:bg-white/10 text-jawa-cream placeholder-white/20 transition-all duration-300 resize-none"
                    placeholder="Tuliskan ucapan selamat..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitted}
                  className="w-full py-4 bg-gradient-to-r from-jawa-gold to-[#D4AF37] text-[#2D1E15] font-bold text-lg rounded-lg hover:shadow-[0_0_20px_rgba(198,168,124,0.4)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 shadow-lg flex items-center justify-center gap-3 group uppercase tracking-widest font-cinzel"
                >
                  <span>{isSubmitted ? "Mengirim..." : "Kirim Konfirmasi"}</span>
                  {!isSubmitted && <Send size={20} className="group-hover:translate-x-1 transition-transform" />}
                </button>
              </form>
          </div>
        </SectionWrapper>
      </div>
    </section>
  );
}
