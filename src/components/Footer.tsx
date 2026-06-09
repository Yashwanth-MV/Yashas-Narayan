import { Instagram, Facebook, Youtube, ArrowUpRight } from "lucide-react";

interface FooterProps {
  setCurrentPage: (page: string) => void;
}

export default function Footer({ setCurrentPage }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const navigateToPage = (pageId: string) => {
    setCurrentPage(pageId);
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <footer className="relative bg-[#0a0c0b] pt-24 pb-8 sm:pt-32 sm:pb-8 overflow-hidden text-[#F3F0E8]">


      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 pb-20 border-b border-white/5">
          
          {/* Column 1: Brand Introduction */}
          <div className="lg:col-span-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-black/50 border border-[#556B3A]/20 p-2 flex items-center justify-center shrink-0">
                  <img 
                    src="/images/logo.png" 
                    alt="Yashas Narayan Logo" 
                    className="w-full h-full object-contain filter invert opacity-90"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <h3 className="font-serif font-light text-2xl uppercase tracking-widest text-[#F3F0E8]">
                  Yashas Narayan
                </h3>
              </div>
              <p className="font-sans text-sm text-[#B4B4AE] max-w-sm leading-relaxed mb-8">
                Fine-art wildlife photography, private safari expeditions, and conservation storytelling from India's most extraordinary landscapes.
              </p>
            </div>
            
            {/* Social Icons */}
            <div className="flex items-center space-x-3">
              {[
                { icon: Instagram, link: "https://www.instagram.com/yashasnarayan/" },
                { icon: Facebook, link: "https://www.facebook.com/yashasnarayanphotography/" },
                { icon: Youtube, link: "https://www.youtube.com/channel/UCRjl7AtjprUKpv7y-0tJ06Q" }
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-[#B4B4AE]/50 hover:bg-[#556B3A]/10 hover:text-[#556B3A] hover:border-[#556B3A]/30 transition-all cursor-pointer"
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Spacer */}
          <div className="hidden lg:block lg:col-span-1"></div>

          {/* Links Grid */}
          <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-10">
            {/* Column A */}
            <div className="space-y-6">
              <h4 className="font-mono text-[10px] uppercase tracking-widest text-[#556B3A] font-bold">Pages</h4>
              <ul className="space-y-4 font-sans text-sm text-[#B4B4AE]/70">
                <li>
                  <button onClick={() => navigateToPage("portfolio")} className="hover:text-white transition-colors text-left cursor-pointer uppercase tracking-widest text-[10px] font-bold">Portfolio</button>
                </li>
                <li>
                  <button onClick={() => navigateToPage("guiding-nagarhole")} className="hover:text-white transition-colors text-left cursor-pointer uppercase tracking-widest text-[10px] font-bold">Private Guiding</button>
                </li>
                <li>
                  <button onClick={() => navigateToPage("prints")} className="hover:text-white transition-colors text-left cursor-pointer uppercase tracking-widest text-[10px] font-bold">Prints</button>
                </li>
                <li>
                  <button onClick={() => navigateToPage("join-community")} className="hover:text-white transition-colors text-left cursor-pointer uppercase tracking-widest text-[10px] font-bold">Join Community</button>
                </li>
                <li>
                  <button onClick={() => navigateToPage("about")} className="hover:text-white transition-colors text-left cursor-pointer uppercase tracking-widest text-[10px] font-bold">About</button>
                </li>
              </ul>
            </div>

            {/* Column B */}
            <div className="space-y-6">
              <h4 className="font-mono text-[10px] uppercase tracking-widest text-[#556B3A] font-bold">Private Guiding</h4>
              <ul className="space-y-4 font-sans text-sm text-[#B4B4AE]/70">
                <li>
                  <button onClick={() => navigateToPage("guiding-nagarhole")} className="hover:text-white transition-colors text-left leading-relaxed">Nagarhole</button>
                </li>
                <li>
                  <button onClick={() => navigateToPage("guiding-black-panther")} className="hover:text-white transition-colors text-left leading-relaxed">Kabini Reserve</button>
                </li>
                <li>
                  <button onClick={() => navigateToPage("guiding-ranganthittu")} className="hover:text-white transition-colors text-left leading-relaxed">Ranganthittu</button>
                </li>
              </ul>
            </div>

            {/* Column C */}
            <div className="space-y-6">
              <h4 className="font-mono text-[10px] uppercase tracking-widest text-[#556B3A] font-bold">Contact</h4>
              <ul className="space-y-4 font-sans text-sm text-[#B4B4AE]/70">
                <li>
                  <a href="mailto:info@yashasnarayan.com" className="hover:text-white transition-colors block break-all">info@yashasnarayan.com</a>
                </li>
                <li>
                  <a href="tel:+919738404534" className="hover:text-white transition-colors block">+91 9738404534</a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Banner */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-[10px] font-mono text-[#B4B4AE]/40 uppercase tracking-widest space-y-4 md:space-y-0 text-center md:text-left">
          <p>© 2026 YASHAS NARAYAN. ALL RIGHTS RESERVED.</p>
          <div className="flex items-center space-x-6">
            <span className="cursor-not-allowed">Terms of Service</span>
            <button 
              onClick={() => navigateToPage("privacy")}
              className="hover:text-white transition-colors cursor-pointer uppercase"
            >
              Privacy Policy
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
