import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Compass, Calendar, Users, ArrowUpRight, CheckCircle2, Ticket, X, MapPin, Sparkles, BookOpen } from "lucide-react";

interface Expedition {
  id: string;
  title: string;
  location: string;
  date: string;
  duration: string;
  focus: string;
  spotsLeft: number;
  price: string;
  imageUrl: string;
  itinerary: string[];
  details: string;
  focusList: string[];
}

const EXPEDITIONS_DATA: Expedition[] = [
  {
    id: "nagarhole",
    title: "Nagarhole Wilderness Guiding",
    location: "Nagarhole National Park, Karnataka",
    date: "September - November 2026",
    duration: "3 Days / 2 Nights",
    focus: "Deciduous forest shadow exposure correction",
    spotsLeft: 3,
    price: "₹1,85,000",
    imageUrl: "/images/leopard-5.png",
    details: "Nagarhole hosts one of the highest densities of Royal Bengal Tigers in Asia. We will explore dry deciduous teak woodlands and dense riverine bamboo thickets using custom-configured open top 4x4 safaris. Yashas's personal trackers will scan forest alarms to place you in the ultimate light vector before tigers emerge.",
    focusList: [
      "Deciduous forest shadow exposure correction",
      "Anticipating predator walking vectors",
      "High contrast lighting ratios in tall teak woods"
    ],
    itinerary: [
      "Day 1: Arrival & Evening Track — Deciphering alarm calls on dry forest borders.",
      "Day 2: Morning & Evening Safaris — Tracking dominant male territory markers.",
      "Day 3: Dawn patrol & Departure — High speed panning practice on bounding deer herds."
    ]
  },
  {
    id: "black-panther",
    title: "Black Panther Expedition",
    location: "Kabini Forest Reserve, Karnataka",
    date: "December 2026 - February 2027",
    duration: "4 Days / 3 Nights",
    focus: "Extreme low-light canopy autofocus calibration",
    spotsLeft: 2,
    price: "₹3,15,000",
    imageUrl: "/images/black-leopard-5.png",
    details: "The world's most coveted wildlife shot resides in the moist deciduous canopy of Kabini. This expedition is entirely focused on melanistic predator tracking. We utilize ultra-silent shutters and customized gimbal heads to capture the absolute contrast of Saya—the shadow walker of Kabini.",
    focusList: [
      "Extreme low-light canopy autofocus calibration",
      "Monochrome contrast framing under monsoonal cloud layers",
      "Silent electronic shutter configurations for close primates"
    ],
    itinerary: [
      "Day 1: Tactical setup & canopy analysis — Adjusting high ISO noise limits.",
      "Day 2: Intensive loop tracks — Positioned exclusively underneath monkey nesting branches.",
      "Day 3: Deep forest patrol — Scanning historical mating corridors.",
      "Day 4: Monsoonal mist shoot & Wrap-up."
    ]
  },
  {
    id: "ranganthittu",
    title: "Ranganthittu Bird Sanctuary",
    location: "Srirangapatna, Karnataka",
    date: "March - May 2027",
    duration: "1 Full Day Masterclass",
    focus: "Avian flight panning and tracking locks",
    spotsLeft: 4,
    price: "₹80,000",
    imageUrl: "/images/bird-6.png",
    details: "Ranganthittu is an spectacular cluster of small islets on the River Cauvery, nesting thousands of rare pelicans, openbill storks, spoonbills, and hawk eagles. We charter private rowboats to glide soundlessly past nesting high-limestone rocks, framing birds mid-flight with water spray reflection bokeh.",
    focusList: [
      "Avian flight panning and tracking locks",
      "Reflective water splash highlight prevention",
      "Using custom bokeh masks from low rowboats"
    ],
    itinerary: [
      "06:30 AM: Dawn boat launch — Framing nesting colonies with morning mist.",
      "10:30 AM: Low angle reflection analysis — Crocodiles basking on sandbanks.",
      "02:00 PM: High speed wing panning training.",
      "05:30 PM: Golden hour backlight flights — River wrap up."
    ]
  }
];

interface MyClientsProps {
  setCurrentPage?: (page: string) => void;
}

