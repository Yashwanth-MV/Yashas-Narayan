import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ArrowRight, BookOpen, Clock, Sparkles, CheckCircle2 } from "lucide-react";

interface FieldEssay {
  id: string;
  title: string;
  location: string;
  date: string;
  readTime: string;
  imageUrl: string;
  category: "Patience" | "Conservation" | "Adventure";
  summary: string;
  narrative: string;
  highlightText: string;
}

interface FineArtPrint {
  id: string;
  title: string;
  size: string;
  stock: string;
  paper: string;
  price: string;
  imageUrl: string;
  description: string;
}

const FIELD_ESSAYS: FieldEssay[] = [
  {
    id: "essay-kabini",
    title: "The Ghost of Kabini: Seeking a rare black panther under monsoonal shadows",
    location: "Kabini Forest, Karnataka",
    date: "June 2024",
    readTime: "7 Min Read",
    category: "Patience",
    imageUrl: "/images/black-leopard-1.png",
    summary: "How four days of persistent torrential monsoon rain yielded only forty seconds of visual communion with Kabini's legendary black leopard.",
    narrative: "The rain in Kabini does not fall; it drapes. Sitting inside an open safari gypsy with plastic sheets flapping against ninety-percent humidity, my fingers had grown stiff around the carbon gimbal. Our local tribal tracker, Basava, sat motionless. On the fourth day, the alarm calls of langurs shifted. It wasn't the frantic chattering of a sudden eagle, but a rhythmic, deep cough of danger. From the dense mahogany canopy, he descended. A sleek, melanistic outline that absorbed the dark monsoon light. In those precious forty seconds, the world completely stopped.",
    highlightText: "Basava pointed without looking. In the shadows, a shadow walked."
  },
  {
    id: "essay-spiti",
    title: "High Altitude Hermits: Surviving -28°C to watch the Spiti Snow Leopard",
    location: "Spiti Valley, Himalayas",
    date: "February 2024",
    readTime: "9 Min Read",
    category: "Adventure",
    imageUrl: "/images/leopard-1.png",
    summary: "A frozen journal examining the mental endurance required to frame the phantom of Himalayas amidst brutal windchills.",
    narrative: "At 4,000 meters above sea level, oxygen is a commodity. Every breath feels like swallowing small needles of ice. We had set up our blinds on a frozen ledge looking across a deep ravine. For seven days, we saw nothing but wind-whirled snow. The technical challenges were immense: camera batteries that drained from full to dead in ten minutes if unprotected, and lens rings freezing solid. On the eighth afternoon, a small movement occurred. A female snow leopard, perfectly camouflaged in slate limestone, stood on a ridge. Her golden eyes aligned with mine. This was the moment patience became art.",
    highlightText: "The physical pain of frostbite dissolved instantly when she made eye contact."
  },
  {
    id: "essay-bengal",
    title: "Monarch of Ranthambore: When history and wild apex predators collide",
    location: "Ranthambore National Park, Rajasthan",
    date: "April 2024",
    readTime: "6 Min Read",
    category: "Conservation",
    imageUrl: "/images/tiger-1.png",
    summary: "Capturing a massive Royal Bengal Tiger navigating the 10th-century stone ruins of Rajasthan's dry deciduous forests.",
    narrative: "There is an eerie grandeur in seeing ancient man-made temples reclaimed by primeval nature. Ranthambore's crumbling stone arches and dry, golden grasses provide the ultimate theatrical backdrop. We waited near a dry marsh overlooking a ruined stable. Suddenly, the dry teak leaves crunched. The monarch stepped out. A giant, eleven-foot-long male tiger. He carried scars from recent turf wars on his snout. Walking with immense royalty through the stone ruins of kings, he served as a living reminder of the untamed resilience of India's wild.",
    highlightText: "Ancient history and wild beauty merging into a singular, breathtaking stride."
  }
];

