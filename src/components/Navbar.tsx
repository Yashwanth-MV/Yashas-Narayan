import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ArrowUpRight, ChevronDown, Compass } from "lucide-react";

interface NavbarProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
  setPortfolioFilter: (filter: string) => void;
}

export default function Navbar({ currentPage, setCurrentPage, setPortfolioFilter }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [guidingOpen, setGuidingOpen] = useState(false);
  const [mobileGuidingOpen, setMobileGuidingOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navigateToPage = (pageId: string) => {
    setIsOpen(false);
    setGuidingOpen(false);
    if (pageId === "portfolio") {
      setPortfolioFilter("All Work");
    }
    setCurrentPage(pageId);
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  const handleRequestExpedition = () => {
    setIsOpen(false);
    setGuidingOpen(false);
    
    if (currentPage === "home") {
      const element = document.getElementById("expeditions");
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      setCurrentPage("home");
      // Add a small delay to ensure the page renders before we transition and scroll
      setTimeout(() => {
        const element = document.getElementById("expeditions");
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 150);
    }
  };

  const privateGuidingOptions = [
    { name: "Nagarhole", slug: "guiding-nagarhole" },
    { name: "Black Panther Expedition", slug: "guiding-black-panther" },
    { name: "Ranganthittu Bird Sanctuary", slug: "guiding-ranganthittu" }
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 transition-all duration-300">
      {/* Navigation Header */}
      
      <div 
        className={`mx-auto transition-all duration-500 mt-10 px-4 sm:px-6 w-full max-w-[1250px]`}
      >
        <div 
          className={`flex items-center justify-between h-14 sm:h-16 px-6 sm:px-8 rounded-full border border-white/10 backdrop-blur-md shadow-2xl bg-[#0D0F0E]/40 transition-all duration-300`}
        >
          {/* Brand Logo */}
          <div 
            className="flex items-center space-x-3 cursor-pointer group" 
            onClick={() => navigateToPage("home")}
          >
            <div className="w-8 h-8 rounded-full bg-white border border-[#556B3A]/30 overflow-hidden flex items-center justify-center p-1 shrink-0 transition-all duration-300 group-hover:scale-105 group-hover:border-[#556B3A]/50 shadow-inner">
              <img 
                src="/images/logo.png" 
                alt="Yashas Narayan Logo" 
                className="w-full h-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
            <span className="font-serif font-light text-lg sm:text-xl uppercase tracking-[0.18em] text-[#F3F0E8] group-hover:text-[#556B3A] transition-colors">
              Yashas Narayan
            </span>
          </div>

          {/* Desktop Navigation Link Deck */}
          <nav className="hidden lg:flex items-center space-x-8">
            <button
              onClick={() => navigateToPage("portfolio")}
              className={`font-sans text-[10px] font-semibold uppercase tracking-widest transition-colors cursor-pointer ${
                currentPage === "portfolio" ? "text-[#556B3A]" : "text-[#F3F0E8]/75 hover:text-[#556B3A]"
              }`}
            >
              Portfolio
            </button>

            {/* Dropdown containing Nagarhole, Black Panther, Ranganthittu */}
            <div 
              className="relative"
              onMouseEnter={() => setGuidingOpen(true)}
              onMouseLeave={() => setGuidingOpen(false)}
            >
              <button
                className={`font-sans text-[10px] font-semibold uppercase tracking-widest flex items-center space-x-1.5 transition-colors cursor-pointer py-2 ${
                  currentPage.startsWith("guiding-") ? "text-[#556B3A]" : "text-[#F3F0E8]/75 hover:text-[#556B3A]"
                }`}
              >
                <span>Private Guiding</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-350 ${guidingOpen ? "rotate-180 text-[#556B3A]" : ""}`} />
              </button>

              {/* Styled Dropdown Panel list */}
              <AnimatePresence>
                {guidingOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.98 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-0 w-64 bg-[#141617] border border-[#556B3A]/15 rounded-2xl p-2.5 shadow-2xl mt-1 space-y-1 block"
                  >
                    {privateGuidingOptions.map((opt) => (
                      <button
                        key={opt.slug}
                        onClick={() => navigateToPage(opt.slug)}
                        className={`w-full text-left font-sans text-[10px] font-medium uppercase tracking-widest py-3 px-4 rounded-xl transition-all cursor-pointer block ${
                          currentPage === opt.slug
                            ? "bg-[#556B3A] text-[#F3F0E8] font-bold"
                            : "text-[#F3F0E8]/70 hover:text-[#556B3A] hover:bg-[#556B3A]/10"
                        }`}
                      >
                        {opt.name}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              onClick={() => navigateToPage("prints")}
              className={`font-sans text-[10px] font-semibold uppercase tracking-widest transition-colors cursor-pointer ${
                currentPage === "prints" ? "text-[#556B3A]" : "text-[#F3F0E8]/75 hover:text-[#556B3A]"
              }`}
            >
              Prints
            </button>

            <button
              onClick={() => navigateToPage("about")}
              className={`font-sans text-[10px] font-semibold uppercase tracking-widest transition-colors cursor-pointer ${
                currentPage === "about" ? "text-[#556B3A]" : "text-[#F3F0E8]/75 hover:text-[#556B3A]"
              }`}
            >
              About
            </button>

            <button
              onClick={() => navigateToPage("contact")}
              className={`font-sans text-[10px] font-semibold uppercase tracking-widest transition-colors cursor-pointer ${
                currentPage === "contact" ? "text-[#556B3A]" : "text-[#F3F0E8]/75 hover:text-[#556B3A]"
              }`}
            >
              Contact
            </button>
          </nav>

          {/* Quick CTA Action button */}
          <div className="hidden lg:flex items-center">
            <button 
              onClick={handleRequestExpedition}
              className="group flex items-center space-x-2 py-2.5 px-6 rounded-full border border-[#556B3A] bg-[#556B3A] text-[#F3F0E8] hover:bg-[#647B45] hover:border-[#647B45] font-sans font-medium text-[10px] uppercase tracking-widest transition-all duration-300 cursor-pointer shadow-sm"
            >
              <span>Request an Expedition</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>

          {/* Mobile Menu Action trigger */}
          <div className="flex lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-[#F3F0E8]/80 hover:text-[#F3F0E8] p-1.5 cursor-pointer rounded-full hover:bg-neutral-900"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden absolute top-[calc(100%+8px)] left-4 right-4 z-40"
          >
            <div className="rounded-2xl border border-[#556B3A]/15 bg-[#0D0F0E] shadow-2xl backdrop-blur-2xl px-6 py-6 flex flex-col space-y-4">
              <button
                onClick={() => navigateToPage("portfolio")}
                className="w-full text-left font-sans text-xs font-semibold uppercase tracking-widest text-[#F3F0E8]/80 hover:text-[#556B3A] py-2 border-b border-white/5 cursor-pointer"
              >
                Portfolio
              </button>
              
              {/* Private guiding submenu headers */}
              <div className="py-2 border-b border-white/5 space-y-2">
                <button
                  onClick={() => setMobileGuidingOpen(!mobileGuidingOpen)}
                  className="w-full flex items-center justify-between text-left font-sans text-xs font-semibold uppercase tracking-widest text-[#F3F0E8]/80 hover:text-[#556B3A] cursor-pointer"
                >
                  <span>Private Guiding</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${mobileGuidingOpen ? "rotate-180 text-[#556B3A]" : ""}`} />
                </button>
                <AnimatePresence>
                  {mobileGuidingOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="pl-4 pt-1 space-y-2 pb-1">
                        <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-[#F3F0E8]/40 block mb-2">
                          Locations
                        </span>
                        {privateGuidingOptions.map((opt) => (
                          <button
                            key={opt.slug}
                            onClick={() => navigateToPage(opt.slug)}
                            className="w-full text-left font-sans text-xs uppercase tracking-widest text-[#F3F0E8]/60 hover:text-[#556B3A] py-1 cursor-pointer block"
                          >
                            {opt.name}
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <button
                onClick={() => navigateToPage("prints")}
                className="w-full text-left font-sans text-xs font-semibold uppercase tracking-widest text-[#F3F0E8]/80 hover:text-[#556B3A] py-2 border-b border-white/5 cursor-pointer"
              >
                Prints
              </button>
              <button
                onClick={() => navigateToPage("about")}
                className="w-full text-left font-sans text-xs font-semibold uppercase tracking-widest text-[#F3F0E8]/80 hover:text-[#556B3A] py-2 border-b border-white/5 cursor-pointer"
              >
                About
              </button>
              <button
                onClick={() => navigateToPage("contact")}
                className="w-full text-left font-sans text-xs font-semibold uppercase tracking-widest text-[#F3F0E8]/80 hover:text-[#556B3A] py-2 border-b border-white/5 cursor-pointer"
              >
                Contact
              </button>
              
              <button
                onClick={handleRequestExpedition}
                className="group flex items-center justify-between w-full py-3.5 px-6 rounded-full border border-[#556B3A] bg-[#556B3A] text-[#F3F0E8] font-sans font-semibold text-xs uppercase tracking-widest transition-all cursor-pointer"
              >
                <span>Request an Expedition</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
