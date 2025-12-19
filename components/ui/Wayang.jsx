export default function Wayang({ className = "w-64 h-64", src = "/wayang-01.svg", alt = "Wayang" }) {
  return (
    <div 
      className={`${className} relative inline-block`}
      role="img" 
      aria-label={alt}
      style={{
        maskImage: `url(${src})`,
        maskSize: 'contain',
        maskRepeat: 'no-repeat',
        maskPosition: 'center',
        WebkitMaskImage: `url(${src})`,
        WebkitMaskSize: 'contain',
        WebkitMaskRepeat: 'no-repeat',
        WebkitMaskPosition: 'center',
        backgroundColor: 'currentColor'
      }}
    />
  );
}