export default function MyClients({ setCurrentPage }: MyClientsProps = {}) {
  const [successBookingId, setSuccessBookingId] = useState<string | null>(null);
  const [viewingDetailsExp, setViewingDetailsExp] = useState<Expedition | null>(null);
  const [isEnquiring, setIsEnquiring] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleBooking = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <section id="expeditions" className="relative py-24 sm:py-32 overflow-hidden bg-[#0D0F0E] text-[#F3F0E8]">
      <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8">
        
        {/* Section Header */}
        <div className="border-b border-white/5 pb-10 mb-16">
          <h2 className="font-serif font-light text-4xl sm:text-5xl lg:text-7xl uppercase tracking-wider text-[#F3F0E8] mt-4">
            Join Me In The Wild
          </h2>
        </div>

        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-10">
          {EXPEDITIONS_DATA.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="group relative flex flex-col justify-between h-full rounded-2xl border border-[rgba(85,107,58,0.15)] bg-[#141617]/10 hover:border-[#556B3A]/30 overflow-hidden transition-all duration-350"
            >
              
              {/* Image Frame with dark bottom bar */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
                <img
                  src={exp.imageUrl}
                  alt={exp.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover opacity-70 group-hover:scale-102 transition-transform duration-700"
                />
                
                {/* Available seats alerts */}
                <span className="absolute top-4 right-4 z-10 font-mono text-[9px] uppercase tracking-wider py-1 px-3 rounded-full bg-red-950/80 text-red-200 border border-red-500/20 font-bold">
                  {exp.spotsLeft} Seats Left
                </span>

                <div className="absolute inset-0 bg-gradient-to-t from-[#0D0F0E] via-transparent to-transparent"></div>
              </div>

              {/* Specification Meta panel info */}
              <div className="p-6 sm:p-8 flex-grow flex flex-col justify-between bg-[#141617]/20">
                <div>
                  <div className="flex items-center space-x-2 text-[#556B3A] mb-3">
                    <Compass className="w-3.5 h-3.5 text-[#556B3A]" />
                    <span className="font-mono text-[9px] uppercase tracking-widest">{exp.location}</span>
                  </div>

                  <h3 className="font-serif font-light text-xl sm:text-2xl uppercase tracking-wider text-[#F3F0E8] group-hover:text-[#556B3A] transition-colors mb-4 block pb-1">
                    {exp.title}
                  </h3>

                  <div className="space-y-4 mb-6 border-b border-white/5 pb-6">
                    <div className="flex items-center text-xs text-[#B4B4AE]">
                      <Calendar className="w-4 h-4 text-[#556B3A] mr-2.5 shrink-0" />
                      <span className="font-sans font-medium text-[#B4B4AE]">{exp.date} • ({exp.duration})</span>
                    </div>

                    <div className="flex items-start text-xs text-[#B4B4AE]">
                      <Users className="w-4 h-4 text-[#556B3A] mr-2.5 mt-0.5 shrink-0" />
                      <div>
                        <span className="font-mono text-[9px] uppercase tracking-widest text-[#B4B4AE]/30 block mb-0.5">Expeditor Focus</span>
                        <span className="font-sans text-[#B4B4AE] leading-relaxed text-xs line-clamp-2">{exp.focus}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    onClick={() => {
                      if (setCurrentPage) {
                        setCurrentPage("guiding-" + exp.id);
                        window.scrollTo(0, 0);
                      } else {
                        setViewingDetailsExp(exp);
                        setIsEnquiring(false);
                        setIsSubmitted(false);
                      }
                    }}
                    className="w-full py-3 px-6 rounded-full bg-[#556B3A] hover:bg-[#647B45] text-[#F3F0E8] font-mono text-xs uppercase font-bold tracking-widest transition-all cursor-pointer text-center"
                  >
                    View Details
                  </button>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>

      {/* Viewing Details overlay modal popup */}
      <AnimatePresence>
        {viewingDetailsExp && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex justify-center items-center bg-black/95 p-4 pt-24 pb-8 sm:p-8 sm:pt-28 backdrop-blur-md"
          >
            <div className="absolute inset-0 cursor-zoom-out" onClick={() => setViewingDetailsExp(null)}></div>

            <motion.div
              initial={{ scale: 0.96, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: 15 }}
              className="relative w-full max-w-5xl rounded-3xl bg-[#141617]/95 border border-[#556B3A]/15 overflow-hidden shadow-2xl z-10 flex flex-col md:flex-row h-full max-h-[90vh] md:max-h-[85vh]"
            >
              {/* Close Button left over absolute */}
              <button
                onClick={() => setViewingDetailsExp(null)}
                className="absolute top-4 right-4 p-2.5 rounded-full bg-black/70 border border-white/10 text-[#F3F0E8] hover:text-[#556B3A] transition-colors z-20 cursor-pointer backdrop-blur-sm"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Left Side: Image */}
              <div className="relative w-full md:w-[45%] h-64 md:h-auto bg-[#0D0F0E] shrink-0">
                <img
                  src={viewingDetailsExp.imageUrl}
                  alt={viewingDetailsExp.title}
                  referrerPolicy="no-referrer"
                  style={{ objectPosition: viewingDetailsExp.imageUrl.includes('Black Leopard') ? '85% top' : 'center' }}
                  className="w-full h-full object-cover opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-[#141617]/95 via-transparent to-transparent pointer-events-none"></div>
              </div>

              {/* Right Side: Content & Form */}
              <div className="w-full md:w-[55%] p-6 sm:p-8 md:p-10 lg:p-12 space-y-8 overflow-y-auto flex flex-col custom-scrollbar">
                {!isSubmitted ? (
                  <>
                    <div className="border-b border-white/5 pb-5">
                      <span className="font-mono text-[10px] uppercase tracking-widest text-[#556B3A] block mb-2 font-semibold">
                        {viewingDetailsExp.location}
                      </span>
                      <h3 className="font-serif font-light text-3xl sm:text-4xl lg:text-5xl uppercase tracking-wider text-[#F3F0E8] leading-tight">
                        {viewingDetailsExp.title}
                      </h3>
                      <p className="font-mono text-xs text-[#B4B4AE]/70 mt-3 md:mt-4">
                        {viewingDetailsExp.date} • {viewingDetailsExp.duration} • {viewingDetailsExp.price}
                      </p>
                    </div>

                    {/* Protocol Details */}
                    <div>
                      <p className="font-sans text-sm sm:text-base leading-relaxed text-[#B4B4AE]">
                        {viewingDetailsExp.details}
                      </p>
                    </div>

                    {/* Masterclass Targets */}
                    <div className="p-6 rounded-2xl bg-[#0D0F0E] border border-[rgba(85,107,58,0.15)] shrink-0">
                      <h4 className="font-mono text-[10px] text-[#556B3A] uppercase tracking-widest mb-4 font-bold">Masterclass Targets</h4>
                      <ul className="space-y-3">
                        {viewingDetailsExp.focusList.map((target, idx) => (
                          <li key={idx} className="flex items-start text-xs sm:text-sm text-[#B4B4AE]">
                            <CheckCircle2 className="w-4 h-4 text-[#556B3A] mr-3 mt-0.5 shrink-0" />
                            <span>{target}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Day-by-day Itinerary */}
                    <div className="space-y-4">
                      <span className="font-mono text-[10px] uppercase tracking-widest text-[#B4B4AE]/40 block font-bold">
                        Curated Itinerary Blueprint
                      </span>
                      
                      <div className="space-y-4 pt-2">
                        {viewingDetailsExp.itinerary.map((day, i) => (
                          <div key={i} className="flex gap-4 items-start text-xs sm:text-sm border-l border-white/5 pl-5 ml-1.5 relative">
                            <div className="absolute left-[-5px] top-1.5 w-2 h-2 rounded-full bg-[#556B3A]" />
                            <span className="font-sans text-[#B4B4AE] leading-relaxed">{day}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Enquiry Form */}
                    <div className="pt-6  shrink-0 pb-4">
                      <div className="mb-5">
                        <h4 className="font-mono text-[11px] uppercase tracking-widest text-[#F3F0E8] font-bold">Secure Your Allocation</h4>
                      </div>
                      <form onSubmit={handleBooking} className="space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="space-y-1.5">
                            <label className="font-mono text-[9px] uppercase tracking-widest text-[#B4B4AE]/70 block">Full Name</label>
                            <input required type="text" className="w-full bg-[#0D0F0E] border border-white/5 rounded-lg px-4 py-3 text-xs text-[#F3F0E8] focus:border-[#556B3A] focus:outline-none transition-colors" placeholder="Jane Doe" />
                          </div>
                          <div className="space-y-1.5">
                            <label className="font-mono text-[9px] uppercase tracking-widest text-[#B4B4AE]/70 block">Email Address</label>
                            <input required type="email" className="w-full bg-[#0D0F0E] border border-white/5 rounded-lg px-4 py-3 text-xs text-[#F3F0E8] focus:border-[#556B3A] focus:outline-none transition-colors" placeholder="jane@example.com" />
                          </div>
                        </div>
                        <div className="space-y-1.5">
                          <label className="font-mono text-[9px] uppercase tracking-widest text-[#B4B4AE]/70 block">Phone Number (Optional)</label>
                          <input type="tel" className="w-full bg-[#0D0F0E] border border-white/5 rounded-lg px-4 py-3 text-xs text-[#F3F0E8] focus:border-[#556B3A] focus:outline-none transition-colors" placeholder="+1..." />
                        </div>
                        <div className="pt-3">
                          <button
                            type="submit"
                            className="w-full font-bold py-3.5 px-6 rounded-xl bg-[#556B3A] text-[#F3F0E8] hover:bg-[#647B45] transition-all font-mono text-[11px] uppercase cursor-pointer text-center"
                          >
                            Submit Enquiry Request
                          </button>
                        </div>
                      </form>
                    </div>
                  </>
                ) : (
                  <div className="py-12 flex-1 flex flex-col items-center justify-center text-center">
                    <div className="w-20 h-20 rounded-full bg-[#556B3A]/20 flex items-center justify-center mb-8">
                      <CheckCircle2 className="w-10 h-10 text-[#556B3A]" />
                    </div>
                    <h3 className="font-serif font-light text-3xl uppercase tracking-wider text-[#F3F0E8] mb-4">
                      Enquiry Received
                    </h3>
                    <p className="font-sans text-base text-[#B4B4AE] leading-relaxed max-w-sm mb-10">
                      Thank you for your interest in {viewingDetailsExp.title}. The internal team will coordinate with you in 24-48hrs for confirmation.
                    </p>
                    <button
                      onClick={() => setViewingDetailsExp(null)}
                      className="font-bold py-3.5 px-10 rounded-full bg-[#556B3A] text-[#F3F0E8] hover:bg-[#647B45] transition-all font-mono text-[11px] uppercase cursor-pointer"
                    >
                      Return to Expeditions
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
