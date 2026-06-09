import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

interface PrintHighlightProps {
  setCurrentPage: (page: string) => void;
  setSelectedPrintId: (id: string) => void;
}

interface FineArtPrint {
  id: string;
  title: string;
  category: string;
  price: string;
  imageUrl: string;
  features: string[];
}

const FEATURED_PRINTS: FineArtPrint[] = [
  {
    id: "print-black-leopard-1",
    title: "The Sacred Canopy",
    category: "Melanistic Leopard Fine Art Print",
    price: "From ₹1,20,000",
    imageUrl: "/images/black-leopard-1.png",
    features: ["Limited Edition of 50", "Hahnemühle Photo Rag Paper", "Signed Certificate included"]
  },
  {
    id: "print-tiger-1",
    title: "Dawn Patronage",
    category: "Royal Bengal Tiger Portrait",
    price: "From ₹1,35,000",
    imageUrl: "/images/tiger-1.png",
    features: ["Limited Edition of 40", "Epson Archival UltraChrome Ink", "Museum UV Acrylic protection"]
  },
  {
    id: "print-leopard-6",
    title: "The Mountain Hermit",
    category: "High Altitude Snow Leopard Focus",
    price: "From ₹1,15,000",
    imageUrl: "/images/leopard-6.png",
    features: ["Limited Edition of 30", "Charcoal Solid wood shadow frame", "Curated and reviewed by Yashas"]
  }
];

export default function PrintHighlight({ setCurrentPage, setSelectedPrintId }: PrintHighlightProps) {
  
  const handleNavToPrints = () => {
    setCurrentPage("prints");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section id="print-store-highlight" className="relative py-24 sm:py-32 overflow-hidden bg-[#0D0F0E] ">
      <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8">
        
        {/* Section Header */}
        <div className="border-b border-white/5 pb-10 mb-16">
          <h2 className="font-serif font-light text-4xl sm:text-5xl lg:text-7xl uppercase tracking-wider text-[#F3F0E8] mt-4">
            Bring The Wild Home
          </h2>
        </div>

        {/* Prints layout list showcase (3 premium specimens) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {FEATURED_PRINTS.map((print) => (
            <motion.div
              key={print.id}
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5 }}
              className="group bg-[#141617]/10 border border-[rgba(85,107,58,0.15)] rounded-2xl overflow-hidden p-4 sm:p-5 flex flex-col justify-between hover:border-[#556B3A]/40 transition-all duration-350 shadow-2xl"
            >
              
              {/* Product Frame Block */}
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-neutral-950 border border-black shadow-inner">
                {/* Simulated high-end matte frame wrapper */}
                <div className="absolute inset-4 sm:inset-5 border border-[#556B3A]/10 overflow-hidden bg-black rounded-lg">
                  <img
                    src={print.imageUrl}
                    alt={print.title}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full transition-transform duration-700 ease-out group-hover:scale-102 opacity-90 object-contain"
                  />
                </div>
                {/* Drop shadow edge to create depth of frame */}
                <div className="absolute inset-0 border-[3px] border-[#0a0b08] pointer-events-none" />
                <div className="absolute inset-1 border border-[#556B3A]/5 pointer-events-none" />
              </div>

              {/* Product specs info text block */}
              <div className="mt-6 space-y-4">
                <div>
                  <span className="font-mono text-[9px] uppercase tracking-widest text-[#556B3A] block mb-1 font-semibold">
                    {print.category}
                  </span>
                  <h3 className="font-serif font-light text-lg uppercase tracking-wider text-[#F3F0E8]">
                    {print.title}
                  </h3>
                </div>

                {/* Features bulletin */}
                <ul className="space-y-1.5  pt-3">
                  {print.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-[10px] sm:text-xs text-[#B4B4AE] space-x-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#556B3A]/60 shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-4">
                  <button
                    onClick={() => {
                        setSelectedPrintId(print.id);
                        setCurrentPage("print-detail");
                        window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="w-full py-3 px-5 rounded-full bg-[#556B3A] hover:bg-[#647B45] text-[#F3F0E8] font-sans font-bold text-xs tracking-wider uppercase transition-colors flex items-center justify-center space-x-2 shadow-2xl cursor-pointer"
                  >
                    <span>View details</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#F3F0E8]" />
                  </button>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

        {/* Main CTA Anchor */}
        <div className="mt-16 flex justify-center bg-[#0D0F0E]">
          <button
            onClick={handleNavToPrints}
            className="py-4 px-10 rounded-full bg-[#556B3A] hover:bg-[#647B45] text-[#F3F0E8] font-sans font-bold text-xs tracking-wider uppercase transition-colors flex items-center space-x-2 shadow-2xl cursor-pointer"
          >
            <span>Shop Fine Art Prints</span>
            <ArrowRight className="w-4 h-4 text-[#F3F0E8]" />
          </button>
        </div>

      </div>
    </section>
  );
}
