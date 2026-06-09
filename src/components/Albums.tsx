import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ZoomIn, Compass, Camera, Cpu } from "lucide-react";

interface WildlifePhoto {
  id: string;
  title: string;
  description: string;
  categories: string[]; // e.g. ["Big Cats", "Black & White Wildlife"]
  imageUrl: string;
  location: string;
  camera: string;
  lens: string;
  aperture: string;
  shutter: string;
  iso: string;
}

const GALLERY_DATA: WildlifePhoto[] = [
  {
    id: "black-leopard",
    title: "Kabini's Shadow",
    description: "The legendary melanistic leopard of Kabini crawling soundlessly down an ancient teak tree, his glowing emerald eyes piercing through the heavy monsoon forest canopy. An extremely rare moment of direct eye contact.",
    categories: ["Big Cats", "Black & White Wildlife"],
    imageUrl: "/images/black-leopard-1.png",
    location: "Kabini Forest, Karnataka, India",
    camera: "Sony Alpha 1",
    lens: "FE 600mm f/4 GM OSS",
    aperture: "f/4.0",
    shutter: "1/800s",
    iso: "1250"
  },
  {
    id: "bengal-tiger",
    title: "The Sovereign of Ranthambore",
    description: "A dominant Royal Bengal Tiger stepping majestically through the tall, dry golden grass at dawn. The warm golden light and early morning haze highlight the dense patterning of his coat as he patrols his wild territory.",
    categories: ["Big Cats"],
    imageUrl: "/images/tiger-1.png",
    location: "Ranthambore Tiger Reserve, India",
    camera: "Sony Alpha 1",
    lens: "FE 400mm f/2.8 GM OSS",
    aperture: "f/2.8",
    shutter: "1/1000s",
    iso: "640"
  },
  {
    id: "snow-leopard",
    title: "The Ghost of Spiti",
    description: "A magnificent Snow Leopard scanning the sheer valleys of the Himalayas from an icy cliff edge at 4,000 meters altitude. His beautiful thick coat provides flawless natural camouflage against the slate rocks.",
    categories: ["Big Cats", "Mammals"],
    imageUrl: "/images/leopard-1.png",
    location: "Spiti Valley, Himachal Pradesh, India",
    camera: "Sony Alpha 9 III",
    lens: "FE 200-600mm f/5.6-6.3 G OSS",
    aperture: "f/6.3",
    shutter: "1/1600s",
    iso: "400"
  },
  {
    id: "asian-elephant",
    title: "The River Guardian",
    description: "An ancient, massive Indian tusker emerging from a thick morning fog as he crosses a pristine forest river. The mist and sparkling water spray create an atmosphere of profound geological peace.",
    categories: ["Mammals"],
    imageUrl: "/images/elephant-1.png",
    location: "Corbett National Park, Uttarakhand, India",
    camera: "Sony Alpha 7R V",
    lens: "FE 300mm f/2.8 GM OSS",
    aperture: "f/2.8",
    shutter: "1/640s",
    iso: "800"
  },
  {
    id: "hawk-eagle",
    title: "Crested Hawk Wings of Prey",
    description: "A Crested Hawk Eagle in laser-sharp focus as he lands on an ancient forest pillar, wings symmetrically flared. The background holds a soft, painterly autumn woodland bokeh.",
    categories: ["Birds"],
    imageUrl: "/images/bird-1.png",
    location: "Bandipur National Park, India",
    camera: "Sony Alpha 1",
    lens: "FE 600mm f/4 GM OSS + 1.4x Teleconverter",
    aperture: "f/5.6",
    shutter: "1/2500s",
    iso: "1000"
  }
];

const CATEGORIES = ["All", "Big Cats", "Birds", "Mammals", "Black & White Wildlife"];

