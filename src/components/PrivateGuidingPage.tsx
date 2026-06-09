import React, { useState, FormEvent, useMemo, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ChevronLeft, ChevronRight, Check, Calendar, Users, Star, ArrowRight, ShieldCheck, Camera, Coffee, Car, Compass, ArrowUpRight } from "lucide-react";

interface GuidingContent {
  title1: string; // E.g. "THE TIGER TERRITORY"
  title2: string; // E.g. "NAGARHOLE"
  description: string;
  descriptionPara2?: string;
  mainImageUrl: string;
  formImageUrl: string;
  location: string;
  itinerary: string[];
  pricing: {
    tier1: string;
    tier2: string;
    duration: string;
    inclusions: string[];
  };
}

const GUIDING_DATA: Record<string, GuidingContent> = {
  nagarhole: {
    title1: "THE NAGARHOLE EXPERIENCE",
    title2: "NAGARHOLE",
    description: "Fourteen years documenting one of the world's rarest predators through photography, conservation, and immersive wilderness expeditions.",
    descriptionPara2: "Yashas Narayan is a wildlife photographer, naturalist, and expedition leader based in Mysuru, Karnataka. For over fourteen years, he has documented South India's most iconic wildlife, developing a reputation for exceptional fieldcraft and intimate knowledge of tiger and leopard behavior. His work bridges photography, conservation, and immersive wilderness experiences.",
    mainImageUrl: "/images/nagarhole-banner.png",
    formImageUrl: "/images/leopard-4.png",
    location: "NAGARHOLE NATIONAL PARK",
    itinerary: [
      "Private expeditions led by Yashas Narayan",
      "Strategic dual-daily woodland treks and tracking sessions",
      "Premier luxury lodge accommodations adjacent to park access",
      "PHOTOGRAPHY FOCUS: Understanding tiger behaviour, reading alarm calls, and anticipating movement patterns.",
      "Custom post-safari color grading and light optimization masterclasses"
    ],
    pricing: {
      tier1: "₹85,000/day (1–2 Guests)",
      tier2: "₹1,25,000/day (3–4 Guests)",
      duration: "Minimum 3-day commitment recommended",
      inclusions: [
        "Exclusive 4x4 Custom Safari Gypsy",
        "Field tracks lead by Yashas Narayan",
        "Expert local tribal trackers",
        "Post-field editing masterclass",
        "Field refreshments and specialized gear support"
      ]
    }
  },
  "black-panther": {
    title1: "Tracking Kabini's legendary melanistic leopard",
    title2: "KABINI",
    description: "The Kabini backwaters remain India’s most mythical big cat sanctuary. Here, the dense, magical landscape of twisted Jambul trees and seasonal swamp grasses provides the perfect, high-contrast habitat for the elusive melanistic leopard—a creature of pure shadow and grace.",
    descriptionPara2: "Yashas Narayan’s connection to Kabini is profound. As one of the first documentary photographers to systematically chart the region’s infamous black leopard populations, he offers unparalleled insight into the behaviors of these elusive apex predators. This is an expedition for those who seek the shadows.",
    mainImageUrl: "/images/black-leopard-5.png",
    formImageUrl: "/images/black-leopard-1.png",
    location: "Kabini Forest Reserve, Karnataka",
    itinerary: [
      "Guided by pioneer naturalist Yashas Narayan",
      "Custom big cat tracking loops, timed for optimal feline activity",
      "Luxury jungle lodge lodging bordering the Kabini waters",
      "PHOTOGRAPHY FOCUS: Low-light tracking, canopy observation, and black panther encounter strategy.",
      "Atmospheric post-processing sessions focusing on depth and shadow extraction"
    ],
    pricing: {
      tier1: "₹95,000/day (1–2 Guests)",
      tier2: "₹1,40,000/day (3–4 Guests)",
      duration: "Recommended 4-day monsoon expedition",
      inclusions: [
        "Silent-mode customized 4x4",
        "Yashas Narayan's signature tracking method",
        "Low-light photography equipment support",
        "Wildlife behavior briefing & shadow extraction session",
        "Indigenous tracking team assistance"
      ]
    }
  },
  ranganthittu: {
    title1: "WINGS OF RANGANATHITTU",
    title2: "RANGANATHITTU",
    description: "An exceptional cluster of river islets on the Cauvery, Ranganathittu is a living theater of avian conservation. From nesting spot-billed pelicans and openbill storks to soaring hawk eagles, these sheltered limestone islets are an essential sanctuary for hundreds of rare species.",
    descriptionPara2: "We utilize custom, low-draft rowboat charters to navigate the Cauvery silently, ensuring unparalleled proximity to nesting sites without disrupting the delicate balance of avian life. Yashas provides hands-on tutelage on freezing high-speed flight mechanics and capturing pristine reflection bokeh against moving river mists.",
    mainImageUrl: "/images/bird-6.png",
    formImageUrl: "/images/bird-3.png",
    location: "Srirangapatna, Karnataka",
    itinerary: [
      "Private avian immersion led by Yashas Narayan",
      "Soundless rowboat charters optimized for near-water perspectives",
      "Heritage luxury riverside lodging in Srirangapatna",
      "PHOTOGRAPHY FOCUS: Bird behaviour, flight anticipation, and action photography techniques.",
      "Masterclass tutorials on artistic motion-blur and lens optics control"
    ],
    pricing: {
      tier1: "₹55,000/session (Up to 3 guests)",
      tier2: "₹75,000/full day (Up to 3 guests)",
      duration: "Morning and afternoon river sessions",
      inclusions: [
        "Private low-draft rowboat charter",
        "Avian flight mechanics masterclass",
        "Low-angle camera mount infrastructure",
        "Yashas Narayan's hands-on tutelage",
        "Riverine snacks and heritage site access"
      ]
    }
  }
};