const FINE_ART_PRINTS: FineArtPrint[] = [
  {
    id: "print-kabini",
    title: "Kabini Shadow Walker (Melanistic Panther)",
    size: "24 x 36 Inches (Limited Edition)",
    stock: "Only 12 museum quality prints globally",
    paper: "Hahnemühle Museum Etching 350gsm • 100% Cotton Rag",
    price: "₹1,55,000",
    imageUrl: "/images/black-leopard-1.png",
    description: "An archival-grade monochrome masterpiece capturing the intense golden gaze of Kabini's legendary black leopard against absolute forest shadows. Comes with a signed Certificate of Authenticity."
  },
  {
    id: "print-bengal",
    title: "Ranthambore Crested Sovereign (Bengal Tiger)",
    size: "30 x 40 Inches (Premium Large Format)",
    stock: "Only 8 certified prints globally",
    paper: "Moab Entrada Rag Bright 300gsm • Acid-Free",
    price: "₹1,85,000",
    imageUrl: "/images/tiger-1.png",
    description: "A high-fidelity golden-hour render of an apex tiger standing under ancient stone stable columns. Perfect balance of wildlife majesty and deep rich architectural contrast."
  },
  {
    id: "print-spiti",
    title: "Spiti Mountain Ghost (Snow Leopard Art Board)",
    size: "24 x 36 Inches (Standard Collectible)",
    stock: "Only 15 limited impressions globally",
    paper: "Canson Infinity Aquarelle Rag • Heavy Textured Matte",
    price: "₹1,65,000",
    imageUrl: "/images/leopard-1.png",
    description: "Captured amidst the freezing limestone spires of Spiti Valley. Highly textured matte print bringing the raw, cold dust of the Himalayas and the feline's thick winter coat to life."
  }
];

