import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Compass, Sparkles, ZoomIn, X, Clock, Eye, ArrowUpRight } from "lucide-react";

interface SignaturePhoto {
  id: string;
  title: string;
  location: string;
  story: string;
  imageUrl: string;
  camera: string;
  lens: string;
  exif: string;
  galleryImages?: string[];
}

const SIGNATURE_PHOTOS: SignaturePhoto[] = [
  {
    id: "black-panther-sig",
    title: "Kabini's Shadow Dancer",
    location: "Kabini Forest, Karnataka, India",
    story: "Four days of monsoon rain. Nine consecutive safaris. Forty seconds of eye contact. The black panther descended from a teak tree moments before sunset.",
    imageUrl: "/images/black-leopard-2.png",
    camera: "Sony Alpha 1",
    lens: "FE 600mm f/4 GM OSS",
    exif: "f/4.0 • 1/800s • ISO 1250",
    galleryImages: [
      "/images/black-leopard-2.png",
      "/images/black-leopard-1.png",
      "/images/black-leopard-3.png",
      "/images/black-leopard-4.png",
      "/images/black-leopard-5.png",
      "/images/black-leopard-6.png",
      "/images/black-leopard-7.png"
    ]
  },
  {
    id: "bengal-tiger-sig",
    title: "The Sovereign",
    location: "Ranthambore Reserve, Rajasthan, India",
    story: "Tracked through alarm calls echoing across the valley. The leopard appeared between two granite boulders for less than a minute before disappearing into the forest.",
    imageUrl: "/images/leopard-1.png",
    camera: "Sony Alpha 1",
    lens: "FE 400mm f/2.8 GM OSS",
    exif: "f/2.8 • 1/1000s • ISO 640",
    galleryImages: [
      "/images/leopard-1.png",
      "/images/leopard-2.png",
      "/images/leopard-3.png",
      "/images/leopard-4.png",
      "/images/leopard-5.png",
      "/images/leopard-6.png",
      "/images/leopard-7.png"
    ]
  },
  {
    id: "snow-leopard-sig",
    title: "THE SILENT TITAN",
    location: "Spiti Valley, Himalayas, India",
    story: "Emerging through golden grasslands as the first light touched the forest edge.",
    imageUrl: "/images/elephant-1.png",
    camera: "Sony Alpha 9 III",
    lens: "FE 200-600mm f/5.6-6.3 G",
    exif: "f/6.3 • 1/1600s • ISO 400",
    galleryImages: [
      "/images/elephant-1.png",
      "/images/elephant-2.png",
      "/images/elephant-3.png",
      "/images/elephant-4.png",
      "/images/elephant-5.png",
      "/images/elephant-6.png",
      "/images/elephant-7.png"
    ]
  },
  {
    id: "elephant-sig",
    title: "The River Guardian",
    location: "Corbett National Park, Uttarakhand, India",
    story: "The river crossing lasted less than thirty seconds. A solitary tusker emerged from the fog and vanished into the sal forest before the light could change.",
    imageUrl: "/images/tiger-1.png",
    camera: "Sony Alpha 7R V",
    lens: "FE 300mm f/2.8 GM OSS",
    exif: "f/2.8 • 1/640s • ISO 800",
    galleryImages: [
      "/images/tiger-1.png",
      "/images/tiger-2.png",
      "/images/tiger-3.png",
      "/images/tiger-4.png",
      "/images/tiger-5.png",
      "/images/tiger-6.png",
      "/images/tiger-7.png"
    ]
  },
  {
    id: "eagle-sig",
    title: "Crested Hawk Precision",
    location: "Bandipur Forest, India",
    story: "Crested Hawk Eagle executing a silent landing on an ancient branch. Perfect wing symmetry captured at peak action threshold.",
    imageUrl: "/images/bird-1.png",
    camera: "Sony Alpha 1",
    lens: "600mm f/4 + 1.4x Teleconverter",
    exif: "f/5.6 • 1/2500s • ISO 1000",
    galleryImages: [
      "/images/bird-1.png",
      "/images/bird-2.png",
      "/images/bird-3.png",
      "/images/bird-4.png",
      "/images/bird-5.png",
      "/images/bird-6.png",
      "/images/bird-7.png"
    ]
  }
];

