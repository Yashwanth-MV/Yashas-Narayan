import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FeaturedIn from "./components/FeaturedIn";
import FeaturedCategories from "./components/FeaturedCategories";
import SignatureCollection from "./components/SignatureCollection";
import MyExpertise from "./components/MyExpertise";
import FeaturedStories from "./components/FeaturedStories";
import MyClients from "./components/MyClients";
import PrintHighlight from "./components/PrintHighlight";
import WhatsappCommunity from "./components/WhatsappCommunity";
import Contact from "./components/Contact";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";

// Dedicated Custom Pages
import AboutPage from "./components/AboutPage";
import PortfolioPage from "./components/PortfolioPage";
import PrintsPage from "./components/PrintsPage";
import PrintDetailPage from "./components/PrintDetailPage";
import PrivateGuidingPage from "./components/PrivateGuidingPage";
import JoinCommunityPage from "./components/JoinCommunityPage";
import PrivacyPolicy from "./components/PrivacyPolicy";

// Lucide Icon for scroll back top
import { ArrowUp } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [selectedPrintId, setSelectedPrintId] = useState<string | null>(null);
  const [portfolioFilter, setPortfolioFilter] = useState("All Work");
  const [showScrollTop, setShowScrollTop] = useState(false);

  // useEffect(() => {
  //   if (currentPage === "portfolio") {
  //     setPortfolioFilter("All Work");
  //   }
  // }, [currentPage]);
    
  useEffect(() => {
    document.title = "Yashas Narayan — Wildlife Photographer | Mysore, India";
    
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  // Helper to render pages based on navbar selection
  const renderCurrentPage = () => {
    switch (currentPage) {
      case "about":
        return <AboutPage setCurrentPage={setCurrentPage} />;
      case "portfolio":
        return (
          <PortfolioPage 
            selectedCategory={portfolioFilter} 
            setSelectedCategory={setPortfolioFilter} 
          />
        );
      case "prints":
        return <PrintsPage setCurrentPage={setCurrentPage} setSelectedPrintId={setSelectedPrintId} />;
      case "print-detail":
        if (!selectedPrintId) {
            // Fallback
            return <PrintsPage setCurrentPage={setCurrentPage} setSelectedPrintId={setSelectedPrintId} />;
        }
        return <PrintDetailPage printId={selectedPrintId} setCurrentPage={setCurrentPage} />;
      case "guiding-nagarhole":
        return <PrivateGuidingPage slug="nagarhole" setCurrentPage={setCurrentPage} />;
      case "guiding-black-panther":
        return <PrivateGuidingPage slug="black-panther" setCurrentPage={setCurrentPage} />;
      case "guiding-ranganthittu":
        return <PrivateGuidingPage slug="ranganthittu" setCurrentPage={setCurrentPage} />;
      case "contact":
        return <Contact />;
      case "join-community":
        return <JoinCommunityPage setCurrentPage={setCurrentPage} />;
      case "privacy":
        return <PrivacyPolicy setCurrentPage={setCurrentPage} />;
      case "home":
      default:
        return (
          <>
            {/* Section 1: Hero Cover section */}
            <Hero setCurrentPage={setCurrentPage} />
            
            {/* Featured In section */}
            <FeaturedIn />

            {/* Section 4: Split Photographer story & metrics intro - Meet the Photographer */}
            <MyExpertise setCurrentPage={setCurrentPage} />
            
            {/* Section 2: Large Portfolio Categories list */}
            <FeaturedCategories 
              setCurrentPage={setCurrentPage} 
              setPortfolioFilter={setPortfolioFilter} 
            />
            
            {/* Section 3: Signature 2-Column Masonry anthology */}
            <SignatureCollection />

            {/* Section 5: Editorial-style Wildlife stories diaries */}
            <FeaturedStories />

            {/* Section 6: Join Me In The Wild safaris & tours workshops */}
            <MyClients setCurrentPage={setCurrentPage} />

            {/* Section 7: Prints catalog highlights under standard frame setups */}
            <PrintHighlight setCurrentPage={setCurrentPage} setSelectedPrintId={setSelectedPrintId} />
            
            {/* Section 8: Whatsapp Community */}
            <WhatsappCommunity />
          </>
        );
    }
  };

  return (
    <div className="relative min-h-screen w-full bg-[#0D0F0E] text-[#F3F0E8] font-sans antialiased overflow-x-hidden selection:bg-[#556B3A] selection:text-[#0D0F0E]">
      
      {/* Background remains simple, flat, solid, and distraction-free */}

      {/* High-End Floating Navigation Engine */}
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} setPortfolioFilter={setPortfolioFilter} />

      {/* Main Container */}
      <main className="relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          >
            {renderCurrentPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Premium Footer Segment */}
      <Footer setCurrentPage={setCurrentPage} />

      {/* Fixed, Floating Back-To-Top icon button at right-bottom corner */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.82, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.82, y: 10 }}
            onClick={scrollToTop}
            className="fixed bottom-6 right-6 z-50 p-3.5 sm:p-4 rounded-full border border-[#556B3A]/30 bg-[#0D0F0E]/90 text-[#556B3A] hover:text-[#F3F0E8] hover:bg-[#556B3A] hover:border-[#556B3A] shadow-2xl transition-all duration-350 cursor-pointer group"
            title="Scroll to Top"
          >
            <ArrowUp className="w-5 h-5 transition-transform duration-350 group-hover:-translate-y-0.5" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
