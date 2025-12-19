"use client";
import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Hero from "@/components/sections/Hero";
import Couple from "@/components/sections/Couple";
import Event from "@/components/sections/Event";
import Footer from "@/components/layout/Footer";
import FloatingControls from "@/components/layout/FloatingControls";
import Cover from "@/components/sections/Cover";
import Particles from "@/components/ui/Particles";
import Countdown from "@/components/sections/Countdown";
import Gallery from "@/components/sections/Gallery";
import RSVP from "@/components/sections/RSVP";
import Gift from "@/components/sections/Gift";
import LoveStory from "@/components/sections/LoveStory";
import Wishes from "@/components/sections/Wishes";
import LiveStream from "@/components/sections/LiveStream";
import BottomNav from "@/components/layout/BottomNav";
import DigitalTicket from "@/components/sections/DigitalTicket";
import ClickEffect from "@/components/ui/ClickEffect";
import Preloader from "@/components/layout/Preloader";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";

function HomeContent() {
  const [loading, setLoading] = useState(true);
  const [isOpened, setIsOpened] = useState(false);
  const [playMusic, setPlayMusic] = useState(false);
  const searchParams = useSearchParams();
  const guestName = searchParams.get("to") || searchParams.get("u");
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    if (loading) {
      document.body.style.overflow = "hidden";
    } else if (isOpened) {
      document.body.style.overflow = "auto";
      setPlayMusic(true);
    } else {
      document.body.style.overflow = "hidden";
    }
  }, [isOpened, loading]);

  return (
    <main className="min-h-screen font-sans relative">
      <div className="texture-overlay"></div>
      
      {/* Preloader - High Z-Index to cover everything initially */}
      <Preloader onComplete={() => setLoading(false)} />

      {/* Main Content & Cover - Rendered immediately so they are ready behind preloader */}
      <>
        {/* Scroll Progress Bar */}
        {isOpened && (
            <motion.div
            className="fixed top-0 left-0 right-0 h-1 bg-jawa-gold origin-left z-50"
            style={{ scaleX }}
            />
        )}
        
        {/* Background Particles (Only visible when opened) */}
        {isOpened && <Particles />}
        {isOpened && <ClickEffect />}

        {/* Cover - Fixed Position, Z-Index 40 */}
        <Cover onOpen={() => setIsOpened(true)} guestName={guestName} />

        {/* Main Content - Z-Index 10 */}
        {/* We keep the content mounted but hidden/transparent if not opened to ensure smoothness? 
            Or just rely on AnimatePresence if we want it to fade in. 
            To see it THROUGH the doors, it must be rendered when isOpened becomes true. 
            We will adjust Cover to trigger isOpened earlier.
        */}
        <AnimatePresence>
            {isOpened && (
                <motion.div 
                    initial={{ opacity: 0 }} 
                    animate={{ opacity: 1 }} 
                    transition={{ duration: 1.5, ease: "easeOut" }} // Slower fade in for smoothness
                    className="relative z-10"
                >
                    <div id="hero"><Hero /></div>
                    <Countdown />
                    <div id="couple"><Couple /></div>
                    <LoveStory />
                    <div id="event"><Event /></div>
                    <LiveStream />
                    <div id="gallery"><Gallery /></div>
                    <Wishes />
                    <div id="rsvp"><RSVP /></div>
                    <div id="ticket"><DigitalTicket guestName={guestName || "Tamu Undangan"} /></div>
                    <div id="gift"><Gift /></div>
                    <Footer />
                    <FloatingControls autoPlay={playMusic} />
                    <BottomNav />
                </motion.div>
            )}
        </AnimatePresence>
      </>
    </main>
  );
}

export default function Home() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-jawa-brown flex items-center justify-center text-jawa-gold">Loading...</div>}>
      <HomeContent />
    </Suspense>
  );
}
