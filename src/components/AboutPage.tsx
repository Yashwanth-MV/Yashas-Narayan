import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Camera, 
  Award, 
  Heart, 
  Users, 
  Compass, 
  BookOpen, 
  ArrowUpRight, 
  Globe, 
  Sparkles, 
  Clock, 
  ArrowRight, 
  ShieldCheck, 
  Layers, 
  Briefcase, 
  Mail, 
  Eye, 
  Info,
  Calendar,
  CheckCircle2,
  ChevronRight
} from "lucide-react";

const BrandLogos = [
  // National Geographic
  () => (
    <div className="flex items-center space-x-2.5 opacity-60 hover:opacity-100 transition-opacity duration-300 shrink-0">
      <div className="w-3.5 h-[22px] border-[2.5px] border-[#FFCC00] bg-transparent shrink-0" />
      <span className="font-sans font-extrabold tracking-[0.14em] text-[12px] text-[#F3F0E8] uppercase whitespace-nowrap">
        National Geographic
      </span>
    </div>
  ),
  // BBC Wildlife
  () => (
    <div className="flex items-center space-x-1 p-1 opacity-60 hover:opacity-100 transition-opacity duration-300 shrink-0">
      <div className="flex space-x-[2px] shrink-0">
        {["B", "B", "C"].map((char) => (
          <div key={char} className="w-4 h-4 bg-[#F3F0E8] text-black flex items-center justify-center font-sans font-black text-[9px]">
            {char}
          </div>
        ))}
      </div>
      <span className="font-serif font-black tracking-wide text-[13px] text-[#F3F0E8] uppercase pl-1 whitespace-nowrap">
        Wildlife
      </span>
    </div>
  ),
  // Outlook
  () => (
    <div className="flex items-center opacity-60 hover:opacity-100 transition-opacity duration-300 shrink-0">
      <span className="font-serif font-black italic tracking-tight text-[19px] text-[#E53E3E] whitespace-nowrap">
        Outlook
      </span>
    </div>
  ),
  // The Weather Channel
  () => (
    <div className="flex items-center space-x-2 opacity-60 hover:opacity-100 transition-opacity duration-300 shrink-0">
      <div className="bg-[#00519E] px-1.5 py-0.5 rounded-sm flex flex-col items-start leading-[0.85] shrink-0 border border-white/5">
        <span className="font-sans font-black text-[#F3F0E8] text-[7px] uppercase leading-none">The</span>
        <span className="font-sans font-black text-[#F3F0E8] text-[8px] uppercase leading-none">Weather</span>
        <span className="font-sans font-black text-[#F3F0E8] text-[8px] uppercase leading-none">Channel</span>
      </div>
    </div>
  ),
  // ED Times
  () => (
    <div className="flex flex-col items-center leading-none opacity-60 hover:opacity-100 transition-opacity duration-300 shrink-0">
      <span className="font-sans font-black tracking-tighter text-[16px] text-[#004BFE] whitespace-nowrap leading-none">
        ED TIMES
      </span>
      <span className="font-mono text-[6px] text-[#F3F0E8]/40 tracking-widest uppercase mt-0.5">YOUTH BLOG</span>
    </div>
  ),
  // Samsung
  () => (
    <div className="flex items-center opacity-60 hover:opacity-100 transition-opacity duration-300 shrink-0">
      <span className="font-sans font-black tracking-tighter text-[16px] text-[#0A2540] italic bg-white px-2.5 py-0.5 rounded-sm whitespace-nowrap">
        SAMSUNG
      </span>
    </div>
  ),
  // Xiaomi
  () => (
    <div className="flex items-center space-x-1.5 opacity-60 hover:opacity-100 transition-opacity duration-300 shrink-0">
      <div className="w-5 h-5 bg-[#FF6700] rounded-md flex items-center justify-center text-white font-sans font-extrabold text-[10px] shrink-0">
        mi
      </div>
      <span className="font-sans font-bold tracking-tight text-[13px] text-[#F3F0E8] uppercase whitespace-nowrap">
        Xiaomi
      </span>
    </div>
  ),
  // SanDisk
  () => (
    <div className="flex items-center opacity-60 hover:opacity-100 transition-opacity duration-300 shrink-0">
      <span className="font-sans font-extrabold italic tracking-tight text-[16px] text-[#E51937] whitespace-nowrap">
        SanDisk
      </span>
    </div>
  ),
  // Prime Video
  () => (
    <div className="flex flex-col items-center opacity-60 hover:opacity-100 transition-opacity duration-300 shrink-0 leading-none">
      <div className="bg-[#1A2432] border border-[#00A8E1]/30 px-2.5 py-1 rounded-md shrink-0">
        <span className="font-sans font-black text-[11px] text-[#F3F0E8] leading-none">prime</span>
        <span className="font-sans font-medium text-[11px] text-[#F3F0E8] pl-0.5 leading-none">video</span>
      </div>
    </div>
  ),
  // KIA
  () => (
    <div className="flex items-center opacity-60 hover:opacity-100 transition-opacity duration-300 shrink-0">
      <div className="border border-[#F3F0E8]/30 rounded-full px-3 py-0.5 shrink-0">
        <span className="font-sans font-black text-[12px] text-[#F3F0E8] tracking-widest leading-none">
          KIA
        </span>
      </div>
    </div>
  ),
];