export default function InsightfulArticles() {
  const [activeSegment, setActiveSegment] = useState<"essays" | "prints">("essays");
  const [activeEssay, setActiveEssay] = useState<FieldEssay | null>(null);
  const [activePrintInquiry, setActivePrintInquiry] = useState<FineArtPrint | null>(null);
  const [inquiryName, setInquiryName] = useState("");
  const [inquiryEmail, setInquiryEmail] = useState("");
  const [inquiryFrame, setInquiryFrame] = useState("raw-oak");
  const [inquirySuccess, setInquirySuccess] = useState(false);

  const handleSendInquiry = (e: FormEvent) => {
    e.preventDefault();
    setInquirySuccess(true);
    setTimeout(() => {
      setInquirySuccess(false);
      setActivePrintInquiry(null);
      setInquiryName("");
      setInquiryEmail("");
    }, 4500);
  };

  return (
    <section id="insights" className="relative py-24 sm:py-32 overflow-hidden bg-[#0D0F0E]">
      <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row items-end justify-between border-b border-white/5 pb-10 mb-16">
          <div className="max-w-2xl mb-8 md:mb-0">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#556B3A]">
              Visual Stories & Art Print Shop
            </span>
            <h2 className="font-serif font-light text-4xl sm:text-5xl lg:text-7xl uppercase tracking-wider text-[#F3F0E8] mt-4">
              ART & STORIES
            </h2>
          </div>
          
          {/* Segment Selector tabs */}
          <div className="flex space-x-2 bg-[#141617]/60 p-1.5 rounded-full border border-white/5">
            <button
              onClick={() => setActiveSegment("essays")}
              className={`py-2 px-5 rounded-full text-xs font-mono uppercase tracking-wider transition cursor-pointer ${
                activeSegment === "essays" ? "bg-[#556B3A] text-[#F3F0E8] font-semibold" : "text-[#B4B4AE]/60 hover:text-[#F3F0E8]"
              }`}
            >
              Field Stories
            </button>
            <button
              onClick={() => setActiveSegment("prints")}
              className={`py-2 px-5 rounded-full text-xs font-mono uppercase tracking-wider transition cursor-pointer ${
                activeSegment === "prints" ? "bg-[#556B3A] text-[#F3F0E8] font-semibold" : "text-[#B4B4AE]/60 hover:text-[#F3F0E8]"
              }`}
            >
              Fine Art Prints
            </button>
          </div>
        </div>

        {/* Essays Content Block */}
        {activeSegment === "essays" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {FIELD_ESSAYS.map((essay, idx) => (
              <motion.div
                key={essay.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: idx * 0.1, ease: "easeOut" }}
                onClick={() => setActiveEssay(essay)}
                className="group cursor-pointer flex flex-col h-full bg-[#141617]/10 border border-white/5 hover:border-[#556B3A]/20 rounded-2xl overflow-hidden transition-all duration-300"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
                  <img
                    src={essay.imageUrl}
                    alt={essay.title}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover opacity-80 transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <span className="absolute bottom-4 left-4 font-mono text-[9px] uppercase tracking-widest text-[#F3F0E8] bg-[#556B3A] py-1 px-3 rounded-full font-bold">
                    {essay.category}
                  </span>
                </div>

                <div className="p-6 sm:p-8 flex-grow flex flex-col justify-between bg-neutral-950/10">
                  <div>
                    <div className="flex items-center space-x-3 text-[10px] font-mono text-[#B4B4AE]/40 mb-3">
                      <span>{essay.location}</span>
                      <span>•</span>
                      <span>{essay.readTime}</span>
                    </div>

                    <h3 className="font-serif font-light text-lg uppercase tracking-tight text-[#F3F0E8] group-hover:text-[#556B3A] transition-all mb-4 line-clamp-2 pb-1 text-[#F3F0E8]">
                      {essay.title}
                    </h3>
                    <p className="text-xs text-[#B4B4AE] line-clamp-3 leading-relaxed">
                      {essay.summary}
                    </p>
                  </div>

                  <div className="mt-6 pt-4  flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-[#556B3A] group-hover:text-[#647B45]">
                    <span>Read Field Diary</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Prints Content Block */}
        {activeSegment === "prints" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {FINE_ART_PRINTS.map((print, idx) => (
              <motion.div
                key={print.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: idx * 0.1, ease: "easeOut" }}
                className="flex flex-col h-full bg-[#141617] border border-[rgba(85,107,58,0.15)] rounded-2xl overflow-hidden shadow-xl"
              >
                <div className="relative aspect-[16/11] w-full overflow-hidden bg-black">
                  <img
                    src={print.imageUrl}
                    alt={print.title}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover opacity-85 hover:scale-102 transition-transform duration-500"
                  />
                </div>

                <div className="p-6 sm:p-8 flex-grow flex flex-col justify-between bg-[#141617]/40">
                  <div>
                    <h3 className="font-serif font-light text-lg uppercase tracking-tight text-[#F3F0E8] mb-2 leading-tight">
                      {print.title}
                    </h3>
                    
                    <div className="space-y-2 mb-5">
                      <span className="block text-[10px] font-mono text-[#556B3A] uppercase tracking-wider font-semibold">
                        {print.stock}
                      </span>
                      <span className="block text-xs text-[#B4B4AE]">
                        <strong className="text-[#F3F0E8]">Size:</strong> {print.size}
                      </span>
                      <span className="block text-xs text-[#B4B4AE]/85 leading-relaxed">
                        {print.paper}
                      </span>
                    </div>

                    <p className="text-xs text-[#B4B4AE] leading-relaxed italic border-l-2 border-[#556B3A]/30 pl-3 mb-6">
                      {print.description}
                    </p>
                  </div>

                  <button
                    onClick={() => setActivePrintInquiry(print)}
                    className="w-full mt-auto py-3 px-4 rounded-xl bg-[#0D0F0E] border border-[rgba(85,107,58,0.15)] hover:border-[#556B3A] text-[#F3F0E8] hover:text-[#556B3A] font-mono text-[10px] tracking-widest uppercase transition-all flex items-center justify-center space-x-2 cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Inquire Fine Art Print</span>
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}

      </div>

      {/* Narrative Essay Lightbox Drawer */}
      <AnimatePresence>
        {activeEssay && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 sm:p-6 backdrop-blur-lg"
          >
            <div className="absolute inset-0 cursor-zoom-out" onClick={() => setActiveEssay(null)}></div>

            <motion.div
              initial={{ scale: 0.96, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: 20 }}
              className="relative w-full max-w-3xl rounded-2xl bg-[#141617] border border-[#556B3A]/15 overflow-hidden shadow-2xl z-10"
            >
              <button
                onClick={() => setActiveEssay(null)}
                className="absolute top-4 right-4 p-2.5 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-[#F3F0E8] hover:text-[#556B3A] transition-all z-20 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative w-full aspect-[21/9] bg-black">
                <img
                  src={activeEssay.imageUrl}
                  alt={activeEssay.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover text-neutral-800 brightness-[65%]"
                />
                <span className="absolute bottom-4 left-6 font-mono text-[10px] uppercase tracking-widest text-[#F3F0E8] bg-[#556B3A] py-1 px-3.5 rounded-full font-bold">
                  {activeEssay.category}
                </span>
              </div>

              <div className="p-8 sm:p-12 max-h-[440px] overflow-y-auto">
                <div className="flex items-center space-x-6 font-mono text-[10px] text-[#B4B4AE]/40 mb-4">
                  <span>{activeEssay.date}</span>
                  <span>•</span>
                  <span>{activeEssay.location}</span>
                  <span>•</span>
                  <span>{activeEssay.readTime}</span>
                </div>

                <h3 className="font-serif font-light text-xl sm:text-2xl uppercase tracking-wider leading-snug text-[#F3F0E8] mb-6">
                  {activeEssay.title}
                </h3>

                <div className="font-sans text-xs sm:text-sm leading-relaxed text-[#B4B4AE] space-y-5">
                  <p className="border-l-2 border-[#556B3A] pl-4 italic text-[#F3F0E8] font-medium">
                    "{activeEssay.highlightText}"
                  </p>
                  <p>{activeEssay.narrative}</p>
                </div>

                <div className="mt-10 pt-6 border-t border-[#556B3A]/10 flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-[10px]">
                    <BookOpen className="w-4 h-4 text-[#556B3A]" />
                    <span className="font-mono text-[#B4B4AE]/40 uppercase tracking-widest">Yashas Narayan Field Archive</span>
                  </div>
                  <button
                    onClick={() => setActiveEssay(null)}
                    className="py-2.5 px-6 rounded-full bg-[#0D0F0E] border border-[rgba(85,107,58,0.15)] hover:border-[#556B3A] text-[10px] font-mono uppercase text-[#F3F0E8] hover:text-[#556B3A] transition-all duration-300 cursor-pointer"
                  >
                    Close Log
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fine Art Print Collector Inquiry Modal */}
      <AnimatePresence>
        {activePrintInquiry && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 sm:p-6 backdrop-blur-lg"
          >
            <div className="absolute inset-0 cursor-zoom-out" onClick={() => setActivePrintInquiry(null)}></div>

            <motion.div
              initial={{ scale: 0.96, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: 15 }}
              className="relative w-full max-w-lg rounded-2xl bg-[#141617] border border-[#556B3A]/15 overflow-hidden shadow-2xl z-10"
            >
              <button
                onClick={() => setActivePrintInquiry(null)}
                className="absolute top-4 right-4 p-2.5 rounded-full bg-[#0D0F0E] backdrop-blur-md border border-[rgba(85,107,58,0.15)] text-[#F3F0E8] hover:text-[#556B3A] transition-all z-20 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="p-6 sm:p-8">
                <span className="font-mono text-[9px] uppercase tracking-widest text-[#556B3A] block mb-1">Signed Collectors item</span>
                <h3 className="font-serif font-light text-xl uppercase tracking-wider text-[#F3F0E8] mb-1">
                  PRINTS INQUIRY
                </h3>
                <p className="text-xs text-[#B4B4AE] mb-6">
                  Inquiring availability of: <strong className="text-[#F3F0E8]">{activePrintInquiry.title}</strong>
                </p>

                {inquirySuccess ? (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="p-8 text-center space-y-4"
                  >
                    <CheckCircle2 className="w-12 h-12 text-[#556B3A] mx-auto" />
                    <h4 className="font-serif font-light text-base uppercase text-[#F3F0E8]">Inquiry Authenticated</h4>
                    <p className="text-xs text-[#B4B4AE] leading-relaxed max-w-sm mx-auto">
                      Thank you. We have registered your application for <strong>{activePrintInquiry.title}</strong>. A fine art gallery specialist will contact you with specific sizing quotes and safe premium global shipping options.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSendInquiry} className="space-y-4">
                    <div>
                      <label className="block text-[10px] font-mono text-[#B4B4AE]/40 uppercase tracking-widest mb-1.5 font-semibold">Your Full Name</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Alexander Mercer"
                        value={inquiryName}
                        onChange={(e) => setInquiryName(e.target.value)}
                        className="w-full bg-[#0D0F0E] border border-[rgba(85,107,58,0.15)] rounded-xl px-4 py-3 text-xs text-[#F3F0E8] focus:outline-none focus:border-[#556B3A] transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono text-[#B4B4AE]/40 uppercase tracking-widest mb-1.5 font-semibold">Collector Email</label>
                      <input
                        type="email"
                        required
                        placeholder="alexander@collector.com"
                        value={inquiryEmail}
                        onChange={(e) => setInquiryEmail(e.target.value)}
                        className="w-full bg-[#0D0F0E] border border-[rgba(85,107,58,0.15)] rounded-xl px-4 py-3 text-xs text-[#F3F0E8] focus:outline-none focus:border-[#556B3A] transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono text-[#B4B4AE]/40 uppercase tracking-widest mb-1.5 font-semibold">Frame Preference</label>
                      <select
                        value={inquiryFrame}
                        onChange={(e) => setInquiryFrame(e.target.value)}
                        className="w-full bg-[#0D0F0E] border border-[rgba(85,107,58,0.15)] rounded-xl px-4 py-3 text-xs text-[#F3F0E8]/70 focus:outline-none focus:border-[#556B3A] transition-colors"
                      >
                        <option value="raw-oak">Raw Oak Frame (Museum Standard)</option>
                        <option value="shadowbox-black">Handcrafted Shadowbox Black wood</option>
                        <option value="unframed">Unframed Archival Print only</option>
                      </select>
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        className="w-full py-3.5 rounded-xl bg-[#556B3A] hover:bg-[#647B45] text-[#F3F0E8] font-mono text-[10px] font-bold uppercase tracking-widest transition-all cursor-pointer shadow-sm"
                      >
                        Submit Collector Request
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
