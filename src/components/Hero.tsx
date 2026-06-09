import { useRef } from "react";
import { motion } from "motion/react";
import { ArrowDown } from "lucide-react";

interface HeroProps {
  setCurrentPage?: (page: string) => void;
}

export default function Hero({ setCurrentPage }: HeroProps) {
  const containerRef = useRef(null);

  return (
    <section 
      id="main-content" 
      ref={containerRef}
      className="relative min-h-screen flex flex-col justify-center bg-[#0D0F0E] overflow-hidden"
    >
      {/* Background Image Layer */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/images/hero-tiger.png" 
          alt="Majestic Royal Bengal Tiger in Nagarhole" 
          className="absolute inset-0 w-full h-full object-cover"
          loading="eager"
          style={{ objectPosition: "center right" }}
          referrerPolicy="no-referrer"
        />
        {/* Subtle cinematic gradient overlay to ground the text and soften transition to tiger */}
        <div 
          className="absolute inset-y-0 left-0 w-full md:w-[85%] lg:w-[65%] pointer-events-none"
          style={{
            background: "linear-gradient(90deg, rgba(13,15,14,0.95) 0%, rgba(13,15,14,0.7) 35%, rgba(13,15,14,0.3) 65%, transparent 100%)"
          }}
        ></div>
        {/* Edge blend into next section */}
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#0D0F0E] to-transparent pointer-events-none"></div>
      </div>

      {/* Content Layer */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 sm:px-12 lg:px-20 pt-[180px] pb-[120px]">
        
        <div className="flex flex-col items-start gap-12 lg:gap-20">
          
          <div className="max-w-[500px] space-y-6">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif font-light text-[#F3F0E8] leading-[1] tracking-tight"
              style={{ fontSize: "clamp(40px, 8vw, 72px)" }}
            >
              Documenting<br/>
              <span>India's Wild Legacy</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-sans text-sm sm:text-base text-[#B4B4AE] leading-relaxed font-light tracking-wide max-w-[450px]"
            >
              Through photography, conservation, and private wilderness expeditions across India's most iconic landscapes.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col sm:flex-row items-center gap-4 pt-4"
            >
              <button 
                onClick={() => {
                  const el = document.getElementById("expeditions");
                  el?.scrollIntoView({ behavior: "smooth" });
                }}
                className="w-full sm:w-auto py-3.5 px-10 rounded-full bg-[#556B3A] hover:bg-[#647B45] text-[#F3F0E8] font-sans font-bold text-[10px] tracking-[0.2em] uppercase transition-all duration-300 cursor-pointer shadow-xl shadow-[#556B3A]/10"
              >
                Book a Private Expedition
              </button>
              <button 
                onClick={() => {
                  if (setCurrentPage) {
                    setCurrentPage("portfolio");
                  }
                }}
                className="w-full sm:w-auto py-3.5 px-10 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm text-[#F3F0E8] font-sans font-bold text-[10px] tracking-[0.2em] uppercase hover:bg-white/10 transition-all duration-300 cursor-pointer"
              >
                View Portfolio
              </button>
            </motion.div>
          </div>

          {/* Cinematic Stat Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="w-full flex flex-wrap gap-x-12 gap-y-8"
          >
            <div className="space-y-1.5 group">
              <span className="block font-serif text-3xl text-[#F3F0E8] group-hover:text-[#556B3A] transition-colors leading-none">14+ Years</span>
              <span className="block font-mono text-[8px] uppercase tracking-[0.3em] text-[#B4B4AE]/50">In the wild</span>
            </div>
            <div className="space-y-1.5 group">
              <span className="block font-serif text-3xl text-[#F3F0E8] group-hover:text-[#556B3A] transition-colors leading-none">Wildlife</span>
              <span className="block font-mono text-[8px] uppercase tracking-[0.3em] text-[#B4B4AE]/50">Photographer</span>
            </div>
            <div className="space-y-1.5 group">
              <span className="block font-serif text-3xl text-[#F3F0E8] group-hover:text-[#556B3A] transition-colors leading-none">Black Panther</span>
              <span className="block font-mono text-[8px] uppercase tracking-[0.3em] text-[#B4B4AE]/50">Field Specialist</span>
            </div>
            <div className="space-y-1.5 group">
              <span className="block font-serif text-3xl text-[#F3F0E8] group-hover:text-[#556B3A] transition-colors leading-none">Private</span>
              <span className="block font-mono text-[8px] uppercase tracking-[0.3em] text-[#B4B4AE]/50">Expeditions</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}