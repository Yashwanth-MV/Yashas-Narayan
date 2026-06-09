import { motion } from "motion/react";
import { Compass, Award, Heart, ShieldAlert, BookOpen, Clock, Globe } from "lucide-react";

interface PhotographerIntroProps {
  setCurrentPage: (page: string) => void;
}

export default function MyExpertise({ setCurrentPage }: PhotographerIntroProps) {
  
  const portraitUrl = "/images/founder-image.png";

  return (
    <section id="expertise" className="relative py-24 sm:py-32 overflow-hidden bg-[#0D0F0E] ">
      <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8">
        
        {/* Editorial Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Portrait Frame (5/12) */}
          <div className="lg:col-span-5 relative">
            <div className="absolute inset-0 border border-[#556B3A]/20 translate-x-3 translate-y-3 rounded-3xl pointer-events-none transition-all duration-300" />
            
            <div className="relative aspect-[3/4] overflow-hidden rounded-3xl bg-neutral-900 border border-white/10 shadow-2xl">
              <img
                src={portraitUrl}
                alt="Yashas Narayan - Professional Wildlife Photographer"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover grayscale-[35%] hover:grayscale-0 transition-all duration-700"
              />
              {/* Floating Base indicator badge */}
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-[#141617]/90 backdrop-blur-md border border-[rgba(85,107,58,0.15)]">
                <span className="font-mono text-[9px] uppercase tracking-widest text-[#556B3A] block mb-1 font-semibold">active tracks base</span>
                <span className="font-sans text-xs font-semibold text-[#F3F0E8] uppercase">Nagarhole Tiger Reserve, India</span>
              </div>
            </div>
          </div>

          {/* Right Column: Story & Content metrics (7/12) */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            
            <h2 className="font-serif font-light text-4xl sm:text-5xl lg:text-7xl uppercase tracking-wider text-[#F3F0E8] mb-8 leading-none">
              The Naturalist's Perspective
            </h2>

            {/* Paragraph Introduction */}
            <p className="font-sans text-base sm:text-lg text-[#B4B4AE] leading-relaxed mb-10 max-w-2xl">
              Yashas Narayan is a wildlife photographer, naturalist, and expedition leader based in Mysuru, Karnataka. For over fourteen years, he has documented South India's most iconic wildlife, developing a reputation for exceptional fieldcraft and intimate knowledge of tiger and leopard behavior. His work bridges photography, conservation, and immersive wilderness experiences.
            </p>

            {/* Linear List for metrics: Years, Countries, Conservation, Awards */}
            <div className="flex flex-col space-y-6 mb-12  pt-6">
              
              {/* Stat 1: Years in the field */}
              <div className="flex items-start space-x-6 pb-6 border-b border-white/5">
                <span className="font-mono text-xs text-[#556B3A] uppercase tracking-widest mt-1 w-24 shrink-0">Fieldcraft</span>
                <div>
                  <span className="font-serif font-light text-[#F3F0E8] uppercase text-xl sm:text-2xl block mb-2 leading-none">Big Cat Field Specialist</span>
                  <p className="text-sm text-[#B4B4AE] leading-relaxed max-w-lg">Decades spent mastering the silent pursuit of tigers, leopards, and the rare melanistic leopard.</p>
                </div>
              </div>

              {/* Stat 2: South India Focus */}
              <div className="flex items-start space-x-6 pb-6 border-b border-white/5">
                <span className="font-mono text-xs text-[#556B3A] uppercase tracking-widest mt-1 w-24 shrink-0">Focus</span>
                <div>
                  <span className="font-serif font-light text-[#F3F0E8] uppercase text-xl sm:text-2xl block mb-2 leading-none">Nagarhole Ecosystem Specialist</span>
                  <p className="text-sm text-[#B4B4AE] leading-relaxed max-w-lg">Deeply embedded in the ecosystems of Nagarhole, Bandipur, Kgudi, and Ranganathittu.</p>
                </div>
              </div>

              {/* Stat 3: Conservation Mission */}
              <div className="flex items-start space-x-6 pb-6 border-b border-white/5">
                <span className="font-mono text-xs text-[#556B3A] uppercase tracking-widest mt-1 w-24 shrink-0">Mission</span>
                <div>
                  <span className="font-serif font-light text-[#F3F0E8] uppercase text-xl sm:text-2xl block mb-2 leading-none">Wildlife Through Understanding</span>
                  <p className="text-sm text-[#B4B4AE] leading-relaxed max-w-lg">Using photography, fieldcraft, and storytelling to foster deeper respect for wildlife and its habitats.</p>
                </div>
              </div>

              {/* Stat 4: Accolades & Awards */}
              <div className="flex items-start space-x-6 pb-6">
                <span className="font-mono text-xs text-[#556B3A] uppercase tracking-widest mt-1 w-24 shrink-0">Featured</span>
                <div>
                  <span className="font-serif font-light text-[#F3F0E8] uppercase text-xl sm:text-2xl block mb-2 leading-none">Discovery Channel's Project Cat</span>
                  <p className="text-sm text-[#B4B4AE] leading-relaxed max-w-lg">Featured for documentation and field knowledge surrounding South India's iconic melanistic leopard and big-cat ecosystems.</p>
                </div>
              </div>

            </div>

            {/* Read My Story CTA button */}
            <div className="flex bg-[#0D0F0E]">
              <button
                onClick={() => {
                  setCurrentPage("about");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="py-2.5 px-6 rounded-full bg-[#556B3A] hover:bg-[#647B45] text-[#F3F0E8] font-mono text-[10px] uppercase font-bold tracking-widest transition-all cursor-pointer text-center"
              >
                Read My Story
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
