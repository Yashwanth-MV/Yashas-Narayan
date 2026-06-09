import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ArrowRight, BookOpen, Clock, HeartHandshake } from "lucide-react";

interface EditorialStory {
  id: string;
  title: string;
  subtitle: string;
  location: string;
  readTime: string;
  imageUrl: string;
  highlight: string;
  narrative: string;
}

const STORIES: EditorialStory[] = [
  {
    id: "story-tigers",
    title: "THE QUEEN OF BANDHAVGARH",
    subtitle: "Solo's Legacy in the Sal Woodlands",
    location: "BANDHAVGARH TIGER RESERVE",
    readTime: "",
    imageUrl: "/images/tiger-2.png",
    highlight: "The forest fell silent long before she appeared.",
    narrative: "Alarm calls echoed from the sal forest for nearly an hour. When she finally emerged, the tigress walked directly along the track, completely unbothered by our presence. For eight minutes, the jungle belonged entirely to her."
  },
  {
    id: "story-foxes",
    title: "THE HEIR APPARENT",
    subtitle: "Resilience in the Freezing Tundra Fields",
    location: "Svalbard Archipelago, Norway",
    readTime: "",
    imageUrl: "/images/leopard-3.png",
    highlight: "Curiosity is often the first sign of confidence.",
    narrative: "Perched above the forest floor, the young leopard studied every movement. The mother remained hidden nearby, watching from deeper cover. For a few minutes, the cub revealed a glimpse of the predator it would one day become."
  },
  {
    id: "story-giants",
    title: "The Last Rainforest Giants",
    subtitle: "Canopy Keepers of the Western Ghats",
    location: "NAGARHOLE NATIONAL PARK",
    readTime: "",
    imageUrl: "/images/elephant-6.png",
    highlight: "Every step carried the memory of ancient migration routes.",
    narrative: "The tusker emerged from the edge of the rainforest shortly after sunrise. Against the backdrop of the Western Ghats, his presence transformed the landscape from scenery into wilderness. Moments like these remind us why elephants remain the architects of India's forests."
  }
];

export default function FeaturedStories() {
  const [activeStory, setActiveStory] = useState<EditorialStory | null>(null);

  return (
    <section id="wildlife-stories" className="relative py-24 sm:py-32 overflow-hidden bg-[#0D0F0E] ">
      <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8">
        
        {/* Section Header */}
        <div className="border-b border-white/5 pb-10 mb-16">
          <h2 className="font-serif font-light text-4xl sm:text-5xl lg:text-7xl uppercase tracking-wider text-[#F3F0E8] mt-4">
            FIELD JOURNALS
          </h2>
        </div>

        {/* Editorial-style Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {STORIES.map((story) => (
            <motion.div
              key={story.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              whileHover={{ y: -6 }}
              onClick={() => setActiveStory(story)}
              className="group cursor-pointer flex flex-col h-full bg-[#141617]/10 border border-[rgba(85,107,58,0.15)] hover:border-[#556B3A]/30 rounded-2xl overflow-hidden transition-all duration-350"
            >
              {/* Image Frame with dark editorial mask */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0D0F0E]">
                <img
                  src={story.imageUrl}
                  alt={story.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover opacity-80 group-hover:scale-102 transition-transform duration-700 ease-out"
                />
              </div>

              {/* Text / Summary Block */}
              <div className="p-6 sm:p-8 flex-grow flex flex-col justify-between bg-neutral-950/20">
                <div>
                  <div className="flex items-center space-x-3 text-[10px] font-mono text-[#B4B4AE]/40 mb-3">
                    <span>{story.location}</span>
                  </div>

                  <h3 className="font-serif font-light text-xl uppercase tracking-wider text-[#F3F0E8] group-hover:text-[#556B3A] transition-colors mb-4 line-clamp-2 leading-none">
                    {story.title}
                  </h3>

                  <p className="font-sans text-xs sm:text-sm text-[#B4B4AE] leading-relaxed line-clamp-3">
                    {story.subtitle}. {story.narrative}
                  </p>
                </div>

                {/* Arrow indicator bottom element */}
                <div className="mt-8 pt-4  flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-[#556B3A] group-hover:text-[#647B45]">
                  <span>Read More</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Cinematic Overlaid Drawer for Story reading */}
      <AnimatePresence>
        {activeStory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex justify-center items-center bg-black/95 p-4 pt-24 pb-8 sm:p-8 sm:pt-28 backdrop-blur-md"
          >
            {/* Click backdrop to exit screen */}
            <div className="absolute inset-0 cursor-zoom-out" onClick={() => setActiveStory(null)}></div>

            <motion.div
              initial={{ scale: 0.96, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: 20 }}
              className="relative w-full max-w-5xl rounded-3xl bg-[#141617]/95 border border-[#556B3A]/15 overflow-hidden shadow-2xl z-10 flex flex-col md:flex-row h-full max-h-[85vh] md:max-h-[700px]"
            >
              {/* Close Button left over absolute */}
              <button
                onClick={() => setActiveStory(null)}
                className="absolute top-4 right-4 p-2.5 rounded-full bg-black/70 backdrop-blur-md border border-white/10 text-white hover:text-[#556B3A] transition-all z-20 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Side Banner visual */}
              <div className="relative w-full md:w-1/2 h-[35vh] md:h-full bg-black">
                <img
                  src={activeStory.imageUrl}
                  alt={activeStory.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover brightness-[60%]"
                />
              </div>

              {/* Story Narrative Scroll Pane */}
              <div className="w-full md:w-1/2 p-8 sm:p-12 overflow-y-auto flex flex-col">
                <div className="mb-8">
                  <div className="flex items-center space-x-4 font-mono text-[9px] uppercase tracking-widest text-[#556B3A] mb-3">
                    <span>{activeStory.location}</span>
                  </div>
                  <h3 className="font-serif font-light text-3xl sm:text-4xl uppercase tracking-wider text-[#F3F0E8]">
                    {activeStory.title}
                  </h3>
                </div>
                
                <div className="space-y-6 flex-grow">
                  <p className="border-l-2 border-[#556B3A] pl-4 italic text-[#B4B4AE] text-sm font-medium leading-relaxed">
                    "{activeStory.highlight}"
                  </p>

                  <div className="font-sans text-sm leading-relaxed text-[#B4B4AE]/90 space-y-4">
                    <p>{activeStory.narrative}</p>
                    <p>Every wildlife segment is documented without manipulating nature, following our strict ethics handbook. Our presence remains completely silent so that species maintain their patterns without any sensory footprint.</p>
                  </div>
                </div>

                {/* Footer segment removed */}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
