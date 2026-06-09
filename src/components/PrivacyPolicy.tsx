import React from "react";
import { motion } from "motion/react";
import { ArrowLeft, Shield } from "lucide-react";

interface PrivacyPolicyProps {
  setCurrentPage: (page: string) => void;
}

export default function PrivacyPolicy({ setCurrentPage }: PrivacyPolicyProps) {
  return (
    <div className="bg-[#0D0F0E] text-[#F3F0E8] min-h-screen pt-32 pb-24 selection:bg-[#556B3A]/30">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        
        <button 
          onClick={() => {
            setCurrentPage("home");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="flex items-center space-x-2 text-[#556B3A] hover:text-[#F3F0E8] transition-colors mb-12 group cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          <span className="font-mono text-xs uppercase tracking-widest font-bold">Return Home</span>
        </button>

        <header className="mb-16">
          <div className="inline-flex items-center justify-center p-3 rounded-2xl bg-[#556B3A]/10 border border-[#556B3A]/20 text-[#556B3A] mb-6">
            <Shield className="w-8 h-8" />
          </div>
          <h1 className="font-serif font-light text-4xl sm:text-6xl uppercase tracking-tighter leading-none mb-6 text-[#F3F0E8]">
            Privacy Policy
          </h1>
          <p className="font-mono text-xs text-[#B4B4AE] uppercase tracking-[0.2em] font-semibold">
            Last Updated: June 2026
          </p>
        </header>

        <div className="space-y-12 font-sans text-[#B4B4AE] leading-relaxed">
          <section className="space-y-4">
            <h2 className="text-[#F3F0E8] font-serif font-light text-2xl uppercase tracking-wider">Statement of Ethics</h2>
            <p>
              In our documentation of the natural world, we hold the privacy and safety of wildlife as our highest priority. This extension of ethics applies to our human collaborators and visitors. We are committed to transparency in how we collect, handle, and secure your data.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-[#F3F0E8] font-serif font-light text-2xl uppercase tracking-wider">Information Collection</h2>
            <p>
              We only collect information that you voluntarily provide to us through our expedition inquiry forms and print acquisition logs. This may include your name, email address, telephonic coordinates, and specific travel preferences.
            </p>
            <p>
              This information is used strictly to facilitate your requests—whether drafting a custom private guiding itinerary or coordinating the global delivery of a museum-grade print.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-[#F3F0E8] font-serif font-light text-2xl uppercase tracking-wider">Data Security</h2>
            <p>
              All interactions on this platform are encrypted via Secure Sockets Layer (SSL) protocols. We utilize industry-standard cloud infrastructure to host our digital assets, ensuring that your communication with Yashas Narayan Photography remains private and uncompromised.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-[#F3F0E8] font-serif font-light text-2xl uppercase tracking-wider">Third-Party Disclosure</h2>
            <p>
              We do not sell, trade, or otherwise transfer your personally identifiable information to outside parties. This does not include trusted partners who assist us in operating our website, conducting our expeditions, or servicing you, so long as those parties agree to keep this information confidential.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-[#F3F0E8] font-serif font-light text-2xl uppercase tracking-wider">Contact</h2>
            <p>
              If there are any questions regarding this privacy policy or the usage of your data in our field workflows, you may contact us directly at <a href="mailto:info@yashasnarayan.com" className="text-[#556B3A] underline">info@yashasnarayan.com</a>.
            </p>
          </section>
        </div>

        <footer className="mt-20 pt-8 border-t border-white/5">
          <p className="font-mono text-[10px] text-[#B4B4AE]/30 uppercase tracking-[0.25em]">
            © 2026 Yashas Narayan Photography. All biological and digital records secured.
          </p>
        </footer>
      </div>
    </div>
  );
}
