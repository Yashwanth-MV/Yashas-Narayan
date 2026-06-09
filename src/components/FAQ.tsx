import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus, Minus, HelpCircle, HeartHandshake } from "lucide-react";
import { FAQ as FAQType } from "../types";

const FAQ_DATA: FAQType[] = [
  {
    id: "faq-1",
    question: "What equipment do you use for remote forest expeditions?",
    answer: "I utilize flagship high-ISO full frame bodies paired with ultra-fast telephotos—typically a 400mm f/2.8 and 600mm f/4 lens. For extremely sensitive settings like under the wet canopy of Kabini, I utilize customized camera gimbals and silent electronic shutters to avoid emitting any acoustic spikes that could alert or disturb wildlife.",
  },
  {
    id: "faq-2",
    question: "Are your photography expeditions suitable for beginners?",
    answer: "Absolutely. Our masterclasses are designed with a highly personal coach-to-student ratio of 1:4. We actively support all skill tiers—helping beginners understand low-light panning and manual exposure, while guiding seasoned photographers to calibrate highlight roll-offs for big mammals.",
  },
  {
    id: "faq-3",
    question: "How does the Fine Art print inquiry and selection process work?",
    answer: "Each fine art print is extremely limited and numbered (either 1 of 8, 12, or 15). Once you submit an inquiry, we check the global registry for the next available edition number. Upon purchase, the artwork is individually hand-signed, and shipped inside customized plywood crates with full fine art transport insurance.",
  },
  {
    id: "faq-4",
    question: "How are your conservation donations verified and distributed?",
    answer: "We represent a strict 'Pledge for the Wild'. An audited 15% of all gross collections from licensing and print commissions is transferred directly to South Indian anti-poaching forest ranger foundations. This capital is utilized for ranger field kits, anti-snare night vision monitors, and local tracking initiatives.",
  },
  {
    id: "faq-5",
    question: "What is your stance on tracking ethics and animal safety?",
    answer: "We abide by the strict 'Forest First' framework. We never use calls or playbacks to bait birds, nor do we approach predator animals closer than official wildlife conservation thresholds. If any subject shows signs of sensory hyper-awareness, we cut the safari vehicle engine and back away immediately. Their peace is worth more than any photograph.",
  },
  {
    id: "faq-6",
    question: "Do you offer private tailored workshops for high-end groups?",
    answer: "Yes. For corporate retreats, professional naturalists, or family groups seeking absolute luxury, we coordinate customized charters with elite trackers, fully-outfitted lodge arrangements, and custom field schedules across all major National Parks in India and Africa.",
  },
];

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleFAQ = (id: string) => {
    if (openId === id) {
      setOpenId(null);
    } else {
      setOpenId(id);
    }
  };

  return (
    <section id="faq" className="relative py-24 sm:py-32 overflow-hidden bg-[#0D0F0E]">
      <div className="w-full max-w-[1240px] mx-auto px-4 sm:px-6 md:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#556B3A] font-semibold">
            FIELD DICTIONARY
          </span>
          <h2 className="font-serif font-light text-4xl sm:text-5xl lg:text-7xl uppercase tracking-wider text-[#F3F0E8] mt-4 mb-6">
            ANSWERS & ETHICS
          </h2>
          <p className="font-sans text-sm sm:text-base leading-relaxed text-[#B4B4AE] uppercase tracking-wide">
            CURIOSITY UNVEILED. UNDERSTAND THE GEAR, LOGISTICS, CONSERVATION DIRECTIVES, AND THE ETHICAL PROTOCOLS GOVERNING OUR WILD ADVENTURES.
          </p>
        </div>

        {/* FAQs List */}
        <div className="space-y-4 max-w-4xl mx-auto">
          {FAQ_DATA.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div 
                key={faq.id}
                className="group rounded-2xl border border-[rgba(85,107,58,0.15)] bg-[#141617]/50 hover:border-[#556B3A]/30 transition-colors overflow-hidden"
              >
                {/* Question Trigger */}
                <button
                  onClick={() => toggleFAQ(faq.id)}
                  className="w-full flex items-center justify-between text-left p-6 sm:p-8 cursor-pointer"
                >
                  <div className="flex items-center space-x-4 pr-4">
                    <HelpCircle className="w-5 h-5 text-neutral-800 shrink-0 group-hover:text-[#556B3A]/60 transition-colors" />
                    <span className="font-serif font-light text-base sm:text-lg lg:text-xl uppercase tracking-wider text-[#F3F0E8] group-hover:text-[#556B3A] transition-colors">
                      {faq.question}
                    </span>
                  </div>
                  <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[#0D0F0E] border border-[rgba(85,107,58,0.15)] group-hover:border-[#556B3A]/20 text-[#556B3A] shrink-0 transition-colors">
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </div>
                </button>

                {/* Animated Answer Drawer */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-8 sm:px-8 sm:pb-10 pt-2  bg-[#141617]/70">
                        <p className="font-sans text-xs sm:text-sm leading-relaxed text-[#B4B4AE]">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Helper Footer Area */}
        <div className="mt-16 flex items-center justify-center">
          <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-4 py-3 px-8 rounded-full border border-white/5 bg-[#141617]/30">
            <div className="flex items-center space-x-2 text-xs">
              <HeartHandshake className="w-4 h-4 text-[#556B3A]" />
              <span className="font-mono text-[#B4B4AE]/55 uppercase tracking-widest">Have other custom request?</span>
            </div>
            <button 
              onClick={() => {
                const el = document.getElementById("contact");
                el?.scrollIntoView({ behavior: "smooth" });
              }}
              className="font-mono text-xs text-[#556B3A] hover:text-[#647B45] transition-colors uppercase tracking-widest font-semibold cursor-pointer"
            >
              Reach out immediately
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
