"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function ClickEffect() {
  const [clicks, setClicks] = useState([]);

  useEffect(() => {
    const handleClick = (e) => {
      const id = Date.now();
      setClicks((prev) => [...prev, { x: e.clientX, y: e.clientY, id }]);
      
      // Remove the click effect after animation
      setTimeout(() => {
        setClicks((prev) => prev.filter((click) => click.id !== id));
      }, 1000);
    };

    window.addEventListener("click", handleClick);
    return () => window.removeEventListener("click", handleClick);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden">
      <AnimatePresence>
        {clicks.map((click) => (
          <motion.div
            key={click.id}
            initial={{ opacity: 1, scale: 0, x: click.x, y: click.y }}
            animate={{ 
                opacity: 0, 
                scale: 1.5, 
                y: click.y - 100 // Move up
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="absolute"
          >
            {/* You can change this to a heart, flower, or batik pattern */}
            <span className="text-2xl drop-shadow-md">🌸</span> 
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
