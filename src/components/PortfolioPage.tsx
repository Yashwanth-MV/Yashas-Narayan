import { useState, useMemo, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  X, 
  ZoomIn, 
  Compass, 
  Camera, 
  Cpu, 
  MapPin, 
  Calendar, 
  Filter, 
  Layers, 
  BookOpen, 
  ArrowRight, 
  Heart, 
  CornerDownRight, 
  Globe, 
  Maximize2,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Info
} from "lucide-react";

interface WildlifePhoto {
  id: string;
  title: string;
  species: string;
  year: string;
  description: string;
  encounterStory: string;
  conservationNotes: string;
  technicalDetails: string;
  categories: string[];
  imageUrl: string;
  location: string;
  camera: string;
  lens: string;
  aperture: string;
  shutter: string;
  iso: string;
  region: string; // "India", "Africa", "Arctic", "South America", "Oceania"
  isFeatured?: boolean;
}

const PORTFOLIO_DATA: WildlifePhoto[] = [
  // Black Leopard
  {
    id: "black-leopard-1",
    title: "Black Leopard 1",
    species: "", year: "", description: "", encounterStory: "", conservationNotes: "", technicalDetails: "",
    categories: ["Black Leopard"],
    imageUrl: "/images/black-leopard-1.png",
    location: "", camera: "", lens: "", aperture: "", shutter: "", iso: "", region: ""
  },
  {
    id: "black-leopard-2",
    title: "Black Leopard 2",
    species: "", year: "", description: "", encounterStory: "", conservationNotes: "", technicalDetails: "",
    categories: ["Black Leopard"],
    imageUrl: "/images/black-leopard-2.png",
    location: "", camera: "", lens: "", aperture: "", shutter: "", iso: "", region: ""
  },
  {
    id: "black-leopard-3",
    title: "Black Leopard 3",
    species: "", year: "", description: "", encounterStory: "", conservationNotes: "", technicalDetails: "",
    categories: ["Black Leopard"],
    imageUrl: "/images/black-leopard-3.png",
    location: "", camera: "", lens: "", aperture: "", shutter: "", iso: "", region: ""
  },
  {
    id: "black-leopard-4",
    title: "Black Leopard 4",
    species: "", year: "", description: "", encounterStory: "", conservationNotes: "", technicalDetails: "",
    categories: ["Black Leopard"],
    imageUrl: "/images/black-leopard-4.png",
    location: "", camera: "", lens: "", aperture: "", shutter: "", iso: "", region: ""
  },
  {
    id: "black-leopard-5",
    title: "Black Leopard 5",
    species: "", year: "", description: "", encounterStory: "", conservationNotes: "", technicalDetails: "",
    categories: ["Black Leopard"],
    imageUrl: "/images/black-leopard-5.png",
    location: "", camera: "", lens: "", aperture: "", shutter: "", iso: "", region: ""
  },
  {
    id: "black-leopard-6",
    title: "Black Leopard 6",
    species: "", year: "", description: "", encounterStory: "", conservationNotes: "", technicalDetails: "",
    categories: ["Black Leopard"],
    imageUrl: "/images/black-leopard-6.png",
    location: "", camera: "", lens: "", aperture: "", shutter: "", iso: "", region: ""
  },
  {
    id: "black-leopard-7",
    title: "Black Leopard 7",
    species: "", year: "", description: "", encounterStory: "", conservationNotes: "", technicalDetails: "",
    categories: ["Black Leopard"],
    imageUrl: "/images/black-leopard-7.png",
    location: "", camera: "", lens: "", aperture: "", shutter: "", iso: "", region: ""
  },

  // Tiger
  {
    id: "tiger-1",
    title: "Tiger 1",
    species: "", year: "", description: "", encounterStory: "", conservationNotes: "", technicalDetails: "",
    categories: ["Tiger"],
    imageUrl: "/images/tiger-1.png",
    location: "", camera: "", lens: "", aperture: "", shutter: "", iso: "", region: ""
  },
  {
    id: "tiger-2",
    title: "Tiger 2",
    species: "", year: "", description: "", encounterStory: "", conservationNotes: "", technicalDetails: "",
    categories: ["Tiger"],
    imageUrl: "/images/tiger-2.png",
    location: "", camera: "", lens: "", aperture: "", shutter: "", iso: "", region: ""
  },
  {
    id: "tiger-3",
    title: "Tiger 3",
    species: "", year: "", description: "", encounterStory: "", conservationNotes: "", technicalDetails: "",
    categories: ["Tiger"],
    imageUrl: "/images/tiger-3.png",
    location: "", camera: "", lens: "", aperture: "", shutter: "", iso: "", region: ""
  },
  {
    id: "tiger-4",
    title: "Tiger 4",
    species: "", year: "", description: "", encounterStory: "", conservationNotes: "", technicalDetails: "",
    categories: ["Tiger"],
    imageUrl: "/images/tiger-4.png",
    location: "", camera: "", lens: "", aperture: "", shutter: "", iso: "", region: ""
  },
  {
    id: "tiger-5",
    title: "Tiger 5",
    species: "", year: "", description: "", encounterStory: "", conservationNotes: "", technicalDetails: "",
    categories: ["Tiger"],
    imageUrl: "/images/tiger-5.png",
    location: "", camera: "", lens: "", aperture: "", shutter: "", iso: "", region: ""
  },
  {
    id: "tiger-6",
    title: "Tiger 6",
    species: "", year: "", description: "", encounterStory: "", conservationNotes: "", technicalDetails: "",
    categories: ["Tiger"],
    imageUrl: "/images/tiger-6.png",
    location: "", camera: "", lens: "", aperture: "", shutter: "", iso: "", region: ""
  },
  {
    id: "tiger-7",
    title: "Tiger 7",
    species: "", year: "", description: "", encounterStory: "", conservationNotes: "", technicalDetails: "",
    categories: ["Tiger"],
    imageUrl: "/images/tiger-7.png",
    location: "", camera: "", lens: "", aperture: "", shutter: "", iso: "", region: ""
  },

  // Elephant
  {
    id: "elephant-1",
    title: "Elephant 1",
    species: "", year: "", description: "", encounterStory: "", conservationNotes: "", technicalDetails: "",
    categories: ["Elephant"],
    imageUrl: "/images/elephant-1.png",
    location: "", camera: "", lens: "", aperture: "", shutter: "", iso: "", region: ""
  },
  {
    id: "elephant-2",
    title: "Elephant 2",
    species: "", year: "", description: "", encounterStory: "", conservationNotes: "", technicalDetails: "",
    categories: ["Elephant"],
    imageUrl: "/images/elephant-2.png",
    location: "", camera: "", lens: "", aperture: "", shutter: "", iso: "", region: ""
  },
  {
    id: "elephant-3",
    title: "Elephant 3",
    species: "", year: "", description: "", encounterStory: "", conservationNotes: "", technicalDetails: "",
    categories: ["Elephant"],
    imageUrl: "/images/elephant-3.png",
    location: "", camera: "", lens: "", aperture: "", shutter: "", iso: "", region: ""
  },
  {
    id: "elephant-4",
    title: "Elephant 4",
    species: "", year: "", description: "", encounterStory: "", conservationNotes: "", technicalDetails: "",
    categories: ["Elephant"],
    imageUrl: "/images/elephant-4.png",
    location: "", camera: "", lens: "", aperture: "", shutter: "", iso: "", region: ""
  },
  {
    id: "elephant-5",
    title: "Elephant 5",
    species: "", year: "", description: "", encounterStory: "", conservationNotes: "", technicalDetails: "",
    categories: ["Elephant"],
    imageUrl: "/images/elephant-5.png",
    location: "", camera: "", lens: "", aperture: "", shutter: "", iso: "", region: ""
  },
  {
    id: "elephant-6",
    title: "Elephant 6",
    species: "", year: "", description: "", encounterStory: "", conservationNotes: "", technicalDetails: "",
    categories: ["Elephant"],
    imageUrl: "/images/elephant-6.png",
    location: "", camera: "", lens: "", aperture: "", shutter: "", iso: "", region: ""
  },
  {
    id: "elephant-7",
    title: "Elephant 7",
    species: "", year: "", description: "", encounterStory: "", conservationNotes: "", technicalDetails: "",
    categories: ["Elephant"],
    imageUrl: "/images/elephant-7.png",
    location: "", camera: "", lens: "", aperture: "", shutter: "", iso: "", region: ""
  },

  // Leopard
  {
    id: "leopard-1",
    title: "Leopard 1",
    species: "", year: "", description: "", encounterStory: "", conservationNotes: "", technicalDetails: "",
    categories: ["Leopard"],
    imageUrl: "/images/leopard-1.png",
    location: "", camera: "", lens: "", aperture: "", shutter: "", iso: "", region: ""
  },
  {
    id: "leopard-2",
    title: "Leopard 2",
    species: "", year: "", description: "", encounterStory: "", conservationNotes: "", technicalDetails: "",
    categories: ["Leopard"],
    imageUrl: "/images/leopard-2.png",
    location: "", camera: "", lens: "", aperture: "", shutter: "", iso: "", region: ""
  },
  {
    id: "leopard-3",
    title: "Leopard 3",
    species: "", year: "", description: "", encounterStory: "", conservationNotes: "", technicalDetails: "",
    categories: ["Leopard"],
    imageUrl: "/images/leopard-3.png",
    location: "", camera: "", lens: "", aperture: "", shutter: "", iso: "", region: ""
  },
  {
    id: "leopard-4",
    title: "Leopard 4",
    species: "", year: "", description: "", encounterStory: "", conservationNotes: "", technicalDetails: "",
    categories: ["Leopard"],
    imageUrl: "/images/leopard-4.png",
    location: "", camera: "", lens: "", aperture: "", shutter: "", iso: "", region: ""
  },
  {
    id: "leopard-5",
    title: "Leopard 5",
    species: "", year: "", description: "", encounterStory: "", conservationNotes: "", technicalDetails: "",
    categories: ["Leopard"],
    imageUrl: "/images/leopard-5.png",
    location: "", camera: "", lens: "", aperture: "", shutter: "", iso: "", region: ""
  },
  {
    id: "leopard-6",
    title: "Leopard 6",
    species: "", year: "", description: "", encounterStory: "", conservationNotes: "", technicalDetails: "",
    categories: ["Leopard"],
    imageUrl: "/images/leopard-6.png",
    location: "", camera: "", lens: "", aperture: "", shutter: "", iso: "", region: ""
  },
  {
    id: "leopard-7",
    title: "Leopard 7",
    species: "", year: "", description: "", encounterStory: "", conservationNotes: "", technicalDetails: "",
    categories: ["Leopard"],
    imageUrl: "/images/leopard-7.png",
    location: "", camera: "", lens: "", aperture: "", shutter: "", iso: "", region: ""
  },

  // Birds
  {
    id: "bird-1",
    title: "Bird 1",
    species: "", year: "", description: "", encounterStory: "", conservationNotes: "", technicalDetails: "",
    categories: ["Birds"],
    imageUrl: "/images/bird-1.png",
    location: "", camera: "", lens: "", aperture: "", shutter: "", iso: "", region: ""
  },
  {
    id: "bird-2",
    title: "Bird 2",
    species: "", year: "", description: "", encounterStory: "", conservationNotes: "", technicalDetails: "",
    categories: ["Birds"],
    imageUrl: "/images/bird-2.png",
    location: "", camera: "", lens: "", aperture: "", shutter: "", iso: "", region: ""
  },
  {
    id: "bird-3",
    title: "Bird 3",
    species: "", year: "", description: "", encounterStory: "", conservationNotes: "", technicalDetails: "",
    categories: ["Birds"],
    imageUrl: "/images/bird-3.png",
    location: "", camera: "", lens: "", aperture: "", shutter: "", iso: "", region: ""
  },
  {
    id: "bird-4",
    title: "Bird 4",
    species: "", year: "", description: "", encounterStory: "", conservationNotes: "", technicalDetails: "",
    categories: ["Birds"],
    imageUrl: "/images/bird-4.png",
    location: "", camera: "", lens: "", aperture: "", shutter: "", iso: "", region: ""
  },
  {
    id: "bird-5",
    title: "Bird 5",
    species: "", year: "", description: "", encounterStory: "", conservationNotes: "", technicalDetails: "",
    categories: ["Birds"],
    imageUrl: "/images/bird-5.png",
    location: "", camera: "", lens: "", aperture: "", shutter: "", iso: "", region: ""
  },
  {
    id: "bird-6",
    title: "Bird 6",
    species: "", year: "", description: "", encounterStory: "", conservationNotes: "", technicalDetails: "",
    categories: ["Birds"],
    imageUrl: "/images/bird-6.png",
    location: "", camera: "", lens: "", aperture: "", shutter: "", iso: "", region: ""
  },
  {
    id: "bird-7",
    title: "Bird 7",
    species: "", year: "", description: "", encounterStory: "", conservationNotes: "", technicalDetails: "",
    categories: ["Birds"],
    imageUrl: "/images/bird-7.png",
    location: "", camera: "", lens: "", aperture: "", shutter: "", iso: "", region: ""
  }
];

