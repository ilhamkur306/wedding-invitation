"use client";
import { useState, useRef, useEffect } from "react";
import { Play, Pause, Volume2, VolumeX } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function FloatingControls({ autoPlay = false }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isAutoScroll, setIsAutoScroll] = useState(true);
  const [canScroll, setCanScroll] = useState(false); // New state for initial delay
  const audioRef = useRef(null);
  const scrollRef = useRef(null);
  const isUserScrolling = useRef(false);
  const userScrollTimeout = useRef(null);

  useEffect(() => {
    if (autoPlay && audioRef.current) {
      audioRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch((err) => {
        console.log("Autoplay blocked:", err);
      });

      // Start initial delay for auto scroll
      const timer = setTimeout(() => {
        setCanScroll(true);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [autoPlay]);

  // Detect User Interaction to Pause Auto Scroll
  useEffect(() => {
    const handleUserInteraction = () => {
      if (isAutoScroll && canScroll) {
        isUserScrolling.current = true;
        
        // Clear existing timeout
        if (userScrollTimeout.current) {
          clearTimeout(userScrollTimeout.current);
        }

        // Resume auto scroll after 3 seconds of inactivity
        userScrollTimeout.current = setTimeout(() => {
          isUserScrolling.current = false;
        }, 3000);
      }
    };

    window.addEventListener('wheel', handleUserInteraction);
    window.addEventListener('touchmove', handleUserInteraction);
    window.addEventListener('keydown', handleUserInteraction);
    window.addEventListener('mousedown', handleUserInteraction);

    return () => {
      window.removeEventListener('wheel', handleUserInteraction);
      window.removeEventListener('touchmove', handleUserInteraction);
      window.removeEventListener('keydown', handleUserInteraction);
      window.removeEventListener('mousedown', handleUserInteraction);
      if (userScrollTimeout.current) clearTimeout(userScrollTimeout.current);
    };
  }, [isAutoScroll, canScroll]);

  // Smoother Auto Scroll Logic using requestAnimationFrame
  useEffect(() => {
    let animationFrameId;
    
    const scrollStep = () => {
      if (isAutoScroll && canScroll) {
        // Stop if reached bottom
        if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 5) {
          setIsAutoScroll(false);
        } else {
          // Only scroll if user is NOT interacting
          if (!isUserScrolling.current) {
             window.scrollBy(0, 0.8); // Speed: ~0.8px per frame
          }
          animationFrameId = requestAnimationFrame(scrollStep);
        }
      }
    };

    if (isAutoScroll && canScroll) {
      animationFrameId = requestAnimationFrame(scrollStep);
    }

    return () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [isAutoScroll, canScroll]);

  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current?.pause();
    } else {
      audioRef.current?.play();
    }
    setIsPlaying(!isPlaying);
  };

  const toggleAutoScroll = () => {
    setIsAutoScroll(!isAutoScroll);
  };

  return (
    <div className="fixed bottom-28 right-4 z-50 flex flex-col items-end gap-3">
      <audio ref={audioRef} loop preload="auto">
        <source src="/snowfall-øneheartxreidenshi.mp3?v=1" type="audio/mp3" />
      </audio>

      {/* Integrated Control Panel */}
      <div className="bg-[#2D1E15]/90 backdrop-blur-md p-3 rounded-2xl border border-jawa-gold/30 shadow-[0_0_20px_rgba(198,168,124,0.3)] flex flex-col items-center gap-4 w-14 transition-all duration-300 overflow-hidden relative">
        {/* Texture Overlay */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/wood-pattern.png')] opacity-20 mix-blend-overlay pointer-events-none"></div>

        {/* Audio Visualizer (Integrated) */}
        <div className="h-8 flex items-end justify-center gap-[3px] w-full relative z-10">
            {isPlaying ? (
                 [...Array(4)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="w-1.5 bg-gradient-to-t from-jawa-gold to-[#E5D5B7] rounded-t-full shadow-[0_0_10px_rgba(198,168,124,0.5)]"
                        animate={{
                            height: ["20%", "90%", "30%"],
                        }}
                        transition={{
                            duration: 0.6,
                            repeat: Infinity,
                            repeatType: "reverse",
                            delay: i * 0.15,
                            ease: "easeInOut"
                        }}
                    />
                ))
            ) : (
                <div className="w-full h-[2px] bg-jawa-gold/30 rounded-full my-auto"></div>
            )}
        </div>

        {/* Divider */}
        <div className="w-8 h-[1px] bg-gradient-to-r from-transparent via-jawa-gold/30 to-transparent relative z-10"></div>

        {/* Music Toggle */}
        <button
            onClick={togglePlay}
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 relative group z-10 ${isPlaying ? 'text-[#2D1E15] bg-jawa-gold shadow-[0_0_15px_rgba(198,168,124,0.6)]' : 'text-jawa-gold/60 hover:text-jawa-gold hover:bg-white/5'}`}
            aria-label={isPlaying ? "Pause Music" : "Play Music"}
        >
            <div className={`absolute inset-0 rounded-full border border-jawa-gold opacity-30 ${isPlaying ? 'animate-ping-slow' : 'hidden'}`}></div>
            {isPlaying ? <Volume2 size={20} /> : <VolumeX size={20} />}
            
             {/* Tooltip Left */}
             <span className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-[#2D1E15] border border-jawa-gold/30 text-jawa-gold text-[10px] font-bold font-cinzel px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-xl pointer-events-none">
                {isPlaying ? "Matikan Musik" : "Hidupkan Musik"}
            </span>
        </button>

        {/* Scroll Toggle */}
        <button
            onClick={toggleAutoScroll}
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 relative group z-10 ${isAutoScroll ? 'text-[#2D1E15] bg-jawa-gold shadow-[0_0_15px_rgba(198,168,124,0.6)]' : 'text-jawa-gold/60 hover:text-jawa-gold hover:bg-white/5'}`}
            aria-label={isAutoScroll ? "Stop Auto Scroll" : "Start Auto Scroll"}
        >
            <div className={`absolute inset-0 rounded-full border border-jawa-gold opacity-30 ${isAutoScroll ? 'animate-ping-slow' : 'hidden'}`}></div>
             {isAutoScroll ? (
                <Pause size={20} fill="currentColor" />
             ) : (
                <Play size={20} fill="currentColor" className="ml-1" />
             )}
            
            {/* Tooltip Left */}
            <span className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-[#2D1E15] border border-jawa-gold/30 text-jawa-gold text-[10px] font-bold font-cinzel px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-xl pointer-events-none">
                {isAutoScroll ? "Stop Scroll" : "Auto Scroll"}
            </span>
        </button>
      </div>
    </div>
  );
}
