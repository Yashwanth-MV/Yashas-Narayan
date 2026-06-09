import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

interface FeaturedCategoriesProps {
  setCurrentPage: (page: string) => void;
  setPortfolioFilter: (category: string) => void;
}

export default function FeaturedCategories({ setCurrentPage, setPortfolioFilter }: FeaturedCategoriesProps) {
  
  const handleCategoryClick = (category: string) => {
    // Map nice displaying category to portfolio categories
    let target = category;
    if (category === "Big Cats") target = "Tiger";
    if (category === "Mammals") target = "Elephant";
    setPortfolioFilter(target);
    setCurrentPage("portfolio");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section id="categories" className="relative py-24 sm:py-32 overflow-hidden bg-[#0D0F0E]">
      <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8">
        
        {/* Section Header */}
        <div className="border-b border-white/5 pb-10 mb-16">
          <h2 className="font-serif font-light text-4xl sm:text-5xl lg:text-7xl uppercase tracking-wider text-[#F3F0E8] mt-4">
            WILDLIFE COLLECTIONS
          </h2>
        </div>

        {/* Categories Layout Stack */}
        <div className="space-y-16 lg:space-y-24">
          
          {/* [Large Featured Animal] Row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            onClick={() => handleCategoryClick("Big Cats")}
            className="group flex flex-col cursor-pointer"
          >
            {/* Image container without overlay text */}
            <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full rounded-2xl overflow-hidden border border-white/5 bg-[#141617] shadow-xl">
              <img
                src="/images/big-cat-predators.png"
                alt="Featured Big Cats - High-End Panther"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover opacity-100 transition-transform duration-700 ease-out group-hover:scale-[1.01]"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/[0.08] transition-colors duration-500" />
            </div>

            {/* Content positioned cleanly below the image with generous gap */}
            <div className="pt-6 sm:pt-8 flex flex-col md:flex-row md:items-start md:justify-between gap-6">
              <div className="max-w-2xl space-y-3">
                <h3 className="font-serif font-light text-2xl sm:text-3xl lg:text-4xl uppercase tracking-wider text-[#F3F0E8] transition-colors duration-300">
                  BIG CAT PREDATORS
                </h3>
                <p className="font-sans text-xs sm:text-sm text-[#B4B4AE] leading-relaxed font-light">
                  Tigers, leopards, snow leopards, and the elusive black panther—
                  years of patient fieldcraft distilled into a single collection.
                </p>
              </div>

              <div className="flex items-center gap-1.5 text-[#B4B4AE] group-hover:text-[#F3F0E8] font-mono text-[10px] tracking-[0.25em] uppercase font-semibold mt-1 shrink-0 transition-colors duration-300">
                <span>VIEW COLLECTION</span>
                <ArrowUpRight className="w-4 h-4 text-[#556B3A] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </div>
          </motion.div>

          {/* [Mammals] [Birds] Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
            
            {/* Mammals Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              onClick={() => handleCategoryClick("Mammals")}
              className="group flex flex-col cursor-pointer"
            >
              <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-white/5 bg-[#141617] shadow-xl">
                <img
                  src="/images/mammals.png"
                  alt="Mammals Category"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover opacity-100 transition-transform duration-700 ease-out group-hover:scale-[1.01]"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/[0.08] transition-colors duration-500" />
              </div>

              <div className="pt-6 sm:pt-8 space-y-3.5">
                <h3 className="font-serif font-light text-xl sm:text-2xl uppercase tracking-wider text-[#F3F0E8] transition-colors duration-300">
                  MAMMALS
                </h3>
                <p className="font-sans text-xs text-[#B4B4AE] leading-relaxed font-light">
                  From Asian elephants to high-altitude mammals, exploring the diversity of the wild beyond the predators.
                </p>
                <div className="pt-2 flex items-center gap-1.5 text-[#B4B4AE] group-hover:text-[#F3F0E8] font-mono text-[9px] tracking-[0.25em] uppercase font-semibold transition-colors duration-300">
                  <span>VIEW COLLECTION</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#556B3A] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </motion.div>

            {/* Birds Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              onClick={() => handleCategoryClick("Birds")}
              className="group flex flex-col cursor-pointer"
            >
              <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-white/5 bg-[#141617] shadow-xl">
                <img
                  src="/images/bird-4.png"
                  alt="Avian Category"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover opacity-100 transition-transform duration-700 ease-out group-hover:scale-[1.01]"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/[0.08] transition-colors duration-500" />
              </div>

              <div className="pt-6 sm:pt-8 space-y-3.5">
                <h3 className="font-serif font-light text-xl sm:text-2xl uppercase tracking-wider text-[#F3F0E8] transition-colors duration-300">
                  BIRDS
                </h3>
                <p className="font-sans text-xs text-[#B4B4AE] leading-relaxed font-light">
                  Raptors, waterbirds, and endemic species captured across South India's most vibrant ecosystems.
                </p>
                <div className="pt-2 flex items-center gap-1.5 text-[#B4B4AE] group-hover:text-[#F3F0E8] font-mono text-[9px] tracking-[0.25em] uppercase font-semibold transition-colors duration-300">
                  <span>VIEW COLLECTION</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#556B3A] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </motion.div>

          </div>

        </div>

      </div>
    </section>
  );
}