export default function SignatureCollection() {
  const [activePhoto, setActivePhoto] = useState<SignaturePhoto | null>(null);
  const [activeGalleryImage, setActiveGalleryImage] = useState<string | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-rotate the active encounter carousel when not viewing a lightbox modal
  useEffect(() => {
    if (!activePhoto) {
      const timer = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % SIGNATURE_PHOTOS.length);
      }, 4000);
      return () => clearInterval(timer);
    }
  }, [activePhoto]);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (activePhoto && activePhoto.galleryImages && activePhoto.galleryImages.length > 0) {
      timer = setInterval(() => {
        setActiveGalleryImage((prevImage) => {
          if (!prevImage) return activePhoto.galleryImages![0];
          const currentIndex = activePhoto.galleryImages!.indexOf(prevImage);
          const nextIndex = (currentIndex + 1) % activePhoto.galleryImages!.length;
          return activePhoto.galleryImages![nextIndex];
        });
      }, 4000);
    }
    return () => clearInterval(timer);
  }, [activePhoto]);

  const handleOpenPhoto = (photo: SignaturePhoto) => {
    setActivePhoto(photo);
    setActiveGalleryImage(photo.imageUrl);
  };

  const handleClose = () => {
    setActivePhoto(null);
    setActiveGalleryImage(null);
  };

  const getPosition = (index: number) => {
    const diff = (index - currentIndex + SIGNATURE_PHOTOS.length) % SIGNATURE_PHOTOS.length;
    if (diff === 0) return "center";
    if (diff === 1) return "right";
    if (diff === SIGNATURE_PHOTOS.length - 1) return "left";
    if (diff === 2) return "hiddenRight";
    return "hiddenLeft";
  };

  return (
    <section id="signature-collection" className="relative py-12 sm:py-16 overflow-hidden bg-[#0D0F0E] text-[#F3F0E8] font-sans">
      
      {/* Background Decorative glow spot */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] glow-spot pointer-events-none opacity-20"></div>

      <div className="w-full max-w-[1000px] mx-auto px-4 sm:px-6 relative z-10 text-center">
        
        {/* Core Header Section matching Join Community Style */}
        <div className="border-b border-white/5 pb-6 mb-8 max-w-[800px] mx-auto">
          
          <h2 className="font-serif font-light text-4xl sm:text-6xl uppercase tracking-wider leading-none text-[#F3F0E8]">
            Signature Encounters
          </h2>
          <p className="font-sans text-xs sm:text-sm text-[#B4B4AE] max-w-2xl mt-4 uppercase tracking-wide leading-relaxed mx-auto font-light">
            A curated anthology of peak behavioral moments and rare photographic encounters, documented with precision across ancient wild corridors.
          </p>
        </div>

        {/* Premium Banner Carousel identical to Join Community */}
        <div className="relative w-full h-[250px] sm:h-[400px] flex items-center justify-center overflow-hidden mb-4">
          {SIGNATURE_PHOTOS.map((photo, index) => {
            const position = getPosition(index);
            return (
              <motion.div
                key={photo.id}
                onClick={() => position === "center" ? handleOpenPhoto(photo) : setCurrentIndex(index)}
                className="absolute w-[75%] max-w-[600px] aspect-[16/10] sm:aspect-[16/9] rounded-3xl overflow-hidden shadow-2xl bg-black border border-white/5 origin-center cursor-pointer"
                initial={false}
                animate={position}
                variants={{
                  center: { x: "0%", scale: 1, filter: "grayscale(0%) brightness(1)", opacity: 1, zIndex: 10 },
                  left: { x: "-55%", scale: 0.85, filter: "grayscale(100%) brightness(0.4)", opacity: 0.8, zIndex: 5 },
                  right: { x: "55%", scale: 0.85, filter: "grayscale(100%) brightness(0.4)", opacity: 0.8, zIndex: 5 },
                  hiddenLeft: { x: "-100%", scale: 0.7, filter: "grayscale(100%) brightness(0)", opacity: 0, zIndex: 0 },
                  hiddenRight: { x: "100%", scale: 0.7, filter: "grayscale(100%) brightness(0)", opacity: 0, zIndex: 0 }
                }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
              >
                <img
                  src={photo.imageUrl}
                  alt={photo.title}
                  referrerPolicy="no-referrer"
                  style={{ objectPosition: photo.imageUrl.includes('black-leopard') ? '85% 10%' : 'center' }}
                  className="w-full h-full object-cover"
                />
                
                {/* Visual design overlay with subtle details */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent"></div>
                
                {/* Carousel Overlay Caption for identifying the centered card */}
                {position === "center" && (
                  <div className="absolute bottom-6 left-6 right-6 text-left flex items-end justify-between">
                    <div>
                      <span className="font-mono text-[8px] uppercase tracking-widest text-[#556B3A] font-bold block mb-1">
                        ACTIVE FIELD ENCOUNTER
                      </span>
                      <h4 className="font-serif font-light text-sm sm:text-base text-[#F3F0E8] uppercase tracking-[0.1em]">
                        {photo.title}
                      </h4>
                    </div>
                    <span className="font-mono text-[8px] text-[#B4B4AE]/70 uppercase tracking-widest border border-white/10 bg-black/60 py-1.5 px-3 rounded-full hidden sm:block">
                      ENLARGE ARTIFACT
                    </span>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

      </div>

      {/* Cinematic Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex justify-center bg-black/95 p-4 pt-28 sm:p-8 sm:pt-[110px] backdrop-blur-2xl overflow-y-auto items-start"
          >
            {/* Click backdrop to close */}
            <div className="absolute inset-0 cursor-zoom-out" onClick={handleClose} />

            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              transition={{ type: "spring", damping: 28, stiffness: 170 }}
              className="relative w-full max-w-6xl rounded-3xl bg-[#141617]/95 border border-[#556B3A]/15 overflow-hidden shadow-2xl z-10 grid grid-cols-1 md:grid-cols-12 md:max-h-[90vh]"
            >
              {/* Close Button */}
              <button
                onClick={handleClose}
                className="absolute top-4 right-4 p-2.5 rounded-full bg-black/70 backdrop-blur-md border border-white/10 text-white hover:text-[#556B3A] transition-colors z-30 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Image Pane Block */}
              <div className="relative md:col-span-8 bg-black flex flex-col min-h-[400px] md:h-[600px]">
                <div className="w-full flex-grow p-4 flex items-center justify-center overflow-hidden h-3/4">
                  <img
                    src={activeGalleryImage || activePhoto.imageUrl}
                    alt={activePhoto.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain rounded-2xl max-h-full"
                  />
                </div>
                
                {/* Thumbnails Row */}
                <div className="w-full h-1/4 max-h-[140px] px-4 py-6 overflow-x-auto flex items-center gap-4 snap-x hide-scrollbar scroll-smooth">
                  {activePhoto.galleryImages ? (
                    activePhoto.galleryImages.map((imgUrl, idx) => (
                      <button
                        key={idx}
                        onClick={() => setActiveGalleryImage(imgUrl)}
                        className={`relative flex-shrink-0 w-[70px] h-[70px] sm:w-[80px] sm:h-[80px] rounded-xl overflow-hidden cursor-pointer transition-all duration-300 snap-center ${
                          activeGalleryImage === imgUrl 
                            ? "ring-2 ring-[#556B3A] ring-offset-2 ring-offset-black opacity-100 scale-105" 
                            : "opacity-40 hover:opacity-100 grayscale hover:grayscale-0"
                        }`}
                      >
                        <img 
                          src={imgUrl}
                          alt={`${activePhoto.title} ${idx + 1}`}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))
                  ) : (
                    SIGNATURE_PHOTOS.map((photo) => (
                      <button
                        key={photo.id}
                        onClick={() => handleOpenPhoto(photo)}
                        className={`relative flex-shrink-0 w-[70px] h-[70px] sm:w-[80px] sm:h-[80px] rounded-xl overflow-hidden cursor-pointer transition-all duration-300 snap-center ${
                          activePhoto.id === photo.id 
                            ? "ring-2 ring-[#556B3A] ring-offset-2 ring-offset-black opacity-100 scale-105" 
                            : "opacity-40 hover:opacity-100 grayscale hover:grayscale-0"
                        }`}
                      >
                        <img 
                          src={photo.imageUrl}
                          alt={photo.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))
                  )}
                </div>
              </div>

              {/* Story Content Block */}
              <div className="p-6 sm:p-8 md:col-span-4 flex flex-col bg-[#141617] border-t md:border-t-0 md:border-l border-white/5 md:overflow-y-auto">
                <div className="space-y-6">
                  <div>
                    <div className="flex items-center space-x-2 text-[#F3F0E8] mb-2 font-mono text-[10px] uppercase tracking-widest">
                      <Compass className="w-3.5 h-3.5 shrink-0 text-[#556B3A]" />
                      <span>{activePhoto.location}</span>
                    </div>
                    <h3 className="font-serif font-light text-2xl uppercase tracking-wider text-[#F3F0E8]">
                      {activePhoto.title}
                    </h3>
                  </div>

                  <div className="space-y-3">
                    <span className="font-mono text-[9px] uppercase tracking-widest text-[#B4B4AE]/40 block">Field Notes</span>
                    <p className="font-sans text-xs sm:text-sm text-[#F3F0E8]/75 leading-relaxed italic border-l-2 border-[#556B3A] pl-4">
                      "{activePhoto.story}"
                    </p>
                  </div>
                </div>

                <div className="mt-8 pt-6 space-y-4">
                  <span className="font-mono text-[9px] uppercase tracking-widest text-[#B4B4AE]/40 block mb-3">Technical Details</span>
                  
                  <div className="grid grid-cols-2 gap-4 gap-y-6">
                    <div className="flex flex-col space-y-1">
                      <span className="font-mono text-[9px] text-[#B4B4AE]/60 uppercase tracking-widest">Camera</span>
                      <span className="font-sans text-xs text-[#F3F0E8]/90 font-medium">{activePhoto.camera}</span>
                    </div>
                    <div className="flex flex-col space-y-1">
                      <span className="font-mono text-[9px] text-[#B4B4AE]/60 uppercase tracking-widest">Lens</span>
                      <span className="font-sans text-xs text-[#F3F0E8]/90 font-medium">{activePhoto.lens}</span>
                    </div>
                    <div className="flex flex-col space-y-1 col-span-2">
                      <span className="font-mono text-[9px] text-[#B4B4AE]/60 uppercase tracking-widest">Exif</span>
                      <span className="font-sans text-xs text-[#F3F0E8]/90 font-medium">{activePhoto.exif}</span>
                    </div>
                  </div>
                </div>

                {/* Additional Content removed as requested */}

              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
