import { motion } from "motion/react";

const BrandLogos = [
  // National Geographic
  () => (
    <div className="flex items-center space-x-2.5 opacity-60 hover:opacity-100 transition-opacity duration-300 shrink-0">
      <div className="w-3.5 h-[22px] border-[2.5px] border-[#FFCC00] bg-transparent shrink-0" />
      <span className="font-sans font-extrabold tracking-[0.14em] text-[12px] text-[#F3F0E8] uppercase whitespace-nowrap">
        National Geographic
      </span>
    </div>
  ),
  // BBC Wildlife
  () => (
    <div className="flex items-center space-x-1 p-1 opacity-60 hover:opacity-100 transition-opacity duration-300 shrink-0">
      <div className="flex space-x-[2px] shrink-0">
        {["B", "B", "C"].map((char, index) => (
          <div key={`${char}-${index}`} className="w-4 h-4 bg-[#F3F0E8] text-black flex items-center justify-center font-sans font-black text-[9px]">
            {char}
          </div>
        ))}
      </div>
      <span className="font-serif font-black tracking-wide text-[13px] text-[#F3F0E8] uppercase pl-1 whitespace-nowrap">
        Wildlife
      </span>
    </div>
  ),
  // Outlook
  () => (
    <div className="flex items-center opacity-60 hover:opacity-100 transition-opacity duration-300 shrink-0">
      <span className="font-serif font-black italic tracking-tight text-[19px] text-[#E53E3E] whitespace-nowrap">
        Outlook
      </span>
    </div>
  ),
  // The Weather Channel
  () => (
    <div className="flex items-center space-x-2 opacity-60 hover:opacity-100 transition-opacity duration-300 shrink-0">
      <div className="bg-[#00519E] px-1.5 py-0.5 rounded-sm flex flex-col items-start leading-[0.85] shrink-0 border border-white/5">
        <span className="font-sans font-black text-[#F3F0E8] text-[7px] uppercase leading-none">The</span>
        <span className="font-sans font-black text-[#F3F0E8] text-[8px] uppercase leading-none">Weather</span>
        <span className="font-sans font-black text-[#F3F0E8] text-[8px] uppercase leading-none">Channel</span>
      </div>
    </div>
  ),
  // ED Times
  () => (
    <div className="flex flex-col items-center leading-none opacity-60 hover:opacity-100 transition-opacity duration-300 shrink-0">
      <span className="font-sans font-black tracking-tighter text-[16px] text-[#004BFE] whitespace-nowrap leading-none">
        ED TIMES
      </span>
      <span className="font-mono text-[6px] text-[#F3F0E8]/40 tracking-widest uppercase mt-0.5">YOUTH BLOG</span>
    </div>
  ),
  // Samsung
  () => (
    <div className="flex items-center opacity-60 hover:opacity-100 transition-opacity duration-300 shrink-0">
      <span className="font-sans font-black tracking-tighter text-[16px] text-[#0A2540] italic bg-white px-2.5 py-0.5 rounded-sm whitespace-nowrap">
        SAMSUNG
      </span>
    </div>
  ),
  // Xiaomi
  () => (
    <div className="flex items-center space-x-1.5 opacity-60 hover:opacity-100 transition-opacity duration-300 shrink-0">
      <div className="w-5 h-5 bg-[#FF6700] rounded-md flex items-center justify-center text-white font-sans font-extrabold text-[10px] shrink-0">
        mi
      </div>
      <span className="font-sans font-bold tracking-tight text-[13px] text-[#F3F0E8] uppercase whitespace-nowrap">
        Xiaomi
      </span>
    </div>
  ),
  // SanDisk
  () => (
    <div className="flex items-center opacity-60 hover:opacity-100 transition-opacity duration-300 shrink-0">
      <span className="font-sans font-extrabold italic tracking-tight text-[16px] text-[#E51937] whitespace-nowrap">
        SanDisk
      </span>
    </div>
  ),
  // Prime Video
  () => (
    <div className="flex flex-col items-center opacity-60 hover:opacity-100 transition-opacity duration-300 shrink-0 leading-none">
      <div className="bg-[#1A2432] border border-[#00A8E1]/30 px-2.5 py-1 rounded-md shrink-0">
        <span className="font-sans font-black text-[11px] text-[#F3F0E8] leading-none">prime</span>
        <span className="font-sans font-medium text-[11px] text-[#F3F0E8] pl-0.5 leading-none">video</span>
      </div>
    </div>
  ),
  // KIA
  () => (
    <div className="flex items-center opacity-60 hover:opacity-100 transition-opacity duration-300 shrink-0">
      <div className="border border-[#F3F0E8]/30 rounded-full px-3 py-0.5 shrink-0">
        <span className="font-sans font-black text-[12px] text-[#F3F0E8] tracking-widest leading-none">
          KIA
        </span>
      </div>
    </div>
  ),
];

export default function FeaturedIn() {
  return (
    <section className="relative py-14">
      <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8">
        
        <div className="text-center mb-6">
          <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-white font-semibold block">
            TRUSTED BY THE WORLD'S LEADING PUBLISHERS & BRANDS
          </span>
        </div>

        {/* Loop horizontal marquee container */}
        <div className="relative w-full overflow-hidden py-4 select-none">
          {/* Soft gradient fades on edges */}
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#0D0F0E] to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#0D0F0E] to-transparent z-10 pointer-events-none" />

          {/* Marquee track */}
          <div className="flex gap-16 items-center w-max animate-marquee">
            {/* First block of logos */}
            {BrandLogos.map((LogoComp, i) => (
              <div key={`logo-1-${i}`} className="flex items-center justify-center shrink-0">
                <LogoComp />
              </div>
            ))}
            {/* Duplicate block of logos to achieve perfect seamless loop */}
            {BrandLogos.map((LogoComp, i) => (
              <div key={`logo-2-${i}`} className="flex items-center justify-center shrink-0">
                <LogoComp />
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
