"use client";
import { useState, useEffect } from "react";
import { Home, Heart, Calendar, Image, MessageSquare, QrCode, Gift } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function BottomNav() {
  const [activeSection, setActiveSection] = useState("hero");
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show nav only after scrolling past cover
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }

      // Detect active section
      const sections = ["hero", "couple", "event", "gallery", "rsvp", "ticket", "gift"];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 300 && rect.bottom >= 300) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const navItems = [
    { id: "hero", icon: <Home size={20} />, label: "Home" },
    { id: "couple", icon: <Heart size={20} />, label: "Couple" },
    { id: "event", icon: <Calendar size={20} />, label: "Event" },
    { id: "gallery", icon: <Image size={20} />, label: "Gallery" },
    { id: "rsvp", icon: <MessageSquare size={20} />, label: "RSVP" },
    { id: "ticket", icon: <QrCode size={20} />, label: "Ticket" },
    { id: "gift", icon: <Gift size={20} />, label: "Gift" },
  ];

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40"
        >
          <div className="bg-[#1A1512]/80 backdrop-blur-xl border border-jawa-gold/30 rounded-full shadow-[0_8px_32px_rgba(44,36,27,0.5)] px-2 py-2 flex gap-1 md:gap-2 overflow-x-auto max-w-[90vw] no-scrollbar">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`relative flex items-center justify-center transition-all duration-300 rounded-full px-4 py-3 min-w-[60px] md:min-w-[80px] ${
                  activeSection === item.id 
                    ? "bg-gradient-to-r from-jawa-gold to-[#D4AF37] text-[#2D1E15] shadow-[0_0_15px_rgba(198,168,124,0.4)]" 
                    : "text-jawa-gold/60 hover:text-jawa-gold hover:bg-white/5"
                }`}
              >
                <div className="flex flex-col items-center gap-1">
                    {item.icon}
                    {activeSection === item.id && (
                        <motion.span 
                            layoutId="navText"
                            className="text-[10px] font-bold leading-none uppercase tracking-wider font-cinzel"
                        >
                            {item.label}
                        </motion.span>
                    )}
                </div>
              </button>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
