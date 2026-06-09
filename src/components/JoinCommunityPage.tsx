import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { 
  Users, 
  ArrowUpRight, 
  MessageSquare, 
  Sparkles, 
  Shield 
} from "lucide-react";

interface JoinCommunityPageProps {
  setCurrentPage?: (page: string) => void;
}

const CAROUSEL_IMAGES = [
  "/images/join-whatsapp-community.png",
  "/images/elephant-1.png",
  "/images/tiger-2.png",
  "/images/leopard-3.png",
  "/images/black-leopard-4.png"
];

const getPosition = (index: number, currentIndex: number, length: number) => {
  const diff = (index - currentIndex + length) % length;
  if (diff === 0) return "center";
  if (diff === 1) return "right";
  if (diff === length - 1) return "left";
  if (diff === 2) return "hiddenRight";
  return "hiddenLeft";
};

export default function JoinCommunityPage({ setCurrentPage }: JoinCommunityPageProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % CAROUSEL_IMAGES.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div id="join-community-page" className="pt-28 pb-24 sm:py-32 bg-[#0D0F0E] text-[#F3F0E8] relative overflow-hidden min-h-screen font-sans">
      
      {/* Background Decorative glow spot */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] glow-spot pointer-events-none opacity-20"></div>

      <div className="w-full max-w-[1000px] mx-auto px-4 sm:px-6 relative z-10 text-center">
        
        {/* Core Header Section */}
        <div className="border-b border-white/5 pb-8 mb-12 max-w-[800px] mx-auto">
          <div className="flex items-center justify-center space-x-2 text-[#556B3A] font-mono text-xs uppercase tracking-widest mb-3">
            <Users className="w-4 h-4 text-[#556B3A]" />
            <span>EXPERT WILDERNESS CHANNELS</span>
          </div>
          
          <h1 className="font-serif font-light text-4xl sm:text-6xl uppercase tracking-wider leading-none text-[#F3F0E8]">
            The Wilderness Community
          </h1>
          <p className="font-sans text-sm text-[#B4B4AE] max-w-2xl mt-4 uppercase tracking-wide leading-relaxed mx-auto font-light">
            A secure gateway for collectors, naturalists, and photographers. Receive raw tracking briefs, custom print releases, and early priority coordinates from the field.
          </p>
        </div>

        {/* WhatsApp Premium Banner Carousel */}
        <div className="relative w-full h-[250px] sm:h-[400px] flex items-center justify-center overflow-hidden mb-12">
          {CAROUSEL_IMAGES.map((img, index) => {
            const position = getPosition(index, currentIndex, CAROUSEL_IMAGES.length);
            return (
              <motion.div
                key={index}
                className="absolute w-[75%] max-w-[600px] aspect-[16/10] sm:aspect-[16/9] rounded-3xl overflow-hidden shadow-2xl bg-black border border-white/5 origin-center"
                initial={false}
                animate={position}
                variants={{
                  center: { x: "0%", scale: 1, filter: "grayscale(0%) brightness(1)", opacity: 1, zIndex: 10 },
                  left: { x: "-55%", scale: 0.85, filter: "grayscale(100%) brightness(0.4)", opacity: 0.8, zIndex: 5 },
                  right: { x: "55%", scale: 0.85, filter: "grayscale(100%) brightness(0.4)", opacity: 0.8, zIndex: 5 },
                  hiddenLeft: { x: "-100%", scale: 0.7, filter: "grayscale(100%) brightness(0)", opacity: 0, zIndex: 0 },
                  hiddenRight: { x: "100%", scale: 0.7, filter: "grayscale(100%) brightness(0)", opacity: 0, zIndex: 0 }
                }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
              >
                <img
                  src={img}
                  alt="Wildlife Tracking Community"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                {/* Rich and elegant subtle visual overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D0F0E]/80 via-[#0D0F0E]/20 to-transparent"></div>
              </motion.div>
            );
          })}
        </div>

        {/* Centered Direct WhatsApp Community Hub */}
        <div className="space-y-8 max-w-2xl mx-auto">
          <div className="space-y-4 text-center mt-6">
            <h3 className="font-serif font-light text-2xl uppercase tracking-wider text-[#F3F0E8] flex items-center justify-center gap-2">
              <Sparkles className="w-5 h-5 text-[#556B3A]" />
              <span>The Private WhatsApp Circle</span>
            </h3>
            <p className="font-sans text-sm text-[#B4B4AE] leading-relaxed max-w-xl mx-auto font-light">
              Join our elite instant-notification loop on WhatsApp. This is a broadcast-only platform hosted by Yashas, securing zero spam. You will obtain immediate access to live sightings, real-time photographic camera setting telemetry from the field, and exclusive private booking corridors.
            </p>
          </div>

          {/* Direct Actions & Interactive Scan */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-4">
            <a
              href="https://whatsapp.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center space-x-2.5 py-4 px-8 rounded-full bg-[#556B3A] hover:bg-[#647B45] text-[#F3F0E8] font-mono text-[10px] uppercase font-bold tracking-widest transition-all shadow-lg cursor-pointer"
            >
              <span>Enter The Group</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform text-[#F3F0E8]" />
            </a>

            <div className="hidden sm:flex items-center justify-center">
              <span className="text-white/35 font-mono text-xs uppercase tracking-widest">or</span>
            </div>

            <div className="flex items-center gap-4 bg-[#141617]/80 backdrop-blur-md border border-white/5 p-2.5 pr-6 rounded-2xl justify-center">
              <div className="bg-white p-2.5 rounded-xl flex-shrink-0">
                {/* SVG Based Premium QR Code matching branding */}
                <svg width="36" height="36" viewBox="0 0 100 100" className="text-neutral-950">
                  <path d="M 5 5 H 25 V 25 H 5 Z" fill="none" stroke="currentColor" strokeWidth="4" />
                  <rect x="10" y="10" width="6" height="6" fill="currentColor" />
                  
                  <path d="M 75 5 H 95 V 25 H 75 Z" fill="none" stroke="currentColor" strokeWidth="4" />
                  <rect x="80" y="10" width="6" height="6" fill="currentColor" />
                  
                  <path d="M 5 75 H 25 V 95 H 5 Z" fill="none" stroke="currentColor" strokeWidth="4" />
                  <rect x="10" y="80" width="6" height="6" fill="currentColor" />
                  
                  <rect x="75" y="75" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" />
                  <rect x="82" y="82" width="6" height="6" fill="currentColor" />
                  
                  <path d="
                    M 35 15 h 5 v 5 h -5 z M 45 5 h 5 v 5 h -5 z M 55 12 h 8 v 4 h -8 z
                    M 40 25 h 10 v 5 h -10 z M 65 30 h 5 v 5 h -5 z M 30 45 h 15 v 5 h -15 z
                    M 5 35 h 8 v 5 h -8 z M 15 45 h 5 v 10 h -5 z M 55 50 h 12 v 5 h -12 z
                    M 80 40 h 10 v 5 h -10 z M 85 55 h 8 v 5 h -8 z M 35 60 h 6 v 6 h -6 z
                    M 55 25 h 5 v 15 h -5 z M 25 35 h 10 v 5 h -10 z M 40 55 h 8 v 4 h -8 z
                  " fill="currentColor" />
                  <rect x="42" y="42" width="16" height="16" rx="3" fill="#556B3A" />
                  <path d="M 47 48 L 50 51 L 53 48 M 50 51 L 50 56" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round" />
                </svg>
              </div>
              <div className="flex flex-col text-left">
                <span className="text-[10px] font-bold text-[#F3F0E8] uppercase tracking-wider leading-tight">Scan QR Code</span>
                <span className="text-[9px] text-[#B4B4AE]/50 uppercase tracking-widest font-mono">Join WhatsApp</span>
              </div>
            </div>
          </div>



        </div>

      </div>
    </div>
  );
}
