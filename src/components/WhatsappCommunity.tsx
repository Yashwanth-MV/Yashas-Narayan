import { motion } from "motion/react";
import { ArrowRight, QrCode } from "lucide-react";

export default function WhatsappCommunity() {
  return (
    <section className="relative py-24 sm:py-32 overflow-hidden bg-[#0D0F0E]">

      <div className="w-full max-w-[1200px] mx-auto px-4 sm:px-6 md:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl overflow-hidden shadow-2xl flex flex-col min-h-[400px] md:min-h-[500px]"
        >
          {/* Image Full Background Layer */}
          <div className="absolute inset-0 z-0">
            <img 
              src="/images/join-whatsapp-community.png" 
              alt="Wilderness Community Background" 
              className="absolute inset-0 w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            {/* Soft, rich gradient overlay to allow the image details to shine through with absolute clarity while securing text legibility */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/50 to-black/25 pointer-events-none"></div>
          </div>

          {/* Content */}
          <div className="relative z-10 flex-1 w-full p-8 sm:p-12 lg:p-16 flex flex-col items-start text-left justify-center">
            <div className="mb-4">
              <span className="font-mono text-[10px] text-white uppercase tracking-[0.3em] font-bold bg-white/10 px-3 py-1 rounded-full backdrop-blur-sm">
                Priority access to future expeditions
              </span>
            </div>
            <h2 className="font-serif font-light text-2xl sm:text-3xl md:text-4xl lg:text-5xl uppercase tracking-wider text-[#F3F0E8] mb-5 w-full whitespace-normal lg:whitespace-nowrap drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">
              RESERVE YOUR SPACE
            </h2>
            
            <p className="font-sans text-sm sm:text-base text-white/90 leading-relaxed mb-8 max-w-xl font-medium drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
              Receive expedition updates, unpublished wildlife encounters, tracking notes from the field, and first access to limited-seat safaris and collector print releases.
            </p>

            <div className="flex flex-col sm:flex-row items-center sm:items-stretch gap-6 sm:gap-4">
              <a
                href="https://whatsapp.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center space-x-2 py-3.5 px-8 rounded-full bg-[#556B3A] hover:bg-[#647B45] text-[#F3F0E8] font-sans font-semibold text-xs tracking-wider uppercase transition-colors shadow-sm"
              >
                <span>GET EARLY ACCESS</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <div className="hidden sm:flex items-center justify-center px-2">
                <span className="text-white/50 text-xs font-medium uppercase">or</span>
              </div>

              <div className="flex items-center gap-4 bg-black/40 backdrop-blur-md border border-white/10 p-2.5 pr-6 rounded-2xl">
                <div className="bg-white p-2.5 rounded-xl">
                  <QrCode className="w-8 h-8 sm:w-9 sm:h-9 text-neutral-950" />
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-sm font-bold text-white uppercase tracking-wider leading-tight">Scan to Join</span>
                  <span className="text-xs text-white/70">Private WhatsApp Circle</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
