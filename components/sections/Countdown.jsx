"use client";
import { useState, useEffect } from "react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import Ornament from "@/components/ui/Ornament";

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const targetDate = new Date("2025-12-25T08:00:00").getTime();

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance < 0) {
        clearInterval(interval);
      } else {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000),
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-12 bg-[#1A1512]">
      <SectionWrapper className="max-w-4xl mx-auto px-6 relative">
        {/* Background Texture */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/wood-pattern.png')] opacity-20 rounded-xl"></div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 text-center relative z-10">
          {[
            { label: "Hari", value: timeLeft.days },
            { label: "Jam", value: timeLeft.hours },
            { label: "Menit", value: timeLeft.minutes },
            { label: "Detik", value: timeLeft.seconds },
          ].map((item, idx) => (
            <div key={idx} className="group relative">
                <div className="absolute inset-0 bg-jawa-gold/5 transform rotate-3 rounded-lg transition-transform group-hover:rotate-6 duration-500"></div>
                <div className="relative bg-[#2D1E15] border border-jawa-gold/20 rounded-lg p-4 shadow-[0_4px_20px_rgba(0,0,0,0.3)] backdrop-blur-sm group-hover:border-jawa-gold/50 transition-colors duration-500">
                  <div className="absolute top-1 left-1 opacity-30">
                      <Ornament className="w-4 h-4 text-jawa-gold" />
                  </div>
                  <div className="absolute bottom-1 right-1 opacity-30">
                      <Ornament className="w-4 h-4 text-jawa-gold rotate-180" />
                  </div>
                  
                  <span className="block text-3xl md:text-5xl font-cinzel text-transparent bg-clip-text bg-gradient-to-b from-[#F2E6D6] to-[#C6A87C] font-bold mb-1 drop-shadow-sm">
                    {item.value < 10 ? `0${item.value}` : item.value}
                  </span>
                  <span className="text-[10px] md:text-xs text-jawa-gold/60 uppercase tracking-[0.2em] font-cinzel">
                    {item.label}
                  </span>
                </div>
            </div>
          ))}
        </div>
      </SectionWrapper>
    </section>
  );
}
