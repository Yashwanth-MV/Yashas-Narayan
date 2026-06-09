import React, { useState, useMemo, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  X, 
  CheckCircle2, 
  ArrowRight,
  Info,
  MapPin,
  Sparkles,
  ShieldCheck
} from "lucide-react";

interface FineArtPrint {
  id: string;
  title: string;
  species: string;
  location: string;
  basePrice: number;
  imageUrl: string;
  description: string;
  story: string;
  editionLimit: number;
  year: string;
}

const CATALOG_PRINTS: FineArtPrint[] = [
  ...Array.from({ length: 7 }, (_, i) => ({
    id: `print-black-leopard-${i + 1}`,
    title: `Monochrome Shadow ${i + 1}`,
    species: "Melanistic Leopard (Panthera pardus)",
    location: "Kabini Forest, Karnataka, India",
    basePrice: 120000,
    imageUrl: `/images/black-leopard-${i + 1}.png`,
    description: "An archival-grade masterpiece capturing the intense, emerald-green gaze of a rare black leopard.",
    story: "A fleeting moment of pure alignment in the shadows.",
    editionLimit: 12,
    year: "2025"
  })),
  ...Array.from({ length: 7 }, (_, i) => ({
    id: `print-tiger-${i + 1}`,
    title: `Sovereign of the Jungle ${i + 1}`,
    species: "Royal Bengal Tiger (Panthera tigris)",
    location: "Nagarhole National Park, Karnataka, India",
    basePrice: 135000,
    imageUrl: `/images/tiger-${i + 1}.png`,
    description: "A breathtaking portrait isolating a dominant tiger in the dawn weeds.",
    story: "Stepped with incredible symmetrical rhythm into the first beam of morning light.",
    editionLimit: 15,
    year: "2025"
  })),
  ...Array.from({ length: 7 }, (_, i) => ({
    id: `print-leopard-${i + 1}`,
    title: `Spotted Majesty ${i + 1}`,
    species: "Leopard (Panthera pardus)",
    location: "Bandipur National Park, Karnataka, India",
    basePrice: 115000,
    imageUrl: `/images/leopard-${i + 1}.png`,
    description: "A detailed exposure of a leopard stationed on sharp, high-altitude cliffs.",
    story: "Capturing the stealthy grace of one of nature's finest predators.",
    editionLimit: 20,
    year: "2025"
  })),
  ...Array.from({ length: 7 }, (_, i) => ({
    id: `print-elephant-${i + 1}`,
    title: `River Guardian ${i + 1}`,
    species: "Asian Elephant (Elephas maximus)",
    location: "Corbett National Park, Uttarakhand, India",
    basePrice: 100000,
    imageUrl: `/images/elephant-${i + 1}.png`,
    description: "A massive, powerful Indian tusker confidently stepping through misty waters.",
    story: "A prehistoric giant walking soundlessly out of the tall grass.",
    editionLimit: 20,
    year: "2025"
  })),
  ...Array.from({ length: 7 }, (_, i) => ({
    id: `print-bird-${i + 1}`,
    title: `Aerial Predator ${i + 1}`,
    species: "Diverse Avian Species",
    location: "Ranganathittu, Karnataka, India",
    basePrice: 80000,
    imageUrl: `/images/bird-${i + 1}.png`,
    description: "Laser-sharp focus of an aerial predator in action.",
    story: "Capturing crystalline feather detail and dynamic movement.",
    editionLimit: 30,
    year: "2025"
  }))
];

const SIZES = [
  { id: "small", name: "SMALL", dimensions: "18\" × 12\"", priceModifier: 0, desc: "Intimate study corners" },
  { id: "medium", name: "MEDIUM", dimensions: "36\" × 24\"", priceModifier: 40000, desc: "Standard exhibition core" },
  { id: "large", name: "LARGE", dimensions: "44\" × 30\"", priceModifier: 100000, desc: "Elite statement signature" },
  { id: "giant", name: "GIANT", dimensions: "60\" × 40\"", priceModifier: 160000, desc: "Immersive collector centerpiece" }
];

