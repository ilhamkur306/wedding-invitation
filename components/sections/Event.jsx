"use client";
import SectionDivider from "@/components/ui/SectionDivider";
import SectionWrapper from "@/components/ui/SectionWrapper";
import { Calendar, Clock, MapPin, CalendarCheck } from "lucide-react";
import Ornament from "@/components/ui/Ornament";

export default function Event() {
  const addToCalendar = (event) => {
    const title = encodeURIComponent(event.title);
    const details = encodeURIComponent(event.details);
    const location = encodeURIComponent(event.location);
    const start = event.start; // Format: YYYYMMDDTHHMMSSZ
    const end = event.end;

    const googleUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&details=${details}&location=${location}&dates=${start}/${end}`;
    window.open(googleUrl, "_blank");
  };

  const akadData = {
    title: "Akad Nikah Rama & Shinta",
    details: "Mohon doa restu untuk pernikahan kami.",
    location: "Masjid Agung Jawa Tengah",
    start: "20251225T010000Z", // 08:00 WIB in UTC is 01:00
    end: "20251225T040000Z"
  };

  const resepsiData = {
    title: "Resepsi Pernikahan Rama & Shinta",
    details: "Kami mengundang Anda untuk merayakan pernikahan kami.",
    location: "Gedung Pernikahan Keraton, Yogyakarta",
    start: "20251225T040000Z", // 11:00 WIB in UTC is 04:00
    end: "20251225T070000Z"
  };

  return (
    <section className="py-20 md:py-32 px-4 md:px-6 bg-[#2D1E15] text-jawa-cream relative overflow-hidden">
        {/* Top Divider (Cream color from previous section) */}
        <SectionDivider position="top" color="#F7F1E3" />

        {/* Decorative Background Elements */}
        <div className="absolute inset-0 bg-batik-dark opacity-10 mix-blend-overlay"></div>
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/wood-pattern.png')] mix-blend-overlay"></div>
        
        <div className="absolute top-20 left-0 opacity-10 pointer-events-none">
            <Ornament className="w-64 h-64 text-jawa-gold" rotate={180} />
        </div>
        <div className="absolute bottom-20 right-0 opacity-10 pointer-events-none">
            <Ornament className="w-64 h-64 text-jawa-gold" rotate={0} />
        </div>

      <div className="max-w-6xl mx-auto text-center space-y-20 relative z-10">
        <SectionWrapper>
          <div className="inline-block relative">
             <h2 className="text-5xl md:text-6xl font-cinzel text-gradient-gold mb-6 drop-shadow-md">
                Rangkaian Acara
             </h2>
             <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-transparent via-jawa-gold to-transparent"></div>
          </div>
          <p className="text-jawa-cream/80 max-w-2xl mx-auto mt-8 text-lg font-cinzel italic">
            Dengan memohon rahmat dan ridho Allah SWT, kami bermaksud menyelenggarakan acara pernikahan putra-putri kami pada:
          </p>
        </SectionWrapper>

        <div className="grid md:grid-cols-2 gap-8 md:gap-16">
          {/* Akad Nikah */}
          <SectionWrapper delay={0.2} className="group relative">
             {/* Card Background with Gold Border Effect */}
             <div className="absolute inset-0 bg-[#2C241B] rounded-[2rem] md:rounded-[3rem] border border-jawa-gold/30 transform transition-transform duration-500 group-hover:scale-[1.02] shadow-2xl"></div>
             <div className="absolute inset-2 border border-jawa-gold/10 border-dashed rounded-[1.5rem] md:rounded-[2.5rem] pointer-events-none"></div>
             
             {/* Content */}
             <div className="relative p-8 md:p-14 flex flex-col items-center">
                <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-[#2D1E15] px-6 py-2 border border-jawa-gold shadow-lg rounded-full z-10 w-max">
                    <span className="text-jawa-gold font-cinzel text-xs md:text-sm tracking-[0.2em] md:tracking-[0.3em] uppercase">Sacred Moment</span>
                </div>
                
                <h3 className="text-3xl md:text-4xl font-cinzel text-jawa-gold mb-8 md:mb-10 mt-4">Akad Nikah</h3>
                
                <div className="space-y-8 w-full">
                  <div className="flex flex-col items-center gap-3 group-hover:transform group-hover:-translate-y-1 transition-transform duration-300">
                    <Calendar className="w-10 h-10 text-jawa-gold/80 mb-1" />
                    <span className="text-2xl font-cinzel text-jawa-cream">Sabtu, 25 Desember 2025</span>
                  </div>
                  
                  <div className="w-full h-px bg-gradient-to-r from-transparent via-jawa-gold/20 to-transparent"></div>

                  <div className="flex flex-col items-center gap-3 group-hover:transform group-hover:-translate-y-1 transition-transform duration-300 delay-75">
                    <Clock className="w-10 h-10 text-jawa-gold/80 mb-1" />
                    <span className="text-2xl font-cinzel text-jawa-cream">08.00 WIB - Selesai</span>
                  </div>

                  <div className="w-full h-px bg-gradient-to-r from-transparent via-jawa-gold/20 to-transparent"></div>

                  <div className="flex flex-col items-center gap-3 group-hover:transform group-hover:-translate-y-1 transition-transform duration-300 delay-150">
                    <MapPin className="w-10 h-10 text-jawa-gold/80 mb-1" />
                    <span className="text-2xl font-cinzel text-jawa-cream text-center">Masjid Agung Jawa Tengah</span>
                    <p className="text-sm text-jawa-cream/50 font-sans tracking-wide">Jl. Gajah Raya, Sambirejo, Kec. Gayamsari</p>
                  </div>

                   <button 
                      onClick={() => addToCalendar(akadData)}
                      className="mt-6 inline-flex items-center gap-3 px-8 py-3 bg-[#2D1E15] hover:bg-jawa-gold hover:text-[#2D1E15] text-jawa-gold rounded-full transition-all duration-300 text-sm font-medium border border-jawa-gold/50 shadow-[0_0_15px_rgba(198,168,124,0.1)] hover:shadow-[0_0_25px_rgba(198,168,124,0.4)] group-hover:scale-105"
                   >
                      <CalendarCheck size={18} />
                      Simpan ke Kalender
                   </button>
                </div>
             </div>
          </SectionWrapper>

          {/* Resepsi */}
          <SectionWrapper delay={0.4} className="group relative">
             {/* Card Background */}
             <div className="absolute inset-0 bg-[#2C241B] rounded-[2rem] md:rounded-[3rem] border border-jawa-gold/30 transform transition-transform duration-500 group-hover:scale-[1.02] shadow-2xl"></div>
             <div className="absolute inset-2 border border-jawa-gold/10 border-dashed rounded-[1.5rem] md:rounded-[2.5rem] pointer-events-none"></div>

             {/* Content */}
             <div className="relative p-8 md:p-14 flex flex-col items-center">
                <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-[#2D1E15] px-6 py-2 border border-jawa-gold shadow-lg rounded-full z-10 w-max">
                    <span className="text-jawa-gold font-cinzel text-xs md:text-sm tracking-[0.2em] md:tracking-[0.3em] uppercase">Celebration</span>
                </div>
                
                <h3 className="text-3xl md:text-4xl font-cinzel text-jawa-gold mb-8 md:mb-10 mt-4">Resepsi</h3>
                
                <div className="space-y-8 w-full">
                  <div className="flex flex-col items-center gap-3 group-hover:transform group-hover:-translate-y-1 transition-transform duration-300">
                    <Calendar className="w-10 h-10 text-jawa-gold/80 mb-1" />
                    <span className="text-2xl font-cinzel text-jawa-cream">Sabtu, 25 Desember 2025</span>
                  </div>
                  
                  <div className="w-full h-px bg-gradient-to-r from-transparent via-jawa-gold/20 to-transparent"></div>

                  <div className="flex flex-col items-center gap-3 group-hover:transform group-hover:-translate-y-1 transition-transform duration-300 delay-75">
                    <Clock className="w-10 h-10 text-jawa-gold/80 mb-1" />
                    <span className="text-2xl font-cinzel text-jawa-cream">11.00 WIB - Selesai</span>
                  </div>

                  <div className="w-full h-px bg-gradient-to-r from-transparent via-jawa-gold/20 to-transparent"></div>

                  <div className="flex flex-col items-center gap-3 group-hover:transform group-hover:-translate-y-1 transition-transform duration-300 delay-150">
                    <MapPin className="w-10 h-10 text-jawa-gold/80 mb-1" />
                    <span className="text-2xl font-cinzel text-jawa-cream text-center">Gedung Pernikahan Keraton</span>
                    <p className="text-sm text-jawa-cream/50 font-sans tracking-wide">Yogyakarta</p>
                  </div>

                   <button 
                      onClick={() => addToCalendar(resepsiData)}
                      className="mt-6 inline-flex items-center gap-3 px-8 py-3 bg-[#2D1E15] hover:bg-jawa-gold hover:text-[#2D1E15] text-jawa-gold rounded-full transition-all duration-300 text-sm font-medium border border-jawa-gold/50 shadow-[0_0_15px_rgba(198,168,124,0.1)] hover:shadow-[0_0_25px_rgba(198,168,124,0.4)] group-hover:scale-105"
                   >
                      <CalendarCheck size={18} />
                      Simpan ke Kalender
                   </button>
                </div>
             </div>
          </SectionWrapper>
        </div>
      </div>
      
      {/* Bottom Divider */}
      <SectionDivider position="bottom" color="#FDF8F0" />
    </section>
  );
}
