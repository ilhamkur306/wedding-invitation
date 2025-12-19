export default function SectionDivider({ position = "bottom", color = "#FDF8F0" }) {
  const isTop = position === "top";
  return (
    <div className={`absolute left-0 w-full overflow-hidden leading-none z-20 ${isTop ? "top-0 rotate-180" : "bottom-0"}`}>
      <svg
        className="relative block w-full h-[50px] md:h-[100px]"
        data-name="Layer 1"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
      >
        {/* Mega Mendung / Cloud Style Curve */}
        <path
          d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z"
          fill={color}
          opacity="0.3"
        ></path>
        <path
          d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.12c31-10.37,61.55-26.24,94.37-29.51,133.42-13.31,254.34,81.1,385.73,86.63,60.52,2.54,121.2-12.72,176.4-44.59C922.38,76.53,972.15,53.25,1023,55.57c39.63,1.81,77.72,13.25,116,29.41,20.8,8.77,41.44,19.74,61,33.08V0Z"
          fill={color}
          opacity="0.5"
        ></path>
        <path
          d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z"
          fill={color}
        ></path>
      </svg>
    </div>
  );
}