const FRAMES = [
  { id: "unframed", name: "PRINT ONLY", priceModifier: 0, desc: "Shipped rolled in protective museum archive tube." },
  { id: "black", name: "DARK SHADOWBOX PROFILE", priceModifier: 29000, desc: "Charcoal timber moldings with thick mount cover." },
  { id: "wood", name: "ARTISAN WALNUT FRAME", priceModifier: 37500, desc: "Pure American Walnut contour rubbed with beeswax." }
];

const MATERIALS = [
  { id: "cotton-rag", name: "ARCHIVAL COTTON RAG", desc: "100% thick acid-free German Hahnemühle paper, signed by Yashas." },
  { id: "canvas", name: "GALLERY CANVAS", desc: "Textured heavyweight canvas stretched on kiln-dried timber frames." },
  { id: "acrylic", name: "MUSEUM ACRYLIC", desc: "Digital print mounted beneath state-of-the-art optical gallery class coating." }
];

export default function PrintsPage({ setCurrentPage, setSelectedPrintId }: { setCurrentPage: (page: string) => void, setSelectedPrintId: (id: string) => void }) {
  const [favoriteList, setFavoriteList] = useState<string[]>([]);
  const [selectedPrint, setSelectedPrint] = useState<FineArtPrint | null>(null);

  // Form State
  const [selectedSize, setSelectedSize] = useState(SIZES[0]);
  const [selectedFrame, setSelectedFrame] = useState(FRAMES[0]);
  const [selectedMaterial, setSelectedMaterial] = useState(MATERIALS[0]);

  // Lead Registry fields
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [number, setNumber] = useState("");
  const [quantity, setQuantity] = useState(1);

  const [formErrors, setFormErrors] = useState<{ name?: string; email?: string; number?: string }>({});
  const [orderSubmitted, setOrderSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedName, setSubmittedName] = useState("");

  // Accordion parameters
  const [activeAccordion, setActiveAccordion] = useState<string | null>("artist-note");
  const [showSizeGuide, setShowSizeGuide] = useState(false);

  const [filter, setFilter] = useState("All Work");

  const categories = ["All Work", "Leopard", "Tiger", "Elephant", "Black Panther", "Birds"];

  const getCategory = (print: FineArtPrint) => {
    if (print.species.includes("Melanistic")) return "Black Panther";
    if (print.species.includes("Tiger")) return "Tiger";
    if (print.species.includes("Leopard") && !print.species.includes("Melanistic")) return "Leopard";
    if (print.species.includes("Elephant")) return "Elephant";
    if (print.species.includes("Avian")) return "Birds";
    return "All Work";
  };

  const filteredPrints = useMemo(() => {
    if (filter === "All Work") return [...CATALOG_PRINTS].sort(() => Math.random() - 0.5);
    return [...CATALOG_PRINTS].filter(p => getCategory(p) === filter).sort(() => Math.random() - 0.5);
  }, [filter]);

  const galleryStartRef = useRef<HTMLDivElement>(null);

  const totalCalculatedPrice = useMemo(() => {
    if (!selectedPrint) return 0;
    return selectedPrint.basePrice + selectedSize.priceModifier + selectedFrame.priceModifier;
  }, [selectedPrint, selectedSize, selectedFrame]);

  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavoriteList(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const handleOpenOrderForm = (print: FineArtPrint) => {
    setSelectedPrintId(print.id);
    setCurrentPage("print-detail");
  };

  const validateForm = () => {
    const errors: { name?: string; email?: string; number?: string } = {};
    if (!name.trim()) {
      errors.name = "Guest name is required to secure priority hold.";
    }
    if (!email.trim()) {
      errors.email = "Email pointer is required for certificates.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.email = "Invalid electronic address index.";
    }
    if (!number.trim()) {
      errors.number = "Contact telephone is required.";
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleOrderSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm() || !selectedPrint) return;

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch("https://formspree.io/f/xeewknjq", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
        },
        body: JSON.stringify({
          form_type: "Print Acquisition",
          artwork_title: selectedPrint.title,
          species: selectedPrint.species,
          size: selectedSize.name,
          material: selectedMaterial.name,
          price: `₹${totalCalculatedPrice.toLocaleString("en-IN")}`,
          customer_name: name,
          customer_email: email,
          customer_phone: number
        })
      });

      if (response.ok) {
        setSubmittedName(name);
        setOrderSubmitted(true);
        setSubmitError(null);
        // Clear customer fields
        setName("");
        setEmail("");
        setNumber("");
      } else {
        const data = await response.json().catch(() => ({}));
        const errorMessage = data.error || "There was a problem submitting your request. Please try again.";
        setSubmitError(errorMessage);
      }
    } catch (err) {
      setSubmitError("Network error. Please check your internet connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div id="prints-page" className="relative bg-[#0D0F0E] text-[#F3F0E8] min-h-screen pt-32 pb-36 selection:bg-[#556B3A]/30 font-sans overflow-hidden">
      
      {/* ================= SECTION 2: MAGNIFICENT GALLERY VIEW ================= */}
      <section ref={galleryStartRef} id="gallery-exploration" className="py-12 bg-[#0D0F0E] relative">
        <div className="absolute inset-0 bg-[radial-gradient(#1a221a_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.14] pointer-events-none"></div>

        <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8 relative z-10">
          
          {/* Categories Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`text-[10px] font-mono uppercase tracking-widest px-4 py-2 rounded-full transition-all whitespace-nowrap ${
                  filter === cat ? "bg-[#556B3A] text-white" : "bg-[#141617] text-[#B4B4AE] hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid dynamic gallery */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
            {filteredPrints.map((print) => {
              const isFaved = favoriteList.includes(print.id);
              return (
                <div
                  key={print.id}
                  onClick={() => handleOpenOrderForm(print)}
                  className="group bg-[#141617]/40 border border-white/5 hover:border-[#556B3A]/30 rounded-2xl overflow-hidden transition-all duration-300 flex flex-col justify-between cursor-pointer"
                >
                  {/* Photo frame */}
                  <div className="relative aspect-[4/3] bg-neutral-950 overflow-hidden">
                    <img
                      src={print.imageUrl}
                      alt={print.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover opacity-85 group-hover:scale-[1.03] transition-transform duration-[1200ms] filter saturate-[0.9]"
                    />

                    {/* Symmetrical shadow outline */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0e100d]/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                  </div>

                  {/* Descriptions block */}
                  <div className="p-6 flex-grow flex flex-col justify-between">
                    <div className="space-y-2">
                      <span className="font-mono text-[8px] text-[#556B3A] uppercase tracking-widest block font-bold">
                        {print.species}
                      </span>
                      <h3 className="font-serif font-normal text-lg uppercase text-white tracking-widest leading-snug">
                        {print.title}
                      </h3>
                      <p className="font-sans text-[11px] text-neutral-400 font-light flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-[#556B3A]" /> {print.location}
                      </p>
                    </div>

                    <div className="pt-6 mt-6 border-t border-white/5 flex items-center justify-end">
                      <span className="inline-flex items-center gap-1 py-1.5 px-3 rounded-full bg-[#556B3A]/10 border border-[#556B3A]/20 text-[#556B3A] text-[9px] font-mono uppercase tracking-widest font-bold transition-colors group-hover:bg-[#556B3A] group-hover:text-white">
                        <span>RESERVE PRINT</span>
                        <ArrowRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* ================= MODAL OVERPLAY FOR CONFIGURING & ACQUIRING FINE ART PRINT ================= */}
      <AnimatePresence>
        {selectedPrint && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-3 sm:p-6 backdrop-blur-md overflow-y-auto"
          >
            {/* Close trigger outside page */}
            <div className="absolute inset-0 cursor-zoom-out" onClick={() => setSelectedPrint(null)}></div>

            <motion.div
              initial={{ scale: 0.96, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: 20 }}
              className="relative w-full max-w-[800px] rounded-3xl bg-[#0D0F0E] text-[#F3F0E8] overflow-hidden shadow-[0_30px_70px_rgba(0,0,0,0.5)] z-10 my-4 flex flex-col h-auto max-h-[92vh]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Floating Close Button */}
              <button 
                onClick={() => setSelectedPrint(null)} 
                className="absolute top-4 right-4 z-50 p-2 rounded-full bg-[#141617]/85 border border-[#F3F0E8]/10 text-[#F3F0E8]/70 hover:text-white hover:bg-[#556B3A] hover:border-[#556B3A] transition-all cursor-pointer shadow-lg animate-fade-in"
                aria-label="Close"
                id="close-prints-overlay-btn"
              >
                <X className="w-4 h-4" />
              </button>
              {/* Vertical split: Visual art frame showcase in Light Sand museum view */}
              <div className="w-full bg-[#141617] p-6 sm:p-8 border-b border-white/10 overflow-y-auto">
                <div className="space-y-4">
                  <div className="flex items-center justify-between pt-4">
                    <span className="font-mono text-[9px] uppercase tracking-widest text-[#F3F0E8]/50">
                      PRINT PREVIEW
                    </span>
                  </div>

                  {/* REALISTIC PHYSICAL WOOD ARTWORK FRAME WITH MATTE MATBOARD WINDOW */}
                  <div className="relative w-full flex flex-col items-center justify-center">
                    <div className="relative w-full border-[10px] sm:border-[12px] border-[#1c1e1d] shadow-[0_25px_50px_rgba(0,0,0,0.4)] transition-all duration-300 hover:scale-[1.01] max-w-lg">
                      {/* Physical Passe-partout Board mount */}
                      <div className="bg-[#FAF8F5] p-3 sm:p-4 border border-neutral-200 shadow-inner flex flex-col items-center justify-center">
                        {/* Artwork print */}
                        <div className="relative w-full aspect-[4/3] overflow-hidden bg-neutral-900 border border-[#1c1e1d]/10 shadow-[0_8px_20px_rgba(0,0,0,0.15)]">
                          <img
                            src={selectedPrint.imageUrl}
                            alt={selectedPrint.title}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover saturate-[0.95]"
                          />
                        </div>
                        
                        {/* Pencil Registry Signature Row mimicking fine museums */}
                        <div className="w-full text-right mt-2 font-serif text-[8px] text-neutral-400 italic tracking-[0.1em] flex justify-between px-0.5 select-none font-light">
                          <span>Artwork Plate 0{selectedPrint.id.substring(selectedPrint.id.length - 1) || "1"}</span>
                          <span>Yashas Narayan • Ltd Edition</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Portrait detail narrative */}
                  <div className="space-y-1.5 text-center pt-4">
                    <h3 className="font-serif text-2xl uppercase tracking-widest text-[#F3F0E8] leading-snug">
                      {selectedPrint.title}
                    </h3>
                    <p className="text-[9px] font-mono text-[#556B3A] uppercase tracking-wider font-bold">
                      {selectedPrint.species}
                    </p>
                    <p className="text-xs text-[#F3F0E8]/75 font-sans leading-relaxed pt-1 font-light max-w-md mx-auto">
                      {selectedPrint.description}
                    </p>
                  </div>
                </div>
              </div>

              {/* Vertical split bottom: Fine art configuration controls matched to user reference */}
              <div className="w-full p-6 sm:p-8 overflow-y-auto bg-[#0D0F0E] text-[#F3F0E8]">


                <AnimatePresence mode="wait">
                  {!orderSubmitted ? (
                    <motion.div
                      key="lead-order-form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="space-y-6"
                    >
                      {/* Interactive Size Selector Block */}
                      <div className="space-y-3 text-left">
                        <div className="flex items-center justify-between relative">
                          <label className="text-[9px] font-mono uppercase tracking-widest text-[#F3F0E8]/70 font-bold block">
                            SIZE : <span className="text-[#556B3A] ml-2">{selectedSize.dimensions}</span>
                          </label>
                          
                          {/* Sizing popup guide trigger */}
                          <div className="relative">
                            <button
                              type="button"
                              onMouseEnter={() => setShowSizeGuide(true)}
                              onMouseLeave={() => setShowSizeGuide(false)}
                              onClick={() => setShowSizeGuide(!showSizeGuide)}
                              className="text-[10px] font-mono text-[#556B3A] hover:text-[#556B3A]/80 flex items-center gap-1 cursor-pointer select-none py-1 px-2 border border-[#556B3A]/20 rounded-lg bg-[#556B3A]/5"
                            >
                              <span>View Size Guide</span>
                              <Info className="w-3.5 h-3.5" />
                            </button>

                            {/* Floating size guide popover element matched to spec */}
                            <AnimatePresence>
                              {showSizeGuide && (
                                <motion.div
                                  initial={{ opacity: 0, scale: 0.95, y: -10 }}
                                  animate={{ opacity: 1, scale: 1, y: 0 }}
                                  exit={{ opacity: 0, scale: 0.95, y: -10 }}
                                  className="absolute right-0 bottom-full mb-3 w-[260px] p-5 bg-[#141617] border border-white/10 rounded-2xl shadow-xl z-50 text-left font-mono text-[9px] uppercase tracking-wider text-[#F3F0E8] space-y-2.5"
                                >
                                  <h5 className="font-bold border-b border-white/10 pb-1.5 text-[10px] text-[#556B3A]">Dimension Standards</h5>
                                  <div className="space-y-2">
                                    <div className="flex justify-between font-bold">
                                      <span>SMALL :</span>
                                      <span>18" X 12" inches</span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span>MEDIUM :</span>
                                      <span>36" X 24" inches</span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span>LARGE :</span>
                                      <span>44" X 30" inches</span>
                                    </div>
                                    <div className="flex justify-between font-bold text-[#556B3A]">
                                      <span>GIANT :</span>
                                      <span>60" X 40" inches</span>
                                    </div>
                                  </div>
                                  <p className="font-sans text-[8px] text-neutral-500 normal-case border-t border-white/10 pt-1.5 leading-relaxed">
                                    * Alternate framing margins or bespoke proportions available upon secure callback.
                                  </p>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        </div>

                        {/* Flat Minimal Size Controls matched to reference style */}
                        <div className="flex items-center gap-2 pt-1">
                          {SIZES.map((sz) => (
                            <button
                              type="button"
                              key={sz.id}
                              onClick={() => setSelectedSize(sz)}
                              className={`flex-1 py-1.5 px-1 sm:px-3 text-[10px] tracking-widest font-mono uppercase transition-all duration-300 rounded border cursor-pointer select-none text-center ${
                                selectedSize.id === sz.id
                                  ? "border-[#556B3A] bg-[#556B3A] text-[#FAF8F5] font-bold"
                                  : "border-white/10 hover:border-white/30 text-[#F3F0E8]/60 hover:text-[#F3F0E8]"
                              }`}
                            >
                              {sz.name}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Interactive Substrate Media */}
                      <div className="space-y-3 text-left">
                        <label className="text-[9px] font-mono uppercase tracking-widest text-[#F3F0E8]/70 font-bold block">
                          MEDIUM : <span className="text-[#556B3A] ml-2">{selectedMaterial.name}</span>
                        </label>
                        <div className="flex items-center gap-2">
                          {MATERIALS.map((mat) => (
                            <button
                              type="button"
                              key={mat.id}
                              onClick={() => setSelectedMaterial(mat)}
                              className={`flex-1 py-1.5 px-1 sm:px-2 text-[10px] tracking-widest font-mono uppercase transition-all duration-300 rounded border cursor-pointer select-none text-center ${
                                selectedMaterial.id === mat.id
                                  ? "border-[#556B3A] bg-[#556B3A] text-[#FAF8F5] font-bold"
                                  : "border-white/10 hover:border-white/30 text-[#F3F0E8]/60 hover:text-[#F3F0E8]"
                              }`}
                            >
                              {mat.name.split(" ").slice(-1)[0]}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Premium Accordions for Product and Artist notes */}
                      <div className="border-t border-b border-white/10 py-2.5">
                        <div className="space-y-2">
                          
                          {/* Accordion Item: Artist story */}
                          <div className="border-b border-white/5 pb-2.5 pt-1 text-left">
                            <button
                              type="button"
                              onClick={() => setActiveAccordion(activeAccordion === "artist-note" ? null : "artist-note")}
                              className="w-full flex items-center justify-between font-mono text-[9px] uppercase tracking-wider font-bold text-[#F3F0E8]/70 hover:text-[#F3F0E8]"
                            >
                              <span>ARTIST NOTES</span>
                              <span>{activeAccordion === "artist-note" ? "—" : "+"}</span>
                            </button>
                            <AnimatePresence initial={false}>
                              {activeAccordion === "artist-note" && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: "auto", opacity: 1, marginTop: 8 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  transition={{ duration: 0.25 }}
                                  className="overflow-hidden"
                                >
                                  <p className="font-serif italic text-xs leading-relaxed text-[#F3F0E8]/85 bg-white/5 p-3 rounded-lg border border-white/5">
                                    "{selectedPrint.story}" <br />
                                    <span className="block font-sans text-[8px] tracking-widest font-bold text-[#556B3A] mt-2 not-italic">— YASHAS NARAYAN</span>
                                  </p>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>

                          {/* Accordion Item: Frame profile choices */}
                          <div className="border-b border-white/5 pb-2.5 text-left">
                            <button
                              type="button"
                              onClick={() => setActiveAccordion(activeAccordion === "frame-profile" ? null : "frame-profile")}
                              className="w-full flex items-center justify-between font-mono text-[9px] uppercase tracking-wider font-bold text-[#F3F0E8]/70 hover:text-[#F3F0E8]"
                            >
                              <span>FRAME & PROFILE CHOICES</span>
                              <span>{activeAccordion === "frame-profile" ? "—" : "+"}</span>
                            </button>
                            <AnimatePresence initial={false}>
                              {activeAccordion === "frame-profile" && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: "auto", opacity: 1, marginTop: 8 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  transition={{ duration: 0.25 }}
                                  className="overflow-hidden space-y-2 text-xs"
                                >
                                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                                    {FRAMES.map((fr) => (
                                      <div
                                        key={fr.id}
                                        onClick={() => setSelectedFrame(fr)}
                                        className={`p-3.5 rounded-xl border text-left cursor-pointer transition-colors ${
                                          selectedFrame.id === fr.id
                                            ? "border-[#F3F0E8] bg-[#F3F0E8] text-[#0D0F0E]"
                                            : "border-white/10 hover:border-white/20 bg-white/5"
                                        }`}
                                      >
                                        <h6 className="font-mono text-[8px] uppercase tracking-widest font-bold leading-none">{fr.name}</h6>
                                      </div>
                                    ))}
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>

                          {/* Accordion Item: Substrates description details */}
                          <div className="pb-1 text-left">
                            <button
                              type="button"
                              onClick={() => setActiveAccordion(activeAccordion === "substrates-spec" ? null : "substrates-spec")}
                              className="w-full flex items-center justify-between font-mono text-[9px] uppercase tracking-wider font-bold text-[#F3F0E8]/70 hover:text-[#F3F0E8]"
                            >
                              <span>ABOUT MATS & SUBSTRATES</span>
                              <span>{activeAccordion === "substrates-spec" ? "—" : "+"}</span>
                            </button>
                            <AnimatePresence initial={false}>
                              {activeAccordion === "substrates-spec" && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: "auto", opacity: 1, marginTop: 8 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  transition={{ duration: 0.25 }}
                                  className="overflow-hidden text-xs space-y-2 text-neutral-400"
                                >
                                  <div className="space-y-2 bg-white/5 p-3 rounded-lg border border-white/5 font-sans text-[11px] leading-relaxed">
                                    <div>
                                      <strong className="text-[#F3F0E8] block">ARCHIVAL COTTON PAPER</strong>
                                      Printed with premium inks on German Photo Rag. Heavy texture, extreme contrast, acid-free durability.
                                    </div>
                                    <div>
                                      <strong className="text-[#F3F0E8] block">GALLERY CANVAS PANELS</strong>
                                      Perfect poly-cotton fiber wraps stretched across fingers joined hardwood. Completely ready to exhibit.
                                    </div>
                                    <div>
                                      <strong className="text-[#F3F0E8] block">HD SEAMLESS ACRYLIC MOUNTS</strong>
                                      Print is locked behind fine optically clear polished glass, generating immersive 3D highlights.
                                    </div>
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>

                        </div>
                      </div>
                        {/* ELEGANT UNDERLINED COLLECTOR ADDRESS & DETAILS FORM */}
                      <form onSubmit={handleOrderSubmit} className="space-y-4 pt-4 text-left">
                        <div className="flex items-center gap-1.5 border-b border-white/10 pb-2.5">
                           <h4 className="font-serif text-sm uppercase tracking-wider text-[#F3F0E8] font-bold">
                             RESERVE THIS EDITION
                           </h4>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {/* Name Field with physical Underline matches user intent */}
                          <div className="space-y-1 relative">
                            <label className="block text-[8px] font-mono text-[#F3F0E8]/40 uppercase tracking-widest font-bold font-semibold">YOUR NAME *</label>
                            <input
                              type="text"
                              required
                              placeholder="Sandra Vance"
                              value={name}
                              onChange={(e) => {
                                setName(e.target.value);
                                if (e.target.value.trim()) setFormErrors(prev => ({ ...prev, name: undefined }));
                              }}
                              className="w-full bg-transparent border-b border-white/20 py-2.5 text-xs text-[#F3F0E8] focus:outline-none focus:border-[#556B3A] transition-colors placeholder-[#F3F0E8]/25"
                            />
                            {formErrors.name && (
                              <span className="text-red-400 font-mono text-[8px] uppercase tracking-wider block mt-1">{formErrors.name}</span>
                            )}
                          </div>

                          {/* Email Field with Physical Underline */}
                          <div className="space-y-1 relative">
                            <label className="block text-[8px] font-mono text-[#F3F0E8]/40 uppercase tracking-widest font-bold font-semibold">EMAIL ADDRESS *</label>
                            <input
                              type="email"
                              required
                              placeholder="sandra@collector.com"
                              value={email}
                              onChange={(e) => {
                                setEmail(e.target.value);
                                if (e.target.value.trim()) setFormErrors(prev => ({ ...prev, email: undefined }));
                              }}
                              className="w-full bg-transparent border-b border-white/20 py-2.5 text-xs text-[#F3F0E8] focus:outline-none focus:border-[#556B3A] transition-colors placeholder-[#F3F0E8]/25"
                            />
                            {formErrors.email && (
                              <span className="text-red-400 font-mono text-[8px] uppercase tracking-wider block mt-1">{formErrors.email}</span>
                            )}
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {/* Telephone Field with underline */}
                          <div className="space-y-1 relative">
                            <label className="block text-[8px] font-mono text-[#F3F0E8]/40 uppercase tracking-widest font-bold font-semibold">CONTACT NUMBER *</label>
                            <input
                              type="tel"
                              required
                              placeholder="+1 (555) 304-9420"
                              value={number}
                              onChange={(e) => {
                                setNumber(e.target.value);
                                if (e.target.value.trim()) setFormErrors(prev => ({ ...prev, number: undefined }));
                              }}
                              className="w-full bg-transparent border-b border-white/20 py-2.5 text-xs text-[#F3F0E8] focus:outline-none focus:border-[#556B3A] transition-colors placeholder-[#F3F0E8]/25"
                            />
                            {formErrors.number && (
                              <span className="text-red-400 font-mono text-[8px] uppercase tracking-wider block mt-1">{formErrors.number}</span>
                            )}
                          </div>

                          <div className="hidden sm:block"></div>
                        </div>

                        {/* Quantity Field */}
                        <div className="space-y-1 relative">
                          <label className="block text-[8px] font-mono text-[#F3F0E8]/40 uppercase tracking-widest font-bold font-semibold">QUANTITY *</label>
                          <input
                            type="number"
                            min="1"
                            value={quantity}
                            onChange={(e) => setQuantity(Number(e.target.value))}
                            className="w-full bg-transparent border-b border-white/20 py-2.5 text-xs text-[#F3F0E8] focus:outline-none focus:border-[#556B3A] transition-colors placeholder-[#F3F0E8]/25"
                          />
                        </div>

                        {submitError && (
                          <div className="text-red-500 font-sans text-xs bg-red-500/10 border border-red-500/20 py-2 px-4 rounded-lg text-center">
                            {submitError}
                          </div>
                        )}

                        {/* Order Placement Action Button */}
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className={`w-full group font-mono text-[11px] font-bold uppercase tracking-widest py-4 bg-[#556B3A] hover:bg-[#647B45] text-white transition-all cursor-pointer text-center duration-300 relative overflow-hidden flex items-center justify-center gap-2 mt-4 ${
                            isSubmitting ? "opacity-60 cursor-not-allowed" : ""
                          }`}
                        >
                          {isSubmitting ? (
                            <>
                              <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                              <span>SENDING...</span>
                            </>
                          ) : (
                            <>
                              <span>SUBMIT ACQUISITION ENQUIRY</span>
                              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                            </>
                          )}
                        </button>
                      </form>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="placement-success"
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="p-6 text-center space-y-6 py-10 flex flex-col items-center justify-center h-full text-[#F3F0E8]"
                    >
                      <div className="w-16 h-16 rounded-full bg-[#556B3A]/20 border border-[#556B3A]/40 flex items-center justify-center">
                        <CheckCircle2 className="w-8 h-8 text-[#556B3A]" />
                      </div>

                      <div className="space-y-2">
                        <h4 className="font-serif font-light text-2xl uppercase tracking-widest text-[#F3F0E8] font-normal">
                          Edition Reserved
                        </h4>
                        <p className="font-sans text-xs text-[#F3F0E8]/80 max-w-sm mx-auto leading-relaxed font-light font-sans normal-case">
                          Thank you, <span className="text-[#F3F0E8] font-bold">{submittedName || name}</span>. Your acquisition request for <span className="text-[#556B3A] font-bold">"{selectedPrint.title}"</span> has been received. We will contact you shortly to confirm availability, edition details, and next steps for securing your selected artwork.
                        </p>
                      </div>

                      <div className="w-full rounded-2xl bg-white/5 border border-white/10 p-5 text-left font-mono text-[9px] uppercase tracking-wider text-[#F3F0E8] space-y-2.5">
                        <div className="flex justify-between border-b border-white/10 pb-1.5 font-bold">
                          <span>REGISTRY INQUIRY:</span>
                          <span className="text-[#556B3A]">RESERVATION SUMMARY</span>
                        </div>
                        <div className="flex justify-between">
                          <span>PRINT SELECTION:</span>
                          <span>{selectedPrint.title} ({selectedSize.name})</span>
                        </div>
                        <div className="flex justify-between">
                          <span>SUBSTRATE & MAT:</span>
                          <span>{selectedMaterial.name} + {selectedFrame.name}</span>
                        </div>
                      </div>

                      <p className="text-[10px] text-neutral-500 font-mono max-w-xs leading-relaxed">
                        A detailed configuration summary has been logged for your lookup.
                      </p>

                      <button
                        onClick={() => setSelectedPrint(null)}
                        className="py-2.5 px-6 rounded bg-[#556B3A] text-white hover:bg-[#647B45] font-mono text-[10px] uppercase tracking-widest transition-all cursor-pointer"
                      >
                        Return To Gallery
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