export default function PrivateGuidingPage({ slug, setCurrentPage }: { slug: "nagarhole" | "black-panther" | "ranganthittu"; setCurrentPage?: (page: string) => void }) {
  const content = GUIDING_DATA[slug];
  
  // Form elements state representation matching the screenshots
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [number, setNumber] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  
  // Dropdown states
  const [people, setPeople] = useState("");
  const [vehicle, setVehicle] = useState("");
  const [safariType, setSafariType] = useState("");
  const [transfers, setTransfers] = useState("");
  const [comments, setComments] = useState("");

  // Validation & Success feedback states
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    number?: string;
    dates?: string;
    people?: string;
    vehicle?: string;
    safariType?: string;
  }>({});

  const todayStr = useMemo(() => {
    return new Date().toISOString().split("T")[0];
  }, []);

  const [activePhoto, setActivePhoto] = useState<string | null>(null);

  const galleryImages = useMemo(() => {
    if (slug === "nagarhole") {
      return [
        "/images/leopard-1.png",
        "/images/leopard-2.png",
        "/images/leopard-3.png",
        "/images/leopard-4.png",
        "/images/leopard-5.png",
        "/images/leopard-6.png",
        "/images/leopard-7.png",
        "/images/tiger-1.png",
        "/images/tiger-2.png",
        "/images/tiger-3.png",
        "/images/tiger-4.png",
        "/images/tiger-5.png",
        "/images/tiger-6.png",
        "/images/tiger-7.png"
      ];
    } else if (slug === "black-panther") {
      return [
        "/images/black-leopard-1.png",
        "/images/black-leopard-2.png",
        "/images/black-leopard-3.png",
        "/images/black-leopard-4.png",
        "/images/black-leopard-5.png",
        "/images/black-leopard-6.png",
        "/images/black-leopard-7.png"
      ];
    } else if (slug === "ranganthittu") {
      return [
        "/images/bird-1.png",
        "/images/bird-2.png",
        "/images/bird-3.png",
        "/images/bird-4.png",
        "/images/bird-5.png",
        "/images/bird-6.png",
        "/images/bird-7.png"
      ];
    }
    return [];
  }, [slug]);

  const handleNextPhoto = useCallback((e?: React.MouseEvent | KeyboardEvent) => {
    if (e && 'stopPropagation' in e) e.stopPropagation();
    if (!activePhoto) return;
    const currentIdx = galleryImages.indexOf(activePhoto);
    if (currentIdx !== -1) {
      const nextIdx = (currentIdx + 1) % galleryImages.length;
      setActivePhoto(galleryImages[nextIdx]);
    }
  }, [activePhoto, galleryImages]);

  const handlePrevPhoto = useCallback((e?: React.MouseEvent | KeyboardEvent) => {
    if (e && 'stopPropagation' in e) e.stopPropagation();
    if (!activePhoto) return;
    const currentIdx = galleryImages.indexOf(activePhoto);
    if (currentIdx !== -1) {
      const prevIdx = (currentIdx - 1 + galleryImages.length) % galleryImages.length;
      setActivePhoto(galleryImages[prevIdx]);
    }
  }, [activePhoto, galleryImages]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!activePhoto) return;
      if (e.key === "Escape") setActivePhoto(null);
      if (e.key === "ArrowRight") handleNextPhoto(e);
      if (e.key === "ArrowLeft") handlePrevPhoto(e);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activePhoto, handleNextPhoto, handlePrevPhoto]);

  const validateForm = () => {
    const errs: {
      name?: string;
      email?: string;
      number?: string;
      dates?: string;
      people?: string;
      vehicle?: string;
      safariType?: string;
    } = {};
    if (!name.trim()) errs.name = "Please enter your name.";
    if (!email.trim()) {
      errs.email = "Please enter your email.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errs.email = "Please specify a valid email address.";
    }
    if (!number.trim()) {
      errs.number = "Please enter your phone number.";
    } else if (!/^[0-9\s\-\+\(\)]{7,18}$/.test(number.replace(/\s/g, ""))) {
      errs.number = "Invalid phone number coordinate.";
    }
    if (!startDate || !endDate) {
      errs.dates = "Please input travel dates.";
    }
    if (!people) {
      errs.people = "Please select the number of guests.";
    }
    if (!vehicle) {
      errs.vehicle = "Please select safari vehicle preference.";
    }
    if (!safariType) {
      errs.safariType = "Please select objective focus.";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleFormSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    
    setIsSubmitting(true);
    setSubmitError(null);

    let expeditionName = "";
    if (slug === "nagarhole") {
      expeditionName = "Nagarhole Expedition";
    } else if (slug === "black-panther") {
      expeditionName = "Black Panther Expedition";
    } else {
      expeditionName = "Ranganathittu Expedition";
    }

    try {
      const response = await fetch("https://formspree.io/f/xlgknaej", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
        },
        body: JSON.stringify({
          expedition: expeditionName,
          full_name: name,
          email: email,
          phone: number,
          start_date: startDate,
          end_date: endDate,
          guest_count: people,
          vehicle_preference: vehicle,
          safari_objective: safariType,
          comments: comments
        })
      });

      if (response.ok) {
        setSubmitted(true);
        setSubmitError(null);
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
  };  if (!content) return <div className="p-24 text-center bg-[#0D0F0E] text-[#F3F0E8] font-serif">Guiding Session Loading...</div>;

  return (
    <div className="bg-[#0D0F0E] text-[#F3F0E8] relative transition-colors duration-300">
      
      {/* ================= EDITORIAL immersive WIDE HERO BANNER ================= */}
      <section className="relative w-full h-[95vh] sm:h-screen flex items-end overflow-hidden bg-black">
        <div className="absolute inset-0 z-0">
          <img
            src={content.mainImageUrl}
            alt={content.title2}
            className="w-full h-full object-cover opacity-80 scale-102 hover:scale-105 transition-transform duration-[8000ms] ease-out filter saturate-[0.85]"
            style={{ objectPosition: content.mainImageUrl.includes('Black Leopard') ? '85% 10%' : 'center' }}
            referrerPolicy="no-referrer"
          />
          {/* Elegant cinematic shading */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D0F0E] via-[#0D0F0E]/40 to-transparent z-10" />
          <div className="absolute inset-0 bg-black/20 z-10" />
        </div>

        <div className="relative z-20 w-full max-w-[1240px] mx-auto px-4 sm:px-6 md:px-8 pb-12 sm:pb-16 text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <span className="inline-block font-mono text-xs uppercase tracking-[0.3em] text-[#556B3A] bg-[#556B3A]/10 border border-[#556B3A]/20 py-1.5 px-4 rounded-full font-bold backdrop-blur-md">
              {content.title1}
            </span>
            
            <h1 className="font-serif font-light text-5xl sm:text-7xl md:text-8xl lg:text-9xl uppercase tracking-[0.06em] leading-none text-[#F3F0E8]">
              {content.title2}
            </h1>

            <div className="flex flex-wrap items-center gap-4 pt-2 font-mono text-xs tracking-widest text-[#B4B4AE] uppercase font-semibold">
              <span className="flex items-center gap-1.5 text-[#556B3A]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#556B3A] animate-pulse"></span>
                PRIVATE GUIDED EXPEDITION
              </span>
              <span className="text-white/20">•</span>
              <span>{content.location}</span>
            </div>
          </motion.div>
        </div>

      </section>

      {/* Main Container */}
      <div className="w-full max-w-[1240px] mx-auto px-4 sm:px-6 md:px-8 mt-16 sm:mt-24 space-y-28 sm:space-y-36">
        
        {/* ================= SECTION 1: OVERVIEW & EXPEDITION HIGHLIGHTS ================= */}
        <section id="section-overview" className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-stretch">
          
          {/* Prose Content */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-8 text-left">
            <div className="space-y-6">
              <span className="text-xs font-mono tracking-[0.3em] uppercase text-[#556B3A] font-bold block">
                OVERVIEW
              </span>
              <h2 className="font-serif font-light text-3xl sm:text-4xl lg:text-5xl uppercase tracking-[0.05em] leading-tight text-[#F3F0E8]">
                {content.title1}
              </h2>
              <div className="w-12 h-px bg-[#556B3A]/40" />
              <p className="font-serif text-[18px] sm:text-[21px] leading-relaxed text-[#F3F0E8]/90 font-light">
                {content.description}
              </p>
              {content.descriptionPara2 && (
                <p className="font-sans text-sm leading-relaxed text-[#B4B4AE] font-light max-w-2xl">
                  {content.descriptionPara2}
                </p>
              )}
            </div>
          </div>

          {/* Curated Itinerary Booklet Overlay */}
          <div className="lg:col-span-5 bg-[#111314]/85 backdrop-blur-md border border-[#556B3A]/15 rounded-3xl p-8 sm:p-10 text-left shadow-2xl relative overflow-hidden flex flex-col justify-between">
            {/* Design accents */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-[#556B3A]/10 to-transparent pointer-events-none rounded-full blur-xl" />
            
            <div className="space-y-6 relative z-10">
              <div className="flex items-center justify-between border-b border-white/5 pb-4">
                <span className="text-xs font-mono tracking-[0.3em] uppercase text-[#556B3A] font-bold">
                  ITINERARY SNAPSHOT
                </span>
              </div>
              
              <ul className="space-y-5">
                {content.itinerary.map((item, idx) => (
                  <li key={idx} className="flex items-start group">
                    <span className="flex-shrink-0 font-mono text-xs text-[#556B3A] mt-1 mr-4 font-bold select-none">
                      0{idx + 1}
                    </span>
                    <span className="font-sans text-sm font-light text-[#F3F0E8] tracking-wide leading-relaxed">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-6 mt-6 border-t border-white/5 text-left relative z-10">
              <span className="block font-mono text-[10px] sm:text-xs text-[#B4B4AE]/60 uppercase tracking-widest">EXPEDITION LEAD NATURALIST</span>
              <span className="block font-serif text-xs sm:text-sm text-[#F3F0E8] mt-1 italic">Yashas Narayan & Specialist Tracking Scouts</span>
            </div>
          </div>

        </section>

        {/* ================= SECTION 3: EXPEDITION EXPERIENCE ================= */}
        <section id="section-expedition-experience" className="space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h3 className="font-serif font-light text-2xl sm:text-3xl uppercase tracking-[0.08em] text-[#F3F0E8]">
              DESIGNED FOR THE DISCERNING
            </h3>
            <div className="w-8 h-px bg-[#556B3A]/40 mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
            
            {/* Why Explore Column */}
            <div className="bg-[#111314]/40 border border-white/5 rounded-3xl p-8 flex flex-col justify-between shadow-xl text-left">
              <div className="space-y-6">
                <div className="flex items-center space-x-3 text-[#556B3A]">
                  <Compass className="w-5 h-5 shrink-0" />
                  <span className="font-mono text-xs uppercase tracking-[0.2em] font-bold">ELITE FIELD CRAFT</span>
                </div>
                <h4 className="font-serif font-light text-xl uppercase tracking-wider text-[#F3F0E8]">
                  WHY EXPLORE WITH YASHAS
                </h4>
                <p className="font-sans text-sm text-[#B4B4AE] leading-relaxed font-light">
                  A photographer and veteran naturalist with deep, lineage-level understanding of South India's wildlife behavior, track reading, and lighting conditions.
                </p>
                <div className="pt-4 border-t border-white/5 space-y-3.5">
                  {[
                    "14 years mapping tiger & leopard behavior",
                    "Dual-daily private woodland safaris",
                    "Exclusivity—limited to small client circles",
                  ].map((bullet, idx) => (
                    <div key={idx} className="flex items-start space-x-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#556B3A] shrink-0 mt-1.5" />
                      <span className="font-serif text-sm text-[#F3F0E8] font-light">{bullet}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Inclusions Column */}
            <div className="bg-[#111314]/40 border border-white/5 rounded-3xl p-8 flex flex-col justify-between shadow-xl text-left">
              <div className="space-y-6">
                <div className="flex items-center space-x-3 text-[#556B3A]">
                  <Check className="w-5 h-5 shrink-0" />
                  <span className="font-mono text-xs uppercase tracking-[0.2em] font-bold">ALL-INCLUSIVE PROVISION</span>
                </div>
                <h4 className="font-serif font-light text-xl uppercase tracking-wider text-[#F3F0E8]">
                  WHAT'S INCLUDED
                </h4>
                <p className="font-sans text-sm text-[#B4B4AE] leading-relaxed font-light">
                  Every logistical coordinate represents the absolute premier standard of wilderness tracking comfort.
                </p>
                <div className="pt-4 border-t border-white/5 space-y-3.5">
                  {content.pricing.inclusions.map((inclusion, idx) => (
                    <div key={idx} className="flex items-start space-x-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#556B3A] shrink-0 mt-1.5" />
                      <span className="font-serif text-sm text-[#F3F0E8] font-light">{inclusion}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Ethical and Gear Column */}
            <div className="bg-[#111314]/40 border border-white/5 rounded-3xl p-8 flex flex-col justify-between shadow-xl relative overflow-hidden text-left">
              <div className="absolute bottom-[-50px] right-[-50px] w-48 h-48 bg-[#556B3A]/5 rounded-full blur-2xl pointer-events-none" />
              
              <div className="space-y-6 relative z-10">
                <div className="flex items-center space-x-3 text-[#556B3A]">
                  <ShieldCheck className="w-5 h-5 shrink-0" />
                  <span className="font-mono text-xs uppercase tracking-[0.2em] font-bold">BIOLOGICAL SAFEGUARD</span>
                </div>
                <h4 className="font-serif font-light text-xl uppercase tracking-wider text-[#F3F0E8]">
                  CONSERVATION CHARTER
                </h4>
                <div className="space-y-4">
                  <p className="font-sans text-sm text-[#B4B4AE] leading-relaxed font-light">
                    Our wilderness operations are designed to protect tracking populations. We prioritize absolute silence, low-impact paths, and minimum biological interference.
                  </p>
                  <div className="p-4 bg-[#556B3A]/5 border border-[#556B3A]/15 rounded-2xl block text-left">
                    <span className="block font-mono text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[#556B3A] mb-1">STRICT BUFFER COMPLIANCE</span>
                    <p className="font-sans text-xs text-[#B4B4AE] leading-relaxed italic">
                      "We maintain a strict 20-meter buffer zone for felines and utilize silent-shutter camera bodies to minimize stress on wildlife populations."
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* ================= SECTION 5: PRIVATE EXPEDITION REQUEST ================= */}
        <section id="section-expedition-request" className="pt-4 pb-12">
          <div className="bg-[#111314]/90 border border-white/5 rounded-3xl overflow-hidden relative shadow-2xl">
            {/* Subtle premium organic ambient glow */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#556B3A]/5 pointer-events-none rounded-full blur-[100px] z-0" />
            
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              
              {/* Left Column: Atmospheric Luxury Photo & Reservation Details */}
              <div className="lg:col-span-5 relative min-h-[450px] overflow-hidden flex flex-col justify-between p-8 sm:p-12 text-left">
                {/* Background image styled beautifully */}
                <div className="absolute inset-0 z-0">
                  <img 
                    src={content.formImageUrl}
                    alt="Expedition Target Portrait"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover opacity-35"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111314] via-[#111314]/60 to-transparent" />
                  <div className="absolute inset-0 bg-black/10" />
                </div>

                {/* Top content */}
                <div className="relative z-10 space-y-4">
                  <h3 className="font-serif font-light text-2xl sm:text-3xl text-[#F3F0E8] tracking-widest uppercase">
                    INQUIRE ABOUT THE {slug === "black-panther" ? "KABINI" : content.title2} EXPEDITION
                  </h3>
                  <div className="w-12 h-px bg-[#556B3A]/40" />
                </div>

                {/* Bottom credentials supporting the luxury feeling */}
                <div className="relative z-10 space-y-6 pt-10">
                  <p className="font-sans text-sm text-[#B4B4AE]/90 leading-relaxed font-light">
                    Your inquiry initiates a personal co-creation process. Each route, lens-focus coordinate, and schedule pace is tailored to your exact creative requirements.
                  </p>

                  <div className="space-y-4 pt-4 border-t border-white/5">
                    <div className="flex items-center space-x-3">
                      <Camera className="w-4 h-4 text-[#556B3A] shrink-0" />
                      <span className="font-sans text-sm text-[#F3F0E8] font-light">Dedicated Lens & Wildlife Angle Guidance</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Coffee className="w-4 h-4 text-[#556B3A] shrink-0" />
                      <span className="font-sans text-sm text-[#F3F0E8] font-light">Premier Sanctuary Lodge Hospitality</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Car className="w-4 h-4 text-[#556B3A] shrink-0" />
                      <span className="font-sans text-sm text-[#F3F0E8] font-light">Private 4x4 Off-Road Field Trackers</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Refined Booking Form */}
              <div className="lg:col-span-7 bg-[#0D0F0E]/40 border-l border-white/5 p-8 sm:p-12 relative z-10">
                <h4 className="font-serif font-light text-[#F3F0E8] text-xl sm:text-2xl tracking-wider uppercase mb-8 text-left">
                  SUBMIT SPECIFICATIONS
                </h4>

                <AnimatePresence mode="wait">
                  {!submitted ? (
                    <motion.form 
                      key="safari-form"
                      onSubmit={handleFormSubmit} 
                      className="space-y-8 text-left"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                        
                        {/* Name Field */}
                        <div className="space-y-2">
                          <label className="block text-xs font-mono text-[#F3F0E8]/70 uppercase tracking-wider font-bold">
                            YOUR NAME *
                          </label>
                          <input 
                            type="text"
                            required
                            placeholder="e.g. David Attenborough"
                            value={name}
                            onChange={(e) => {
                              setName(e.target.value);
                              if (e.target.value.trim()) setErrors(prev => ({ ...prev, name: undefined }));
                            }}
                            className={`w-full bg-transparent border-b ${
                              errors.name ? "border-red-500/80" : "border-white/10"
                            } py-3 px-0 text-sm text-[#F3F0E8] focus:outline-none focus:border-[#556B3A] transition-colors placeholder-[#556B3A]/25 font-sans font-light`}
                          />
                          {errors.name && (
                            <span className="text-red-500 font-mono text-[8px] uppercase tracking-wider block mt-1">{errors.name}</span>
                          )}
                        </div>

                        {/* Email Field */}
                        <div className="space-y-2">
                          <label className="block text-xs font-mono text-[#F3F0E8]/70 uppercase tracking-wider font-bold">
                            EMAIL ADDRESS *
                          </label>
                          <input 
                            type="email"
                            required
                            placeholder="david@exploration.org"
                            value={email}
                            onChange={(e) => {
                              setEmail(e.target.value);
                              if (e.target.value.trim()) setErrors(prev => ({ ...prev, email: undefined }));
                            }}
                            className={`w-full bg-transparent border-b ${
                              errors.email ? "border-red-500/80" : "border-white/10"
                            } py-3 px-0 text-sm text-[#F3F0E8] focus:outline-none focus:border-[#556B3A] transition-colors placeholder-[#556B3A]/25 font-sans font-light`}
                          />
                          {errors.email && (
                            <span className="text-red-500 font-mono text-[8px] uppercase tracking-wider block mt-1">{errors.email}</span>
                          )}
                        </div>

                        {/* Number Field */}
                        <div className="space-y-2">
                          <label className="block text-xs font-mono text-[#F3F0E8]/70 uppercase tracking-wider font-bold">
                            CONTACT TELEPHONE *
                          </label>
                          <input 
                            type="tel"
                            required
                            placeholder="+1 (555) 019-2834"
                            value={number}
                            onChange={(e) => {
                              setNumber(e.target.value);
                              if (e.target.value.trim()) setErrors(prev => ({ ...prev, number: undefined }));
                            }}
                            className={`w-full bg-transparent border-b ${
                              errors.number ? "border-red-500/80" : "border-white/10"
                            } py-3 px-0 text-sm text-[#F3F0E8] focus:outline-none focus:border-[#556B3A] transition-colors placeholder-[#556B3A]/25 font-sans font-light`}
                          />
                          {errors.number && (
                            <span className="text-red-500 font-mono text-[8px] uppercase tracking-wider block mt-1">{errors.number}</span>
                          )}
                        </div>

                        {/* Date selection row */}
                        <div className="space-y-2">
                          <label className="block text-xs font-mono text-[#F3F0E8]/70 uppercase tracking-wider font-bold">
                            EXPEDITION TIMEFRAME *
                          </label>
                          <div className="grid grid-cols-2 gap-4 bg-[#111314]/80 p-3 rounded-xl border border-white/5">
                            <div>
                              <span className="block font-mono text-[10px] text-[#B4B4AE]/60 uppercase tracking-widest">START</span>
                              <input 
                                type="date"
                                required
                                min={todayStr}
                                value={startDate}
                                onChange={(e) => {
                                  setStartDate(e.target.value);
                                  if (e.target.value && endDate) setErrors(prev => ({ ...prev, dates: undefined }));
                                }}
                                className="w-full bg-transparent border-b border-white/10 py-1.5 px-0 text-xs text-[#F3F0E8] focus:outline-none focus:border-[#556B3A]"
                              />
                            </div>

                            <div>
                              <span className="block font-mono text-[10px] text-[#B4B4AE]/60 uppercase tracking-widest">END</span>
                              <input 
                                type="date"
                                required
                                min={startDate || todayStr}
                                value={endDate}
                                onChange={(e) => {
                                  setEndDate(e.target.value);
                                  if (startDate && e.target.value) setErrors(prev => ({ ...prev, dates: undefined }));
                                }}
                                className="w-full bg-transparent border-b border-white/10 py-1.5 px-0 text-xs text-[#F3F0E8] focus:outline-none focus:border-[#556B3A]"
                              />
                            </div>
                          </div>
                          {errors.dates && (
                            <span className="text-red-500 font-mono text-[8px] uppercase tracking-wider block mt-1">{errors.dates}</span>
                          )}
                        </div>

                        {/* Number of People selector */}
                        <div className="space-y-2">
                          <label className="block text-xs font-mono text-[#F3F0E8]/70 uppercase tracking-wider font-bold">
                            NUMBER OF GUESTS *
                          </label>
                          <select
                            required
                            value={people}
                            onChange={(e) => {
                              setPeople(e.target.value);
                              if (e.target.value) setErrors(prev => ({ ...prev, people: undefined }));
                            }}
                            className={`w-full bg-transparent border-b ${
                              errors.people ? "border-red-500/80" : "border-white/10"
                            } py-3 px-0 text-sm text-[#F3F0E8] focus:outline-none focus:border-[#556B3A]`}
                          >
                            <option value="" className="bg-[#111314]">Select number of guests</option>
                            <option value="1" className="bg-[#111314]">1 Guest</option>
                            <option value="2" className="bg-[#111314]">2 Guests</option>
                            <option value="3" className="bg-[#111314]">3 Guests</option>
                            <option value="4" className="bg-[#111314]">4 Guests</option>
                            <option value="5" className="bg-[#111314]">5 Guests</option>
                            <option value="6+" className="bg-[#111314]">6+ Guests</option>
                          </select>
                          {errors.people && (
                            <span className="text-red-500 font-mono text-[8px] uppercase tracking-wider block mt-1">{errors.people}</span>
                          )}
                        </div>

                        {/* Safari Vehicle select */}
                        <div className="space-y-2">
                          <label className="block text-xs font-mono text-[#F3F0E8]/70 uppercase tracking-wider font-bold">
                            VEHICLE PREFERENCE *
                          </label>
                          <select
                            required
                            value={vehicle}
                            onChange={(e) => {
                              setVehicle(e.target.value);
                              if (e.target.value) setErrors(prev => ({ ...prev, vehicle: undefined }));
                            }}
                            className={`w-full bg-transparent border-b ${
                              errors.vehicle ? "border-red-500/80" : "border-white/10"
                            } py-3 px-0 text-sm text-[#F3F0E8] focus:outline-none focus:border-[#556B3A] transition-colors placeholder-[#556B3A]/20 font-sans`}
                          >
                            <option value="" className="bg-[#111314]">Select vehicle preference</option>
                            <option value="Private" className="bg-[#111314]">Custom Private Gypsy (Exclusive)</option>
                            <option value="Shared" className="bg-[#111314]">Shared Reserve Canopy (Co-travel)</option>
                          </select>
                          {errors.vehicle && (
                            <span className="text-red-500 font-mono text-[8px] uppercase tracking-wider block mt-1">{errors.vehicle}</span>
                          )}
                        </div>

                        {/* Type of Safari select */}
                        <div className="space-y-2 md:col-span-2">
                          <label className="block text-xs font-mono text-[#F3F0E8]/70 uppercase tracking-wider font-bold">
                            SAFARI OBJECTIVE FOCUS *
                          </label>
                          <select
                            required
                            value={safariType}
                            onChange={(e) => {
                              setSafariType(e.target.value);
                              if (e.target.value) setErrors(prev => ({ ...prev, safariType: undefined }));
                            }}
                            className={`w-full bg-transparent border-b ${
                              errors.safariType ? "border-red-500/80" : "border-white/10"
                            } py-3 px-0 text-sm text-[#F3F0E8] focus:outline-none focus:border-[#556B3A] text-left transition-colors placeholder-[#556B3A]/20 font-sans`}
                          >
                            <option value="" className="bg-[#111314]">Select objective focus</option>
                            <option value="Photographic Safari" className="bg-[#111314]">Photographic Safari (Heavy Lens setups & angle guides)</option>
                            <option value="Family" className="bg-[#111314]">Family (Pleasant, informative rhythm)</option>
                            <option value="Romantic Getaway" className="bg-[#111314]">Romantic Getaway (Intimate and isolated retreats)</option>
                            <option value="Nature Lover" className="bg-[#111314]">Nature Lover (Quiet tracking & bird study)</option>
                          </select>
                          {errors.safariType && (
                            <span className="text-red-500 font-mono text-[8px] uppercase tracking-wider block mt-1">{errors.safariType}</span>
                          )}
                        </div>

                        {/* Additional Comments Textarea */}
                        <div className="space-y-2 md:col-span-2">
                          <label className="block text-xs font-mono text-[#F3F0E8]/70 uppercase tracking-wider font-bold">
                            COMMENTS
                          </label>
                          <textarea
                            rows={3}
                            placeholder="e.g. Any physiological constraints, targeted lens focal lengths, or culinary preferences..."
                            value={comments}
                            onChange={(e) => setComments(e.target.value)}
                            className="w-full bg-[#111314]/40 border border-white/10 rounded-2xl p-4 text-sm text-[#F3F0E8] focus:outline-none focus:border-[#556B3A] focus:bg-transparent transition-all resize-none placeholder-white/20 font-sans font-light"
                          />
                        </div>

                      </div>

                      <div className="pt-6 flex flex-col items-center sm:items-start space-y-4">
                        {submitError && (
                          <div className="text-red-500 font-sans text-xs bg-red-500/10 border border-red-500/20 py-2 px-4 rounded-xl max-w-md w-full text-center sm:text-left">
                            {submitError}
                          </div>
                        )}
                        
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className={`w-full sm:w-auto px-10 py-4 rounded-full border border-[#556B3A] bg-[#556B3A] hover:bg-[#647B45] hover:border-[#647B45] text-[#F3F0E8] font-sans font-medium text-sm uppercase tracking-widest transition-all duration-300 cursor-pointer shadow-lg flex items-center justify-center gap-2 group ${
                            isSubmitting ? "opacity-60 cursor-not-allowed" : ""
                          }`}
                        >
                          <span>{isSubmitting ? "INITIATING CREATION..." : "REQUEST EXPEDITION"}</span>
                          {!isSubmitting && <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />}
                        </button>
                      </div>

                    </motion.form>
                  ) : (
                    <motion.div
                      key="success-card"
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-8 text-center bg-[#141617] border border-white/10 rounded-2xl space-y-5"
                    >
                      <div className="w-12 h-12 rounded-full bg-emerald-950 flex items-center justify-center mx-auto text-emerald-400">
                        <Check className="w-6 h-6" />
                      </div>
                      <div className="space-y-2">
                        <h4 className="font-serif font-light text-xl uppercase tracking-widest text-[#F3F0E8]">Your Expedition Request Has Been Received</h4>
                        <p className="font-sans text-sm text-[#B4B4AE] leading-relaxed max-w-md mx-auto font-light normal-case">
                          Thank you, <span className="font-bold text-[#F3F0E8]">{name}</span>. Your request has been carefully logged. Yashas Narayan or a member of the expedition team will review your requirements and respond with a tailored proposal within 24 hours.
                        </p>
                      </div>

                      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
                        <button
                          onClick={() => {
                            setSubmitted(false);
                            setName("");
                            setEmail("");
                            setNumber("");
                            setStartDate("");
                            setEndDate("");
                            setPeople("");
                            setVehicle("");
                            setSafariType("");
                            setTransfers("");
                            setComments("");
                          }}
                          className="w-full sm:w-auto py-2.5 px-6 bg-[#556B3A] text-white hover:bg-[#647B45] text-xs font-sans tracking-widest font-semibold uppercase transition-all cursor-pointer rounded-full"
                        >
                          Submit another Inquiry
                        </button>
                        <button
                          onClick={() => {
                            if (setCurrentPage) {
                              setCurrentPage("prints");
                              window.scrollTo({ top: 0, behavior: "smooth" });
                            }
                          }}
                          className="w-full sm:w-auto py-2.5 px-6 border border-[#556B3A] text-[#F3F0E8] hover:bg-[#556B3A]/20 text-xs font-sans tracking-widest font-semibold uppercase transition-all cursor-pointer rounded-full"
                        >
                          Explore Prints
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

            </div>
          </div>
        </section>

      </div>

      {/* ================= SECTION 6: ADDITIONAL EXPEDITION GALLERY ================= */}
      {galleryImages.slice(4).length > 0 && (
        <section className="w-full bg-neutral-950/20 py-24 px-4 sm:px-8 md:px-12 lg:px-16 xl:px-24 border-t border-white/5 mt-16 sm:mt-24">
          <div className="max-w-[1240px] mx-auto space-y-12">
            
            <div className="space-y-3 text-center sm:text-left">
              <h3 className="font-serif font-light text-[#F3F0E8] text-2xl sm:text-3xl uppercase tracking-widest">
                {slug === "nagarhole" ? "NAGARHOLE WILDLIFE RECORD" : slug === "black-panther" ? "KABINI SHADOW CHRONICLES" : "RANGANATHITTU WILD FLIGHTS"}
              </h3>
              <p className="font-mono text-xs uppercase tracking-widest text-[#556B3A] font-semibold">
                Captured in natural light by Yashas Narayan
              </p>
            </div>

            {/* Dynamic grid mapping responsive columns */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {galleryImages.slice(4).map((imgUrl, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ scale: 1.015 }}
                  transition={{ duration: 0.3 }}
                  onClick={() => setActivePhoto(imgUrl)}
                  className="relative aspect-square overflow-hidden rounded-2xl bg-neutral-900 border border-white/5 cursor-pointer group shadow-lg"
                >
                  <img
                    src={imgUrl}
                    alt={`Additional Capture ${idx + 5}`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover opacity-80 transition-all duration-500 group-hover:scale-105 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-[#0D0F0E]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                    <span className="font-mono text-[10px] sm:text-xs uppercase tracking-widest text-[#F3F0E8] text-center bg-black/60 backdrop-blur-sm py-1 px-3 rounded-full self-center">
                      ENLARGE ENCOUNTER
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>

          </div>
        </section>
      )}

      {/* Premium Lightbox Modal */}
      {activePhoto && (
        <div 
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/95 backdrop-blur-sm p-6 pt-24 pb-12 sm:pt-28 sm:px-12 md:px-16"
          onClick={() => setActivePhoto(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Wildlife Photo Lightbox"
        >
          {/* Close button */}
          <button 
            onClick={() => setActivePhoto(null)}
            className="absolute top-24 right-6 sm:top-28 sm:right-12 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-all border border-white/10 cursor-pointer z-50"
            aria-label="Close Lightbox"
          >
            <X className="w-5 h-5" />
          </button>
          
          {/* Image Container */}
          <div 
            className="relative w-full max-w-[1400px] flex items-center justify-center p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <motion.img
              key={activePhoto}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
              src={activePhoto}
              alt="Selected Wildlife Portrait"
              referrerPolicy="no-referrer"
              className="max-h-[70vh] sm:max-h-[72vh] object-contain rounded-2xl border border-white/10 shadow-2xl"
            />
          </div>

          {/* Navigation Controls Below Image */}
          <div className="mt-6 flex items-center space-x-6 z-50">
            <button
              onClick={handlePrevPhoto}
              className="p-3 bg-white/5 hover:bg-white/15 text-white rounded-full transition-all border border-white/5 cursor-pointer"
              aria-label="Previous Photo"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNextPhoto}
              className="p-3 bg-white/5 hover:bg-white/15 text-white rounded-full transition-all border border-white/5 cursor-pointer"
              aria-label="Next Photo"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