export default function Albums() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activePhoto, setActivePhoto] = useState<WildlifePhoto | null>(null);

  // Filter items based on active tab
  const filteredPhotos = selectedCategory === "All"
    ? GALLERY_DATA
    : GALLERY_DATA.filter(photo => photo.categories.includes(selectedCategory));

  return (
    <section id="albums" className="relative py-24 sm:py-32 overflow-hidden bg-[#0D0F0E]">
      <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row items-end justify-between border-b border-white/5 pb-10 mb-16">
          <div className="max-w-2xl mb-8 md:mb-0">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#556B3A]">
              Signature Wilderness Gallery
            </span>
            <h2 className="font-serif font-light text-4xl sm:text-5xl lg:text-7xl uppercase tracking-wider text-[#F3F0E8] mt-4">
              Featured Work
            </h2>
          </div>
          <div className="max-w-md">
            <p className="font-sans text-sm sm:text-base leading-relaxed text-[#B4B4AE] uppercase tracking-wide">
              EVERY HIGH-RESOLUTION CAPTURE REPRESENTS HUNDREDS OF HOURS OF COMPASSIONATE TRACKING, ABSOLUTE STILLNESS, AND GEOLOGICAL WONDER.
            </p>
          </div>
        </div>

        {/* Categories Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12 sm:mb-16">
          {CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`relative py-2.5 px-5 sm:px-7 rounded-full text-xs font-mono uppercase tracking-widest transition-all duration-300 cursor-pointer border ${
                  isActive 
                    ? "border-[#556B3A] text-[#F3F0E8] bg-[#556B3A]" 
                    : "border-white/5 bg-[#141617]/30 text-[#B4B4AE]/60 hover:text-[#556B3A] hover:border-[#556B3A]/20"
                }`}
              >
                <span>{cat}</span>
              </button>
            );
          })}
        </div>

        {/* Gallery Grid (Cinematic Responsive Layout like Portfolio) */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredPhotos.map((photo) => (
              <motion.div
                key={photo.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                whileHover={{ y: -6 }}
                onClick={() => setActivePhoto(photo)}
                className="group cursor-pointer flex flex-col h-full bg-[#141617]/10 border border-[rgba(85,107,58,0.15)] hover:border-[#556B3A]/35 rounded-2xl overflow-hidden transition-all duration-500 hover:shadow-[0_12px_45px_rgba(0,0,0,0.7)]"
              >
                {/* Image Frame - NO top-left location badge */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-950">
                  <img
                    src={photo.imageUrl}
                    alt={photo.title}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  
                  {/* Hover visual details overlay */}
                  <div className="absolute inset-0 bg-neutral-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="p-4 rounded-full bg-neutral-950/80 border border-white/10 text-[#556B3A] shadow-xl transform scale-90 group-hover:scale-100 transition-transform">
                      <ZoomIn className="w-5 h-5" />
                    </div>
                  </div>
                </div>

                {/* Text area - NO tags, NO Alpha 600mm text, NO compare specs */}
                <div className="p-6 sm:p-8 flex-grow flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif font-light text-xl sm:text-2xl uppercase tracking-wider text-[#F3F0E8] group-hover:text-[#556B3A] transition-colors mb-3">
                      {photo.title}
                    </h3>

                    <p className="font-sans text-xs sm:text-sm text-[#B4B4AE] leading-relaxed">
                      {photo.description}
                    </p>
                  </div>

                  {/* Clean understated action separator line */}
                  <div className="mt-6 pt-4  flex items-center justify-between text-xs font-mono text-[#B4B4AE]/30 uppercase tracking-widest">
                    <span>ARCHIVAL CAPTURE</span>
                    <span className="text-[#556B3A] font-semibold">VIEW DETAILS →</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>

      {/* Lightbox Overlay */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 sm:p-6 md:p-8 backdrop-blur-xl overflow-y-auto"
          >
            {/* Click backdrop to exit */}
            <div className="absolute inset-0 cursor-zoom-out" onClick={() => setActivePhoto(null)}></div>

            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              transition={{ type: "spring", damping: 28, stiffness: 170 }}
              className="relative w-full max-w-6xl rounded-3xl bg-[#141617]/95 border border-[#556B3A]/15 overflow-hidden shadow-2xl z-10 grid grid-cols-1 lg:grid-cols-12 max-h-[90vh] lg:max-h-none"
            >
              {/* Close Button */}
              <button
                onClick={() => setActivePhoto(null)}
                className="absolute top-4 right-4 p-2.5 rounded-full bg-black/70 backdrop-blur-md border border-white/10 text-[#F3F0E8] hover:text-[#556B3A] transition-colors z-35 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Landscape Image Side */}
              <div className="relative lg:col-span-8 bg-black flex items-center justify-center p-2 min-h-[300px] sm:min-h-[400px] lg:h-[650px]">
                <img
                  src={activePhoto.imageUrl}
                  alt={activePhoto.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain max-h-[50vh] lg:max-h-full rounded-2xl"
                />
              </div>

              {/* Informative Specs & Story Panel */}
              <div className="p-6 sm:p-8 lg:p-10 lg:col-span-4 flex flex-col justify-between bg-neutral-950/60 border-t lg:border-t-0 lg:border-l border-white/5 overflow-y-auto">
                <div>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {activePhoto.categories.map(cat => (
                      <span key={cat} className="font-mono text-[9px] uppercase tracking-widest text-[#556B3A] bg-[#556B3A]/10 border border-[#556B3A]/20 px-2.5 py-1 rounded-full">
                        {cat}
                      </span>
                    ))}
                  </div>

                  <h3 className="font-serif font-light text-3xl uppercase tracking-wider text-[#F3F0E8] mb-4">
                    {activePhoto.title}
                  </h3>

                  <p className="font-sans text-xs sm:text-sm leading-relaxed text-[#B4B4AE] mb-6">
                    {activePhoto.description}
                  </p>

                  <div className=" pt-6 space-y-4">
                    <h4 className="font-mono text-[10px] text-[#B4B4AE]/30 uppercase tracking-[0.2em] mb-4">
                      EXIF / Field Blueprint
                    </h4>
                    
                    {/* Location Row */}
                    <div className="flex items-center space-x-3 text-xs">
                      <Compass className="w-4 h-4 text-[#556B3A] shrink-0" />
                      <div>
                        <span className="font-mono text-[9px] uppercase text-[#B4B4AE]/40 block">Location</span>
                        <span className="font-sans text-[#F3F0E8]/90">{activePhoto.location}</span>
                      </div>
                    </div>

                    {/* Camera */}
                    <div className="flex items-center space-x-3 text-xs">
                      <Camera className="w-4 h-4 text-[#556B3A] shrink-0" />
                      <div>
                        <span className="font-mono text-[9px] uppercase text-[#B4B4AE]/40 block">Camera Equipment</span>
                        <span className="font-sans text-[#F3F0E8]/90">{activePhoto.camera}</span>
                      </div>
                    </div>

                    {/* Lens and EXIF setting block */}
                    <div className="flex items-center space-x-3 text-xs">
                      <Cpu className="w-4 h-4 text-[#556B3A] shrink-0" />
                      <div>
                        <span className="font-mono text-[9px] uppercase text-[#B4B4AE]/40 block">Lens System & EXIF</span>
                        <span className="font-sans text-[#F3F0E8]/90 block mb-1">{activePhoto.lens}</span>
                        <span className="font-mono text-[10px] text-[#556B3A] font-semibold">
                          {activePhoto.aperture} • {activePhoto.shutter} • ISO {activePhoto.iso}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-6  flex gap-3">
                  <button
                    onClick={() => setActivePhoto(null)}
                    className="flex-1 py-3 px-6 rounded-full border border-white/10 hover:border-[#556B3A]/50 bg-neutral-900 text-[#F3F0E8]/90 font-sans font-semibold text-xs tracking-widest uppercase transition-all duration-300 cursor-pointer text-center animate-fade-in"
                  >
                    Back to Gallery
                  </button>
                  <button
                    onClick={() => {
                      setActivePhoto(null);
                      const el = document.getElementById("contact");
                      el?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="py-3 px-6 rounded-full bg-[#556B3A] text-[#F3F0E8] hover:bg-[#647B45] font-sans font-semibold text-xs tracking-widest uppercase transition-all duration-300 cursor-pointer text-center shadow-sm"
                  >
                    Print Inquiry
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
