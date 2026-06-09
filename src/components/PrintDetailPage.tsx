import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  CheckCircle2, 
  ArrowRight,
  Info,
  Sparkles,
  X,
} from "lucide-react";
import { CATALOG_PRINTS, SIZES, MATERIALS } from "../data/prints";
import { FineArtPrint } from "../types";

export default function PrintDetailPage({ printId, setCurrentPage }: { printId: string, setCurrentPage: (page: string) => void }) {
  const [selectedSize, setSelectedSize] = useState(SIZES[0]);
  const [selectedMaterial, setSelectedMaterial] = useState(MATERIALS[0]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [number, setNumber] = useState("");
  const [quantity, setQuantity] = useState(1);

  const [formErrors, setFormErrors] = useState<{ name?: string; email?: string; number?: string }>({});
  const [orderSubmitted, setOrderSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedName, setSubmittedName] = useState("");

  const [showSizeGuide, setShowSizeGuide] = useState(false);

  const selectedPrint = useMemo(() => CATALOG_PRINTS.find(p => p.id === printId), [printId]);

  const totalCalculatedPrice = useMemo(() => {
    if (!selectedPrint) return 0;
    return selectedPrint.basePrice + selectedSize.priceModifier;
  }, [selectedPrint, selectedSize]);

  const validateForm = () => {
    const errors: { name?: string; email?: string; number?: string } = {};
    if (!name.trim()) errors.name = "Guest name is required.";
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Invalid email.";
    if (!number.trim()) errors.number = "Contact number is required.";
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleOrderSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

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
        // Clear only customer fields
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

  if (!selectedPrint) return <div className="text-white py-32 text-center">Print not found</div>;

  return (
    <div className="pt-32 pb-36 bg-[#0D0F0E] text-[#F3F0E8] min-h-screen px-4">
      <div className="max-w-[1000px] mx-auto rounded-3xl bg-[#141617] overflow-hidden shadow-2xl flex flex-col md:flex-row min-h-[600px] relative">
        {/* Floating Close Button */}
        <button 
          onClick={() => setCurrentPage("prints")} 
          className="absolute top-4 right-4 z-50 p-2 rounded-full bg-[#141617]/85 border border-[#F3F0E8]/10 text-[#F3F0E8]/70 hover:text-white hover:bg-[#556B3A] hover:border-[#556B3A] transition-all cursor-pointer shadow-lg"
          aria-label="Close"
          id="close-print-detail-btn"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="w-full md:w-1/2 p-6 sm:p-8 bg-[#141617] border-b md:border-b-0 md:border-r border-white/10 flex flex-col justify-between">
            <div>
              <button 
                onClick={() => setCurrentPage("prints")} 
                className="text-[10px] uppercase font-mono tracking-widest text-[#556B3A] border border-[#556B3A]/20 px-3 py-1 rounded-full mb-6 hover:bg-[#556B3A]/10 transition-colors inline-flex items-center gap-1.5"
                id="back-to-collections-btn"
              >
                <X className="w-3 h-3" /> Close & Back to collections
              </button>
              <div className="relative w-full border-[10px] border-white shadow-2xl p-2 bg-white">
                 <img src={selectedPrint.imageUrl} alt={selectedPrint.title} className="w-full aspect-[4/3] object-cover" />
              </div>
              <h3 className="text-2xl mt-6 font-serif font-light uppercase tracking-widest">{selectedPrint.title}</h3>
              <p className="text-[9px] font-mono text-[#556B3A] uppercase mt-1">{selectedPrint.species}</p>
              <p className="text-xs font-light mt-4 text-[#F3F0E8]/75">{selectedPrint.description}</p>
            </div>
            

        </div>
        
        <div className="w-full md:w-1/2 p-6 sm:p-8 bg-[#0D0F0E] text-[#F3F0E8] overflow-y-auto">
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
                            
                            <AnimatePresence>
                              {showSizeGuide && (
                                <motion.div
                                  initial={{ opacity: 0, scale: 0.95, y: -10 }}
                                  animate={{ opacity: 1, scale: 1, y: 0 }}
                                  exit={{ opacity: 0, scale: 0.95, y: -10 }}
                                  className="absolute right-0 top-full mt-3 w-[260px] p-5 bg-[#141617] border border-white/10 rounded-2xl shadow-xl z-50 text-left font-mono text-[9px] uppercase tracking-wider text-[#F3F0E8] space-y-2.5"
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
                                    <div className="flex justify-between font-bold">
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

                      <form onSubmit={handleOrderSubmit} className="space-y-4 pt-4 text-left">
                        <div className="flex items-center gap-1.5 border-b border-white/10 pb-2.5">
                           <h4 className="font-serif text-sm uppercase tracking-wider text-[#F3F0E8] font-bold">
                             RESERVE THIS EDITION
                           </h4>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                        </div>

                        {submitError && (
                          <div className="text-red-500 font-sans text-xs bg-red-500/10 border border-red-500/20 py-2 px-4 rounded-lg text-center">
                            {submitError}
                          </div>
                        )}

                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className={`w-full group font-mono text-[11px] font-bold uppercase tracking-widest py-4 bg-[#556B3A] hover:bg-[#647B45] hover:border-[#647B45] text-white transition-all cursor-pointer text-center duration-300 flex items-center justify-center gap-2 mt-4 rounded-lg ${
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

                      <button
                        onClick={() => setCurrentPage("prints")}
                        className="py-2.5 px-6 rounded bg-[#556B3A] text-white hover:bg-[#647B45] font-mono text-[10px] uppercase tracking-widest transition-all cursor-pointer"
                      >
                        Return To Gallery
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