interface AboutPageProps {
  setCurrentPage?: (page: string) => void;
}

export default function AboutPage({ setCurrentPage }: AboutPageProps) {
  const [activeGearCategory, setActiveGearCategory] = useState("all");
  const [inquirySubmitted, setInquirySubmitted] = useState(false);
  const [inquiryType, setInquiryType] = useState("Licensing");

  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [senderMsg, setSenderMsg] = useState("");

  const handleInquirySubmit = (e: FormEvent) => {
    e.preventDefault();
    setInquirySubmitted(true);
    setTimeout(() => {
      setInquirySubmitted(false);
      setSenderName("");
      setSenderEmail("");
      setSenderMsg("");
    }, 6000);
  };

  const stats = [
    { value: "14+", label: "In Nagarhole", subtitle: "Wildlife Photographer & Naturalist" },
    { value: "10+", label: "Global Brand Partnerships", subtitle: "Samsung, SanDisk, and WWF Ambassador" },
    { value: "500k+", label: "Black Panther", subtitle: "Specialist" },
    { value: "3", label: "Private", subtitle: "Photography Expeditions" },
    { value: "₹25L+", label: "NAGARHOLE • SOUTH INDIA • 14+ YEARS IN THE FIELD", subtitle: "Big Cat Field Specialist" },
  ];

  const milestones = [
    { year: "2010", title: "Pugmark Foundations", desc: "Commenced deep-field documentation of the Royal Bengal Tigers in Mysore's dry deciduous forests." },
    { year: "2017", title: "Samsung Visual Partnership", desc: "Named Global Ambassador to test cutting-edge sensors in extreme low-light jungle conditions." },
    { year: "2019", title: "Discovery Channel Feature", desc: "Featured Guest Naturalist in 'The Real Black Panther' documentary series in Kabini." },
    { year: "2021", title: "WWF Fellowship", desc: "Led the 'Tiger Census Support' project, providing technical tracking gear to anti-poaching units." },
    { year: "2024", title: "SanDisk Professional Team", desc: "Joined the elite global Pro-Team, representing ethical high-speed workflows in remote wilderness." },
    { year: "2026", title: "Wilderness Advocacy", desc: "Expanding sustainable tourism and photography schools across India's most fragile habitats." }
  ];

  const publishers = [
    { name: "National Geographic", quote: "Stunning depth of focus" },
    { name: "BBC Wildlife", quote: "Unparalleled animal behavior capture" },
    { name: "Nature TTL", quote: "Mastery of dark forest lighting" },
    { name: "Outdoor Photographer", quote: "Technical brilliance under extreme weather" },
    { name: "Smithsonian", quote: "Pristine historical record of wilderness" }
  ];

  const articles = [
    { title: "Secrets of the Western Ghats Canopy", outlet: "BBC Science Focus", year: "2024" },
    { title: "Sustaining the Shadow: Tracking Melanistic Leopards", outlet: "National Geographic Journal", year: "2023" },
    { title: "Equipment Resilience in freezing -30C Conditions", outlet: "Outdoor Photography Academy", year: "2025" }
  ];

  const projects = [
    { 
      title: "Ranger Protection Equipment Guard", 
      partner: "Western Ghats Ecosystem Council", 
      metric: "$45,000 Raised", 
      desc: "Gross proceeds from print collections funded night-vision shields, anti-snare sensor wire, and communication devices for frontline forest guards." 
    },
    { 
      title: "Himalayan Snow Leopard Defense Strategy", 
      partner: "Spiti High Altitude Conservation Alliance", 
      metric: "18 High Valleys patrolled", 
      desc: "Provided solar charging batteries, camera-traps, and compensation systems preventing shepherd retaliatory poison trackers." 
    },
    { 
      title: "Nagarhole Tiger Tracking Support Network", 
      partner: "Karnataka Forest Welfare Association", 
      metric: "4 Wilderness Outposts Sustained", 
      desc: "Assisting local indigenous communities mapping tracks to block illegal tree extraction and preserve natural predator buffer buffers." 
    }
  ];

  const btsGallery = [
    { 
      title: "Monsoon Field Camp", 
      category: "Field Camps", 
      imageUrl: "https://images.unsplash.com/photo-1542401886-65d6c61db217?q=80&w=800&auto=format&fit=crop", 
      desc: "A temporary waterproof dome tracking leopards deep in Indian teak forests during dry storm transitions." 
    },
    { 
      title: "Mud Protection Setup", 
      category: "Camera Setups", 
      imageUrl: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=800&auto=format&fit=crop", 
      desc: "Sony Alpha kit insulated with water-repellent heavy canvas sleeves overlooking ancient riverbeds." 
    },
    { 
      title: "Monsoon Jungle Hikes", 
      category: "Jungle Hikes", 
      imageUrl: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?q=80&w=800&auto=format&fit=crop", 
      desc: "Navigating off-road tracks to trace pugmarks during tiger scent-marking seasons." 
    },
    { 
      title: "Expedition Rig", 
      category: "Safari Vehicles", 
      imageUrl: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=800&auto=format&fit=crop", 
      desc: "Custom open 4x4 offroad jeep modified with specialized camera support plates and dust isolation boards." 
    },
    { 
      title: "Ranger Scent Tracking Tracker", 
      category: "Research Teams", 
      imageUrl: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=800&auto=format&fit=crop", 
      desc: "Working with veteran forest guards mapping prey population movements." 
    },
    { 
      title: "Alpine Expedition Scout", 
      category: "Alpine Scouting", 
      imageUrl: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?q=80&w=800&auto=format&fit=crop", 
      desc: "Camouflaged track teams surveying remote ranges under steep ridge lines." 
    }
  ];

  const cameraGear = [
    { 
      name: "Sony Alpha 1 Flagship Body", 
      category: "bodies", 
      spec: "50.1 MP | 30 fps tracking | Silent Shutter", 
      imageUrl: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=600&auto=format&fit=crop",
      use: "Our main instrument. Silent shutters avoid disturbing wild cats pacing." 
    },
    { 
      name: "Sony Alpha 9 III Global Shutter", 
      category: "bodies", 
      spec: "Variable-angle screen | Zero distortion | High ISO", 
      imageUrl: "https://images.unsplash.com/photo-1616440347437-b1cd734ab63d?q=80&w=600&auto=format&fit=crop",
      use: "Capturing fast motion and bird flights in high winds without rolling shutter noise." 
    },
    { 
      name: "FE 600mm f/4 GM OSS Prime", 
      category: "lenses", 
      spec: "Peak optical sharpness | G-Master build", 
      imageUrl: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=600&auto=format&fit=crop",
      use: "Essential for capturing remote animals at safe ethical distances." 
    },
    { 
      name: "FE 400mm f/2.8 GM OSS Telephoto", 
      category: "lenses", 
      spec: "Exceptional low-light capability | Liquid bokeh", 
      imageUrl: "https://images.unsplash.com/photo-1495707902641-75cac588d2e9?q=80&w=600&auto=format&fit=crop",
      use: "Ideal for low-light situations, sunset predators, and dense jungle corridors." 
    },
    { 
      name: "FE 70-200mm f/2.8 GM OSS II", 
      category: "lenses", 
      spec: "Versatile zoom range | Light weight build", 
      imageUrl: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=600&auto=format&fit=crop",
      use: "Best for tracking large mammals in vast habitats and morning fogs." 
    },
    { 
      name: "Wimberley Gimbal WH-200", 
      category: "accessories", 
      spec: "Fluid heavy lens balance mechanics", 
      imageUrl: "https://images.unsplash.com/photo-1502982722880-0e8ce940285b?q=80&w=600&auto=format&fit=crop",
      use: "Enables multi-axis panning for 600mm and 400mm lenses." 
    },
    { 
      name: "Carbon Fibre Gitzo Series 5 Tripod", 
      category: "accessories", 
      spec: "Stout basalt isolation framework", 
      imageUrl: "https://images.unsplash.com/photo-1513829096900-ee1d85f1c49a?q=80&w=600&auto=format&fit=crop",
      use: "Rock-solid support against strong alpine winds and raging rivers." 
    },
    { 
      name: "Peak Design Field Shelter V2", 
      category: "field-gear", 
      spec: "Fully sealed canvas rain covers", 
      imageUrl: "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?q=80&w=600&auto=format&fit=crop",
      use: "Protects delicate high-end equipment in heavy downpours and humid swamps." 
    },
    { 
      name: "Leica Geovid Rangefinding Binoculars", 
      category: "field-gear", 
      spec: "Laser-focus distance mapping 2200m", 
      imageUrl: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?q=80&w=600&auto=format&fit=crop",
      use: "Scouting far alpine ledges without getting too close and disturbing animals." 
    }
  ];

  const filteredGear = activeGearCategory === "all" 
    ? cameraGear 
    : cameraGear.filter(g => g.category === activeGearCategory);

  return (
    <div className="pt-0 pb-0 bg-[#0D0F0E] text-[#F3F0E8] selection:bg-[#556B3A]/30 overflow-hidden">
      
      {/* ================= SECTION 1: HERO CONTAINER ================= */}
      <section className="relative w-full min-h-[110vh] flex items-center justify-center p-4 sm:p-8 md:p-12 overflow-hidden bg-[#0D0F0E] pb-24">
        {/* Full-width environmental background image */}
        <div className="absolute inset-0">
          <img
            src="/images/about-us-banner.png"
            alt="Yashas Narayan Wildlife Photographer on Track"
            className="w-full h-full object-cover object-[center_12%] opacity-85 md:opacity-100"
            referrerPolicy="no-referrer"
          />
          {/* Subtle vignette layer gradients */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D0F0E] via-transparent to-black/60" />
        </div>

        {/* Hero content details with visual alignment */}
        <div className="relative z-10 w-full max-w-[1400px] text-center md:text-left mt-16 md:mt-0">
          <div className="max-w-4xl space-y-6">
            
            {/* Visual labels with spacing */}
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
            </motion.div>

            {/* Immersive display name title */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.1 }}
              className="font-serif font-light text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl uppercase tracking-tighter leading-[0.95] text-[#F3F0E8]"
            >
              Yashas <br/>
              <span className="relative inline-block text-white">
                Narayan
              </span>
            </motion.h1>

            {/* Primary message text statement */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-sans text-lg sm:text-xl lg:text-2xl text-[#F3F0E8] tracking-wide max-w-3xl leading-relaxed italic font-light font-serif drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)] relative"
            >
              <span className="relative z-10">
                "For over 25 years, I've documented the hidden lives of wildlife across forests, mountains, wetlands, and remote wilderness regions of the world."
              </span>
              <div className="absolute -inset-4 bg-black/10 blur-2xl rounded-[40px] -z-0 pointer-events-none md:hidden" />
            </motion.div>

            {/* Action buttons CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="pt-6 flex flex-wrap gap-4 justify-center md:justify-start"
            >
              <button
                onClick={() => {
                  if (setCurrentPage) setCurrentPage("portfolio");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="py-4 px-10 rounded-full bg-[#556B3A] hover:bg-[#647B45] text-[#F3F0E8] font-sans font-bold text-xs tracking-widest uppercase transition-all duration-350 shadow-2xl cursor-pointer flex items-center space-x-2"
              >
                <span>View Portfolio</span>
                <ArrowRight className="w-4 h-4 text-[#F3F0E8]" />
              </button>
              <button
                onClick={() => {
                  const el = document.getElementById("about-contact-section");
                  el?.scrollIntoView({ behavior: "smooth" });
                }}
                className="py-4 px-10 rounded-full border border-white/10 hover:border-[#556B3A]/30 bg-neutral-950/70 hover:bg-[#0D0F0E] text-[#B4B4AE] hover:text-white font-sans font-semibold text-xs tracking-widest uppercase transition-all duration-350 cursor-pointer"
              >
                Contact Me
              </button>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ================= SECTION 2: PERSONAL STORY ================= */}
      <section className="relative py-24 sm:py-32 bg-[#0D0F0E] ">
        <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* Left Col: Secondary image frame */}
            <div className="lg:col-span-5 relative">
              <div className="absolute inset-0 border border-[#556B3A]/20 translate-x-3 translate-y-3 rounded-3xl pointer-events-none transition-all duration-300" />
              
              <div className="relative aspect-[3/4] overflow-hidden rounded-3xl bg-neutral-900 border border-white/10 shadow-2xl">
                <img
                  src="/images/founder-image.png"
                  alt="My Journey Into The Wild"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover opacity-100 hover:scale-[1.03] transition-transform duration-1000"
                />
                
                {/* Overlay annotation */}
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-neutral-950/80 backdrop-blur-md border border-white/5">
                  <span className="font-mono text-[9px] uppercase tracking-widest text-[#556B3A] block mb-1">In The Terrain</span>
                  <p className="font-sans text-[11px] text-[#F3F0E8]/75 leading-relaxed">
                    "Waiting out winter fogs to record pure tiger shadows pacing."
                  </p>
                </div>
              </div>
            </div>

            {/* Right Col: Story Narrative */}
            <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
              
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#556B3A]">
                My Journey Into The Wild
              </span>
              <h2 className="font-serif font-light uppercase tracking-tighter text-[#F3F0E8] leading-tight mb-4" style={{ fontSize: "clamp(32px, 5vw, 64px)" }}>
                To Observe,<br />
                To Understand,<br />
                To Capture.
              </h2>

              <div className="font-sans text-sm sm:text-base text-[#F3F0E8]/70 leading-relaxed space-y-6">
                
                <p>
                  Yashas Narayan is a wildlife photographer, naturalist, and expedition leader based in Mysuru, Karnataka. For over fourteen years, he has documented South India's most iconic wildlife, developing a reputation for exceptional fieldcraft and intimate knowledge of tiger and leopard behavior. His work bridges photography, conservation, and immersive wilderness experiences.
                </p>

                <p>
                  Deeply embedded in the forests of Nagarhole, Bandipur, Kabini, BRT, and the wetlands of Ranganathittu. Using photography, fieldcraft, and storytelling to foster deeper respect for wildlife and its habitats. Featured for documentation and field knowledge surrounding South India's iconic melanistic leopard and big-cat ecosystems.
                </p>

                <p>
                  These formative experiences have defined my disciplined approach. Every frame I capture is an exercise in ethical observation, ensuring that the animal's path remains undisturbed. My practice is not merely about the photograph; it is about documenting behavior and providing a historical record of species before their habitats vanish.
                </p>

              </div>

            </div>

          </div>

        </div>
      </section>

      {/* ================= SECTION 3: DELETED Philosophy & Vision ================= */}
      
      {/* ================= SECTION 4: NUMBERS THAT MATTER ================= */}
      <section className="relative py-20 bg-[#0D0F0E]">
        <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8">
          
          {/* Section subtitle tracker */}
          <div className="mb-16 text-center sm:text-left">
            <h3 className="font-serif font-light text-4xl sm:text-5xl uppercase tracking-tighter text-[#F3F0E8]">
              Credibility in Statistics
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 justify-items-center sm:justify-items-start">
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1, ease: "easeOut" }}
                className="flex flex-col text-center sm:text-left items-center sm:items-start space-y-3 max-w-[240px]"
              >
                <span className="font-serif font-light text-6xl sm:text-7xl lg:text-8xl text-[#F3F0E8] tracking-tighter block leading-none">
                  {stat.value}
                </span>
                <span className="font-sans font-bold tracking-[0.12em] uppercase text-[10px] sm:text-xs text-[#556B3A] block">
                  {stat.label}
                </span>
                <p className="font-sans text-xs text-[#B4B4AE]/80 leading-relaxed font-light">
                  {stat.subtitle}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* ================= SECTION 5: TIMELINE JOURNEY ================= */}
      <section className="relative py-24 sm:py-32 bg-[#0D0F0E] overflow-hidden">
        <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8">
          
          {/* Header */}
          <div className="max-w-2xl mb-16">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#556B3A]">
              Career Landmarks
            </span>
            <h2 className="font-serif font-light text-4xl sm:text-5xl lg:text-7xl uppercase tracking-tighter text-[#F3F0E8] mt-4">
              Milestones
            </h2>
            <p className="font-sans text-xs sm:text-sm text-[#F3F0E8]/50 max-w-md mt-2 uppercase tracking-wider">
              A CHRONOLOGICAL RECOLLECTION OF THE GREATEST TRACKING PATHWAYS LOGGED.
            </p>
          </div>

          {/* Timeline Layout: Horizontal on Large Screens, Vertical on Mobile */}
          <div className="relative">
            {/* Horizontal timeline track line */}
            <div className="absolute top-[35px] left-8 right-8 h-[1px] bg-white/10 hidden lg:block" />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 relative z-10">
              {milestones.map((milestone, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="space-y-4 border-l border-white/5 lg:border-l-0 pl-6 lg:pl-0 relative pt-1"
                >
                  {/* Circle locator bullet */}
                  <div className="absolute left-[-4.5px] top-4 w-2 h-2 rounded-full bg-[#556B3A] border border-[#556B3A]/40 lg:left-0 lg:top-[31.5px] lg:w-2 lg:h-2" />
                  
                  <div className="pt-2 lg:pt-14">
                    <span className="font-mono text-xs text-[#556B3A] font-bold block mb-1">
                      {milestone.year}
                    </span>
                    <h4 className="font-serif font-light text-sm uppercase text-[#F3F0E8] min-h-[40px] flex items-center leading-tight">
                      {milestone.title}
                    </h4>
                    <p className="font-sans text-xs text-[#F3F0E8]/40 mt-2 leading-relaxed">
                      {milestone.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </section>





      {/* ================= SECTION 9: BEHIND THE SCENES ================= */}
      <section className="relative py-24 sm:py-32 bg-[#0D0F0E]">
        <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8">
          
          {/* Header */}
          <div className="max-w-2xl mb-16">
            <h2 className="font-serif font-light text-4xl sm:text-5xl lg:text-7xl uppercase tracking-tighter text-[#F3F0E8] mt-4">
              Life Behind The Lens
            </h2>
            <p className="font-sans text-sm text-[#F3F0E8]/50 mt-2 uppercase tracking-wider">
              A GLIMPSE INTO REAL COLD HIKES, FIELD CAMPS, AND HIGH-RIG JEEPS MAKING CAPTURES REAL.
            </p>
          </div>

          {/* Behind the scenes landscape masonry grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {btsGallery.map((item, idx) => (
              <div 
                key={idx}
                className="group relative h-[360px] rounded-3xl overflow-hidden border border-white/5 hover:border-[#556B3A]/40 bg-neutral-900 transition-all duration-550 shadow-lg"
              >
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-750"
                />
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ================= SECTION 10: CAMERA BAG BLUEPRINT ================= */}
      <section className="relative py-24 sm:py-32 bg-[#0D0F0E]">
        <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8">
          
          <div className="flex flex-col lg:flex-row items-baseline justify-between mb-12">
            <div>
              <h2 className="font-serif font-light text-4xl sm:text-5xl uppercase tracking-tighter text-[#F3F0E8] mt-2">
                What's In My Camera Bag
              </h2>
            </div>
            
            {/* Filter buttons */}
            <div className="flex flex-wrap gap-2 mt-6 lg:mt-0">
              {["all", "bodies", "lenses", "accessories", "field-gear"].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveGearCategory(cat)}
                  className={`py-1.5 px-4 rounded-full font-mono text-[10px] uppercase tracking-widest transition-all cursor-pointer ${
                    activeGearCategory === cat 
                      ? "bg-[#556B3A] text-[#F3F0E8] font-bold" 
                      : "bg-neutral-900 border border-white/10 text-white/60 hover:text-white"
                  }`}
                >
                  {cat.replace("-", " ")}
                </button>
              ))}
            </div>
          </div>

          {/* Dynamic grid cards with images */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredGear.map((gear, idx) => (
                <motion.div
                  layout
                  key={gear.name}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className="p-5 rounded-3xl bg-neutral-900/20 border border-white/5 hover:border-[#556B3A]/30 hover:bg-[#556B3A]/3 hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group"
                >
                  <div className="space-y-4">
                    {/* Gear Product Image */}
                    <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-black border border-white/5">
                      <img
                        src={(gear as any).imageUrl}
                        alt={gear.name}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-103 transition-all duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent opacity-80" />
                    </div>

                    <div className="space-y-2">
                      <h4 className="font-serif font-light text-sm uppercase text-[#F3F0E8] group-hover:text-white transition-colors">
                        {gear.name}
                      </h4>
                      <span className="font-mono text-[9px] text-[#556B3A] block uppercase font-medium tracking-wide">{gear.spec}</span>
                      <p className="font-sans text-xs text-[#B4B4AE] leading-relaxed font-light">
                        {gear.use}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

        </div>
      </section>

      {/* ================= FINAL CONTACT CTA: LET'S WORK TOGETHER ================= */}
      <section id="about-contact-section" className="relative py-24 sm:py-32 bg-[#0D0F0E]">
        <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* Split Left Column: Info card */}
            <div className="lg:col-span-12 xl:col-span-5 space-y-6">
              
              <h2 className="font-serif font-light text-4xl sm:text-5xl lg:text-7xl uppercase tracking-tighter text-[#F3F0E8] leading-none">
                Let's Work Together
              </h2>

              <p className="font-sans text-sm sm:text-base text-[#F3F0E8]/70 leading-relaxed">
                Ready to collaborate on pristine nature stories? Please log your specific request. Our technical staff operates 24-hour schedules reviewing exact specifications.
              </p>

            </div>

            {/* Split Right Column: Native Interactive Form */}
            <div className="lg:col-span-12 xl:col-span-7 bg-[#0D0F0E]/40 p-6 sm:p-10 rounded-3xl border border-white/5">
              
              {inquirySubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 text-center space-y-4"
                >
                  <CheckCircle2 className="w-12 h-12 text-[#556B3A] mx-auto" />
                  <h3 className="font-serif font-light text-2xl uppercase tracking-tighter text-white">Inquiry Received Successfully</h3>
                  <p className="font-sans text-xs text-[#F3F0E8]/60 max-w-sm mx-auto leading-relaxed">
                    Thank you. Your inquiry has been received. Yashas & Team will issue certified response catalogs to your inbox shortly.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleInquirySubmit} className="space-y-6">

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="font-mono text-[10px] uppercase tracking-wider text-[#F3F0E8]/40 block mb-2">Name or Agency</label>
                      <input 
                        type="text" 
                        required
                        value={senderName}
                        onChange={(e) => setSenderName(e.target.value)}
                        placeholder="e.g. Smithsonian Media" 
                        className="w-full bg-neutral-900/60 text-white placeholder-white/30 border border-white/10 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-[#556B3A]/50"
                      />
                    </div>
                    <div>
                      <label className="font-mono text-[10px] uppercase tracking-wider text-[#F3F0E8]/40 block mb-2">Inbox Email</label>
                      <input 
                        type="email" 
                        required
                        value={senderEmail}
                        onChange={(e) => setSenderEmail(e.target.value)}
                        placeholder="agency@example.com" 
                        className="w-full bg-neutral-900/60 text-white placeholder-white/30 border border-white/10 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-[#556B3A]/50"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="font-mono text-[10px] uppercase tracking-wider text-[#F3F0E8]/40 block mb-2">Dossier Narrative Description</label>
                    <textarea 
                      rows={4}
                      required
                      value={senderMsg}
                      onChange={(e) => setSenderMsg(e.target.value)}
                      placeholder="Specify size requirements, reserve seats for workshops, or license terms in high-active regions..." 
                      className="w-full bg-neutral-900/60 text-white placeholder-white/30 border border-white/10 rounded-xl p-4 text-xs focus:outline-none focus:border-[#556B3A]/50 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 rounded-full bg-[#556B3A] hover:bg-[#647B45] text-[#F3F0E8] font-sans font-bold text-xs tracking-wider uppercase transition-colors cursor-pointer text-center flex items-center justify-center space-x-2"
                  >
                    <span>Submit Inquiry</span>
                    <ArrowUpRight className="w-4 h-4 text-[#F3F0E8]" />
                  </button>

                </form>
              )}

            </div>

          </div>

        </div>
      </section>

    </div>
  );
}
