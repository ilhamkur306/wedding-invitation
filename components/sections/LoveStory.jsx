"use client";
import SectionDivider from "@/components/ui/SectionDivider";
import SectionWrapper from "@/components/ui/SectionWrapper";
import { Heart, Coffee, Star, MapPin } from "lucide-react";

const stories = [
  {
    year: "2018",
    title: "Pertemuan Pertama",
    desc: "Kami bertemu pertama kali di sebuah kedai kopi di Yogyakarta. Tidak ada yang spesial saat itu, hanya perkenalan singkat yang diperantarai oleh teman kami.",
    icon: <Coffee className="w-5 h-5 text-white" />,
    image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=400&auto=format&fit=crop"
  },
  {
    year: "2020",
    title: "Menjalin Kasih",
    desc: "Setelah dua tahun berteman, kami menyadari ada kecocokan yang mendalam. Kami memutuskan untuk memulai hubungan yang lebih serius.",
    icon: <Heart className="w-5 h-5 text-white" />,
    image: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?q=80&w=400&auto=format&fit=crop"
  },
  {
    year: "2023",
    title: "Lamaran",
    desc: "Di bawah langit sore Pantai Parangtritis, Rama memberanikan diri untuk meminta restu kepada orang tua Shinta untuk melangkah ke jenjang pernikahan.",
    icon: <Star className="w-5 h-5 text-white" />,
    image: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=400&auto=format&fit=crop"
  },
  {
    year: "2025",
    title: "The Big Day",
    desc: "Insya Allah, kami akan mengikat janji suci sehidup semati, menyempurnakan separuh agama kami.",
    icon: <MapPin className="w-5 h-5 text-white" />,
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=400&auto=format&fit=crop"
  },
];

export default function LoveStory() {
  return (
    <section className="py-20 md:py-32 px-4 md:px-6 bg-[#FDF8F0] relative overflow-hidden">
      {/* Top Divider (Dark Brown from previous section) */}
      <SectionDivider position="top" color="#2D1E15" />

      {/* Frame Border */}
      <div className="absolute inset-4 md:inset-8 border-frame z-0"></div>

      {/* Background Pattern */}
      <div className="absolute inset-0 bg-batik-subtle opacity-30"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <SectionWrapper className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-cinzel text-jawa-brown mb-6 relative inline-block">
            Kisah Cinta Kami
            <div className="absolute -bottom-2 left-0 w-full h-1 bg-jawa-gold/30 rounded-full"></div>
          </h2>
          <p className="text-jawa-light-brown italic text-lg font-serif">
            Setiap cerita cinta itu indah, tapi cerita kami adalah favorit kami.
          </p>
        </SectionWrapper>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-jawa-gold to-transparent -translate-x-1/2 shadow-[0_0_10px_rgba(198,168,124,0.3)]"></div>

          <div className="space-y-12 md:space-y-20">
            {stories.map((item, idx) => (
              <SectionWrapper key={idx} delay={idx * 0.2} className={`relative flex flex-col md:flex-row items-center ${idx % 2 === 0 ? "" : "md:flex-row-reverse"}`}>
                
                {/* Content Side */}
                <div className={`ml-16 md:ml-0 w-auto md:w-5/12 ${idx % 2 === 0 ? "md:text-right md:pr-16" : "md:text-left md:pl-16"} relative z-10`}>
                  <div className="bg-white p-8 rounded-[2rem] shadow-xl border border-jawa-gold/20 hover:border-jawa-gold transition-all duration-300 group hover:-translate-y-2 relative overflow-hidden">
                    {/* Decorative Corner */}
                    <div className={`absolute top-0 w-16 h-16 border-t-4 border-jawa-gold/30 transition-all duration-500 group-hover:w-full group-hover:h-full group-hover:border-jawa-gold/10 ${idx % 2 === 0 ? "right-0 border-r-4 rounded-tr-[1.5rem]" : "left-0 border-l-4 rounded-tl-[1.5rem]"}`}></div>
                    
                    <span className="inline-block px-4 py-1.5 bg-[#2D1E15] text-jawa-gold text-xs font-bold font-cinzel rounded-full mb-4 shadow-md">
                        {item.year}
                    </span>
                    <h3 className="text-2xl font-cinzel text-jawa-brown font-bold mb-3 group-hover:text-jawa-gold transition-colors">
                        {item.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed font-sans">
                        {item.desc}
                    </p>
                  </div>
                </div>

                {/* Center Marker */}
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-gradient-to-br from-jawa-gold to-[#8B5E3C] border-4 border-[#FDF8F0] flex items-center justify-center z-20 shadow-[0_0_20px_rgba(198,168,124,0.5)]">
                  {item.icon}
                </div>

                {/* Image Side */}
                <div className={`hidden md:block w-5/12 ${idx % 2 === 0 ? "pl-16" : "pr-16"}`}>
                    <div className="relative group/img cursor-pointer">
                        <div className="absolute inset-0 bg-jawa-gold/20 rounded-[2rem] rotate-6 group-hover/img:rotate-12 transition-transform duration-500"></div>
                        <div className="overflow-hidden rounded-[2rem] shadow-2xl border-4 border-white relative z-10 rotate-3 group-hover/img:rotate-0 transition-transform duration-500">
                             <img src={item.image} alt={item.title} className="w-full h-56 object-cover hover:scale-110 transition-transform duration-700 filter sepia-[0.3] hover:sepia-0" />
                             {/* Overlay */}
                             <div className="absolute inset-0 bg-black/20 group-hover/img:bg-transparent transition-colors duration-500"></div>
                        </div>
                    </div>
                </div>
                
              </SectionWrapper>
            ))}
          </div>
        </div>
      </div>
      
      {/* Bottom Divider */}
      <SectionDivider position="bottom" color="#FDF8F0" />
    </section>
  );
}