const CATEGORIES = [
  "All Work",
  "Black Leopard",
  "Tiger",
  "Elephant",
  "Leopard",
  "Birds"
];

const COLLECTIONS = [
  {
    id: "big-cats",
    title: "The Big Cats Collection",
    desc: "Uncompromising portraits of the world's apex feline predators—tigers, leopards, and lions—captured in natural shadows.",
    imageCount: "4 Editorial Prints",
    coverUrl: "/images/black-leopard-1.png",
    filterTag: "Big Cats"
  },
  {
    id: "birds-prey",
    title: "Birds of Prey Collection",
    desc: "Exceptional raptors and aerial hunters caught in sharp focus as they maneuver high winds and dense canopies.",
    imageCount: "2 Elite Expansions",
    coverUrl: "/images/bird-1.png",
    filterTag: "Birds"
  },
  {
    id: "ocean-giants",
    title: "Ocean Giants Collection",
    desc: "A look into deep blue waters, featuring humpback whales and marine species navigating vast, fragile oceans.",
    imageCount: "1 Archival Capture",
    coverUrl: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=800&auto=format&fit=crop",
    filterTag: "Marine Life"
  }
];

const REGIONS = [
  { name: "India", speciesCount: "5 Masterpieces", imageUrl: "/images/tiger-1.png" },
  { name: "Africa", speciesCount: "2 Majestic Plates", imageUrl: "https://images.unsplash.com/photo-1614027164847-1b2809eb7b9b?q=80&w=800&auto=format&fit=crop" },
  { name: "Arctic", speciesCount: "1 Frozen Print", imageUrl: "https://images.unsplash.com/photo-1589656966895-2f33e7653819?q=80&w=800&auto=format&fit=crop" },
  { name: "South America", speciesCount: "1 River Archive", imageUrl: "https://images.unsplash.com/photo-1517849845537-4d257902454a?q=80&w=800&auto=format&fit=crop" },
  { name: "Oceania", speciesCount: "1 Deep plate", imageUrl: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=800&auto=format&fit=crop" }
];

const ICONIC_STORIES = [
  {
    id: "black-leopard",
    title: "The Phantom of Kabini",
    desc: "How I spent 8 winter-monsoon months tracking an elusive, dark shadow that rarely emerges in full light.",
    longStory: "Tracking the melanistic leopard requires learning to read the forest's language. You look for alarm calls from langurs, the scent of fresh kills high up in branches, and claw marks left on teak bark. This image represents over 240 hours of sitting on wet dirt tracks, often in driving rain, waiting for a single shadow to emerge.",
    imageUrl: "/images/black-leopard-1.png",
    location: "Kabini Forest, Karnataka"
  },
  {
    id: "snow-leopard",
    title: "The Ghost of High Altitudes",
    desc: "A freezing expedition at 4,000 meters in Spiti Valley, capturing a predator perfectly adapted to limestone rocks.",
    longStory: "At -24°C, your camera batteries can drain completely in twenty minutes, and even breathing feels like a task. In Spiti Valley, snow leopards survive on steep rocky cliffs, hunting blue sheep. For five days, my local team and I scanned the horizon with scopes. Finding this cat was a lesson in humility; he had likely been watching us the entire time before he finally walked out onto the snowy ridge.",
    imageUrl: "/images/leopard-1.png",
    location: "Kibber Wildlife Sanctuary, Spiti"
  },
  {
    id: "lion-serengeti",
    title: "The Golden Song of the Serengeti",
    desc: "Waiting out freezing grasslands until the veteran king roar raised steam in the morning backlight.",
    longStory: "We spotted this patriarch early in the morning when the plains were still quiet. As the Sun crossed the horizon, he stood up on a low hill. In the cold morning air, every roar sent a thick column of steam into the warm backlight. This shot captures that raw energy, with the sound waves almost visible in the air.",
    imageUrl: "https://images.unsplash.com/photo-1614027164847-1b2809eb7b9b?q=80&w=800&auto=format&fit=crop",
    location: "Serengeti grasslands, Tanzania"
  }
];

interface PortfolioPageProps {
  selectedCategory?: string;
  setSelectedCategory?: (category: string) => void;
}

export default function PortfolioPage({ selectedCategory: extCategory, setSelectedCategory: setExtCategory }: PortfolioPageProps) {
  const [localCategory, setLocalCategory] = useState("All Work");
  const selectedCategory = extCategory !== undefined ? extCategory : localCategory;
  const setSelectedCategory = setExtCategory !== undefined ? setExtCategory : setLocalCategory;

  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);
  const [expandedStoryId, setExpandedStoryId] = useState<string | null>(null);

  const galleryRef = useRef<HTMLDivElement>(null);

  const handleCategorySelect = (category: string) => {
    setSelectedRegion(null);
    setSelectedCategory(category);
  };

  const handleRegionSelect = (region: string) => {
    setSelectedRegion(region);
    setSelectedCategory("All Work");
    if (galleryRef.current) {
      galleryRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const shuffledPhotos = useMemo(() => {
    return [...PORTFOLIO_DATA].sort(() => Math.random() - 0.5);
  }, []);

  const filteredPhotos = useMemo(() => {
    let photos = PORTFOLIO_DATA;
    if (selectedRegion) {
      photos = photos.filter(p => p.region.toLowerCase() === selectedRegion.toLowerCase());
    } else if (selectedCategory === "All Work" || selectedCategory === "All") {
      photos = shuffledPhotos;
    } else {
      photos = photos.filter(photo => photo.categories.includes(selectedCategory));
    }
    return photos;
  }, [selectedCategory, selectedRegion, shuffledPhotos]);

  useEffect(() => {
    if (selectedCategory !== "All Work") {
      setTimeout(() => {
        galleryRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 500);
    }
  }, [selectedCategory]);

  const activePhoto = activePhotoIndex !== null ? filteredPhotos[activePhotoIndex] : null;

  const handleNextPhoto = () => {
    if (activePhotoIndex !== null) {
      const nextIdx = (activePhotoIndex + 1) % filteredPhotos.length;
      setActivePhotoIndex(nextIdx);
    }
  };

  const handlePrevPhoto = () => {
    if (activePhotoIndex !== null) {
      const prevIdx = (activePhotoIndex - 1 + filteredPhotos.length) % filteredPhotos.length;
      setActivePhotoIndex(prevIdx);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activePhotoIndex === null) return;
      if (e.key === "ArrowRight") {
        handleNextPhoto();
      } else if (e.key === "ArrowLeft") {
        handlePrevPhoto();
      } else if (e.key === "Escape") {
        setActivePhotoIndex(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activePhotoIndex, filteredPhotos.length]);

  // We can select featured photos for the top premium editorial portfolio layout
  const signaturePhotos = useMemo(() => {
    return PORTFOLIO_DATA.filter(p => p.isFeatured);
  }, []);

  return (
    <div className="bg-[#0D0F0E] text-[#F3F0E8] selection:bg-[#556B3A]/30 overflow-hidden font-sans">
        {/* ================= SECTION 1: PORTFOLIO HERO SECTION ================= */}
      <section className="relative w-full h-[100vh] min-h-[640px] flex items-stretch p-6 pb-16 sm:p-12 sm:pb-20 md:p-16 md:pb-24 pt-28 sm:pt-36 md:pt-40 overflow-hidden bg-black">
        <div className="absolute inset-0">
          {/* Background image: majestic polar bear or snow leopard */}
          <img
            src="/images/black-leopard-7.png"
            alt="Pristine Wildlife Backdrop"
            className="w-full h-full object-cover opacity-80 transition-opacity duration-500"
            style={{ objectPosition: "85% 10%" }}
            referrerPolicy="no-referrer"
          />
          {/* Slightly increased dark luxury overlays for balanced image depth & background contrast */}
          <div className="absolute inset-0 bg-gradient-to-t from-[transparent] via-black/20 to-[#0D0F0E]/75" />
          {/* Extremely smooth fade at the bottom to blend seamlessly into the grid section, removing any sharp lines */}
          <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-[#0D0F0E] via-[#0D0F0E]/90 to-transparent pointer-events-none" />
        </div>

        <div className="relative z-10 w-full max-w-[1400px] mx-auto flex flex-col justify-between py-6 sm:py-10">
          
          {/* Top-Left Content */}
          <div className="text-left max-w-2xl mt-4">
            <motion.h1
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-serif font-light text-5xl sm:text-7xl md:text-8xl lg:text-9xl uppercase tracking-tighter leading-none"
            >
              Signature <span className="text-white">Wilds</span>
            </motion.h1>
          </div>

          {/* Bottom Row Content: description text on bottom left, stats on bottom right */}
          <div className="w-full flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8 mt-auto">
            
            {/* Bottom-Left Description */}
            <div className="text-left max-w-xl">
              <motion.div
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="font-serif italic text-base sm:text-lg md:text-xl text-[#F3F0E8] leading-relaxed drop-shadow-[0_4px_10px_rgba(0,0,0,0.8)] relative"
              >
                <span className="relative z-10">
                  A curated archive of expeditions across remote wilderness regions—from the damp teak forests of Kabini to the frozen peaks of Spiti.
                </span>
                <div className="absolute -inset-6 bg-black/5 blur-3xl rounded-[40px] -z-0 pointer-events-none" />
              </motion.div>
            </div>

            {/* Bottom-Right Stats Content */}
            <div className="w-full lg:w-auto shrink-0">
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.4 }}
                className="grid grid-cols-2 sm:grid-cols-4 gap-x-8 sm:gap-x-12 gap-y-6"
              >
                <div className="text-left">
                  <span className="font-serif font-light text-3xl sm:text-4xl text-white block leading-none">500+</span>
                  <span className="font-mono text-[9px] uppercase tracking-wider text-[#B4B4AE]/70 block mt-2">Images Archived</span>
                </div>
                <div className="text-left">
                  <span className="font-serif font-light text-3xl sm:text-4xl text-white block leading-none">40</span>
                  <span className="font-mono text-[9px] uppercase tracking-wider text-[#B4B4AE]/70 block mt-2">Countries Explored</span>
                </div>
                <div className="text-left">
                  <span className="font-serif font-light text-3xl sm:text-4xl text-white block leading-none">25 Years</span>
                  <span className="font-mono text-[9px] uppercase tracking-wider text-[#B4B4AE]/70 block mt-2">In The Field</span>
                </div>
                <div className="text-left">
                  <span className="font-serif font-light text-3xl sm:text-4xl text-white block leading-none">100+</span>
                  <span className="font-mono text-[9px] uppercase tracking-wider text-[#B4B4AE]/70 block mt-2">Species Guarded</span>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SECTION 2: STICKY CATEGORY NAVIGATION ================= */}
      <div className="sticky top-16 sm:top-20 z-40 w-full bg-[#0D0F0E]/90 backdrop-blur-md border-b border-white/5 py-4">
        <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center space-x-2 text-[#556B3A] shrink-0">
            <Filter className="w-4 h-4" />
            <span className="font-mono text-[9px] uppercase tracking-widest sm:inline">Filter Work</span>
          </div>

          {/* Categories Grid */}
          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat && !selectedRegion;
              return (
                <button
                  key={cat}
                  onClick={() => handleCategorySelect(cat)}
                  className={`py-1.5 px-6 rounded-full text-[10px] font-mono uppercase tracking-[0.2em] transition-all duration-300 cursor-pointer border whitespace-nowrap ${
                    isActive 
                      ? "border-[#556B3A] text-white bg-[#556B3A] font-bold shadow-lg shadow-[#556B3A]/20 scale-105" 
                      : "border-white/5 bg-neutral-900/40 text-[#B4B4AE] hover:text-[#556B3A] hover:border-[#556B3A]/20"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ================= SECTION 3: SIGNATURE COLLECTION GALLERY ================= */}
      <section ref={galleryRef} className="relative py-24 bg-[#0D0F0E]">
        <div className="w-full max-w-[1500px] mx-auto px-4 sm:px-6 md:px-8">
          


          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            <AnimatePresence mode="popLayout">
              {filteredPhotos.map((photo, i) => (
                <motion.div
                  key={photo.id}
                  layoutId={photo.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                  onClick={() => {
                    const idx = filteredPhotos.findIndex(p => p.id === photo.id);
                    if (idx !== -1) {
                      setActivePhotoIndex(idx);
                    }
                  }}
                  className="group relative aspect-square cursor-pointer overflow-hidden rounded-xl border border-white/5 bg-neutral-900/10 hover:border-[#556B3A]/30 transition-all duration-300 shadow-xl"
                >
                  <img
                    src={photo.imageUrl}
                    alt={`${photo.title} - Wildlife photography by Yashas Narayan capturing apex predators in ${photo.location || 'their natural habitat'}.`}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  
                  {/* Micro-zoom-indicator elegant hover icon */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="p-3 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-white transform scale-90 group-hover:scale-100 transition-transform duration-300">
                      <ZoomIn className="w-5 h-5 text-[#556B3A]" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>



        </div>
      </section>



      {/* ================= LIGHTBOX IMAGE EXPERIENCE MODAL (Cycling Active) ================= */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-black/95 p-4 sm:p-8 backdrop-blur-xl"
            onClick={() => setActivePhotoIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Wildlife Photography Showcase"
          >
            {/* Top Toolbar / Close segment */}
            <div className="absolute top-4 right-4 sm:top-6 sm:right-6 z-[70] flex items-center space-x-4">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setActivePhotoIndex(null);
                }}
                className="p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-all border border-white/10 cursor-pointer"
                aria-label="Close Lightbox"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Central Pure Image Viewing Container */}
            <motion.div
              initial={{ scale: 0.95, y: 10 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 10 }}
              transition={{ type: "spring", damping: 25 }}
              className="relative w-full max-w-5xl h-[85vh] sm:h-[80vh] flex flex-col justify-center items-center z-10"
            >
              <img
                src={activePhoto.imageUrl}
                alt={activePhoto.title}
                referrerPolicy="no-referrer"
                className="max-w-full max-h-[75vh] sm:max-h-[80vh] object-contain rounded-xl select-none shadow-2xl cursor-default"
                onClick={(e) => e.stopPropagation()}
              />

              {/* Mobile navigation below the image */}
              <div className="mt-8 flex sm:hidden items-center justify-center space-x-8 z-[70]" onClick={(e) => e.stopPropagation()}>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handlePrevPhoto();
                  }}
                  className="p-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/10 cursor-pointer transition-all active:scale-95"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setActivePhotoIndex(null);
                  }}
                  className="p-3.5 rounded-full bg-[#556B3A]/20 hover:bg-[#556B3A]/40 text-[#556B3A] border border-[#556B3A]/30 cursor-pointer transition-all active:scale-95"
                  aria-label="Close"
                >
                  <X className="w-6 h-6" />
                </button>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleNextPhoto();
                  }}
                  className="p-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/10 cursor-pointer transition-all active:scale-95"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>
            </motion.div>

            {/* Big floating left/right navigation controls (Desktop only) */}
            <div className="hidden sm:block">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handlePrevPhoto();
                }}
                className="absolute left-8 top-1/2 -translate-y-1/2 p-4 rounded-full bg-black/40 hover:bg-[#556B3A] text-white border border-white/5 cursor-pointer transition-all hover:scale-110 active:scale-95 z-[70] backdrop-blur-sm"
                title="Previous (Left Arrow)"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleNextPhoto();
                }}
                className="absolute right-8 top-1/2 -translate-y-1/2 p-4 rounded-full bg-black/40 hover:bg-[#556B3A] text-white border border-white/5 cursor-pointer transition-all hover:scale-110 active:scale-95 z-[70] backdrop-blur-sm"
                title="Next (Right Arrow)"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
