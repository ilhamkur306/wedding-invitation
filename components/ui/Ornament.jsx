export default function Ornament({ className = "w-24 h-24", rotate = 0 }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      style={{ transform: `rotate(${rotate}deg)` }}
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Classic Floral Corner */}
      <path
        d="M10,10 Q40,10 60,30 Q80,50 80,80"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M10,20 Q35,20 50,35 Q65,50 65,80"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.8"
      />
      
      {/* Leaf 1 */}
      <path d="M20,10 Q30,0 40,10 Q30,20 20,10" fill="currentColor" opacity="0.8"/>
      
      {/* Leaf 2 */}
      <path d="M10,20 Q0,30 10,40 Q20,30 10,20" fill="currentColor" opacity="0.8"/>

      {/* Flower Bud */}
      <circle cx="60" cy="30" r="3" fill="currentColor" />
      <circle cx="30" cy="60" r="3" fill="currentColor" />
      <circle cx="80" cy="80" r="4" fill="currentColor" />

      {/* Swirls */}
      <path d="M60,30 Q70,20 80,30 Q70,40 60,30" fill="none" stroke="currentColor" strokeWidth="0.5" />
      <path d="M30,60 Q20,70 30,80 Q40,70 30,60" fill="none" stroke="currentColor" strokeWidth="0.5" />

      {/* Dots for elegance */}
      <circle cx="15" cy="15" r="1.5" fill="currentColor" />
      <circle cx="25" cy="25" r="1.5" fill="currentColor" />
      <circle cx="35" cy="35" r="1.5" fill="currentColor" />
    </svg>
  );
}
