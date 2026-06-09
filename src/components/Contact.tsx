import React, { useState, FormEvent, ChangeEvent, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Send, 
  CheckCircle, 
  Mail, 
  MapPin, 
  ShieldCheck, 
  Calendar, 
  DollarSign, 
  Globe, 
  Camera, 
  Layers, 
  Compass, 
  BookOpen, 
  Clock, 
  Instagram, 
  Youtube, 
  Facebook, 
  Linkedin, 
  Users, 
  Briefcase, 
  ChevronRight, 
  FileText, 
  Sparkles, 
  HelpCircle,
  Phone
} from "lucide-react";

interface ContactState {
  name: string;
  email: string;
  phone: string;
  inquiryType: string;
  
  // Licensing Inquiry Specifics
  publication: string;
  usageType: string;
  deadline: string;
  budgetRange: string;
  
  // Print Inquiry Specifics
  printName: string;
  sizePreference: string;
  framingPreference: string;
  shippingCountry: string;
  
  // Workshop Inquiry Specifics
  workshopName: string;
  participants: string;
  experienceLevel: string;
  
  // Standard Information
  subject: string;
  message: string;
}

const initialFormState: ContactState = {
  name: "",
  email: "",
  phone: "",
  inquiryType: "General Inquiry",
  publication: "",
  usageType: "Editorial Use",
  deadline: "",
  budgetRange: "Under ₹80,000",
  printName: "",
  sizePreference: '16" x 24"',
  framingPreference: "None (Print Only)",
  shippingCountry: "",
  workshopName: "Kenya Wildlife Safari",
  participants: "1 Person",
  experienceLevel: "Intermediate",
  subject: "",
  message: "",
};

export default function Contact() {
  const [formData, setFormData] = useState<ContactState>(initialFormState);
  const [loading, setLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [submittedName, setSubmittedName] = useState("");
  const formSectionRef = useRef<HTMLDivElement>(null);

  const handleInputChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSelectInquiryType = (type: string) => {
    setFormData((prev) => ({ ...prev, inquiryType: type }));
    scrollToForm();
  };

  const scrollToForm = () => {
    if (formSectionRef.current) {
      formSectionRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch("https://formspree.io/f/mzdqgynz", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
        },
        body: JSON.stringify({
          form_type: "General Inquiry",
          inquiry_type: formData.inquiryType,
          full_name: formData.name,
          email: formData.email,
          phone: formData.phone,
          subject: formData.subject,
          message: formData.message,
          // Include other dynamic specific fields depending on type
          publication: formData.publication,
          usage_type: formData.usageType,
          deadline: formData.deadline,
          budget_range: formData.budgetRange,
          print_name: formData.printName,
          size_preference: formData.sizePreference,
          framing_preference: formData.framingPreference,
          shipping_country: formData.shippingCountry,
          workshop_name: formData.workshopName,
          participants: formData.participants,
          experience_level: formData.experienceLevel,
        }),
      });

      if (response.ok) {
        setSubmittedName(formData.name);
        setSubmitted(true);
        setSubmitError(null);
        // Clear all form fields (keep selected type but reset standard/specific parts)
        setFormData((prev) => ({
          ...initialFormState,
          inquiryType: prev.inquiryType,
        }));
        setTimeout(() => setSubmitted(false), 8000);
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
  };

  // Previews mock metadata for Social media showcase
  const socialPreviews = [
    {
      title: "Dominance in Kabini Forest",
      src: "/images/tiger-6.png",
      likes: "14.2k",
    },
    {
      title: "Silverback Gazing of Rwanda",
      src: "/images/elephant-5.png",
      likes: "18.9k",
    },
    {
      title: "Shadow Hunter of Serengeti",
      src: "/images/black-leopard-2.png",
      likes: "22.1k",
    },
    {
      title: "Master of Kumana Wetlands",
      src: "/images/bird-3.png",
      likes: "11.5k",
    },
    {
      title: "Spotted Hunter of Maasai Mara",
      src: "/images/leopard-4.png",
      likes: "15.3k",
    },
    {
      title: "Tiger of Ranthambore",
      src: "/images/tiger-1.png",
      likes: "20.1k",
    }
  ];

  return (
    <div className="bg-[#0D0F0E] text-[#F3F0E8] selection:bg-[#556B3A] selection:text-[#F3F0E8]">
      
      {/* 1. HERO SECTION */}
      <section 
        className="relative min-h-screen flex flex-col justify-center bg-[#0D0F0E] overflow-hidden"
      >
        {/* Environmental Portrait / Wildlife Background Banner */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/join-whatsapp-community.png" 
            alt="Majestic Wildlife Path"
            className="absolute inset-0 w-full h-full object-cover object-[38%_center] md:object-right"
            referrerPolicy="no-referrer"
          />
          {/* Subtle cinematic gradient overlay to ground the text and soften transition to image */}
          <div 
            className="absolute inset-y-0 left-0 w-full md:w-[85%] lg:w-[65%] pointer-events-none"
            style={{
              background: "linear-gradient(90deg, rgba(13,15,14,0.95) 0%, rgba(13,15,14,0.7) 35%, rgba(13,15,14,0.3) 65%, transparent 100%)"
            }}
          ></div>
          {/* Edge blend into next section */}
          <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#0D0F0E] to-transparent pointer-events-none"></div>
        </div>

        {/* Content Layer */}
        <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 sm:px-12 lg:px-20 pt-[180px] pb-[120px]">
          <div className="flex flex-col items-start gap-12 lg:gap-20">
            
            <div className="max-w-[700px] space-y-6">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                className="font-serif font-light text-[#F3F0E8] leading-[1] tracking-tight uppercase"
                style={{ fontSize: "clamp(40px, 8vw, 72px)" }}
              >
                Let’s Create<br/>
                <span className="italic">Something Meaningful</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="font-sans text-sm sm:text-base text-[#B4B4AE] leading-relaxed font-light tracking-wide max-w-[500px]"
              >
                Whether you're looking for licensing, fine art prints, editorial assignments, workshops, or conservation collaborations, I'd love to hear from you.
              </motion.p>
            </div>

            {/* Cinematic Stat Bar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="w-full flex flex-wrap gap-x-12 gap-y-8"
            >
              <div className="space-y-1.5 group">
                <span className="block font-serif text-3xl text-[#F3F0E8] group-hover:text-[#556B3A] transition-colors leading-none">24h</span>
                <span className="block font-mono text-[8px] uppercase tracking-[0.3em] text-[#B4B4AE]/50">Response Time</span>
              </div>
              <div className="space-y-1.5 group">
                <span className="block font-serif text-3xl text-[#F3F0E8] group-hover:text-[#556B3A] transition-colors leading-none">Global</span>
                <span className="block font-mono text-[8px] uppercase tracking-[0.3em] text-[#B4B4AE]/50">Assignments</span>
              </div>
              <div className="space-y-1.5 group">
                <span className="block font-serif text-3xl text-[#F3F0E8] group-hover:text-[#556B3A] transition-colors leading-none">Secure</span>
                <span className="block font-mono text-[8px] uppercase tracking-[0.3em] text-[#B4B4AE]/50">Transmission</span>
              </div>
              <div className="space-y-1.5 group">
                <span className="block font-serif text-3xl text-[#F3F0E8] group-hover:text-[#556B3A] transition-colors leading-none">Direct</span>
                <span className="block font-mono text-[8px] uppercase tracking-[0.3em] text-[#B4B4AE]/50">Gateway</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>



      {/* 3. MAIN CONTACT FORM (WITH TAILORED FIELDS & ROUTING) */}
      <section ref={formSectionRef} id="message-form" className="py-20 sm:py-28 relative overflow-hidden">
        <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* Left Column: Travel Location Coordinates & Email/Phone */}
            <div className="lg:col-span-5 space-y-12">
              <div>
                <h3 className="font-serif font-light text-3xl sm:text-4xl uppercase tracking-tight text-[#F3F0E8] leading-none">
                  Send a Message
                </h3>
                <p className="font-sans text-sm text-[#F3F0E8]/60 leading-relaxed mt-4 max-w-lg">
                  Submit your details below. Each communication routes instantly to Yashas Narayan or his select gallery coordinators to prioritize critical field or print requirements.
                </p>
              </div>

              {/* 10. LOCATION / AVAILABILITY */}
              <div className="space-y-6">
                <h4 className="font-mono text-xs uppercase tracking-[0.25em] text-[#556B3A]">
                  Current Base & Travel Schedule
                </h4>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-5 rounded-xl bg-neutral-900/20 border border-white/5">
                    <span className="font-mono text-[8px] uppercase tracking-widest text-[#F3F0E8]/40 block mb-1">
                      Current HQ Base
                    </span>
                    <span className="font-sans font-medium text-sm text-[#F3F0E8] flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-[#556B3A]" /> Bangalore, India
                    </span>
                  </div>
                  <div className="p-5 rounded-xl bg-neutral-900/20 border border-white/5">
                    <span className="font-mono text-[8px] uppercase tracking-widest text-[#F3F0E8]/40 block mb-1">
                      Field Presence
                    </span>
                    <span className="font-sans font-medium text-sm text-[#F3F0E8] flex items-center gap-2">
                      <Globe className="w-4 h-4 text-[#556B3A]" /> Worldwide Assignments
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-start space-x-4 pt-8">
                <div className="p-3 rounded-xl bg-neutral-900 border border-white/5 text-[#556B3A]">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#F3F0E8]/40 block mb-1">
                    Direct Email Gateway
                  </span>
                  <a 
                    href="mailto:info@yashasnarayan.com" 
                    className="font-sans text-sm text-[#F3F0E8] hover:text-[#556B3A] transition-colors"
                  >
                    info@yashasnarayan.com
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4 pt-4">
                <div className="p-3 rounded-xl bg-neutral-900 border border-white/5 text-[#556B3A]">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#F3F0E8]/40 block mb-1">
                    Direct Mobile Line
                  </span>
                  <a 
                    href="tel:+919738404534" 
                    className="font-sans text-sm text-[#F3F0E8] hover:text-[#556B3A] transition-colors"
                  >
                    +91 9738404534
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Interactive morphing form wrapper */}
            <div className="lg:col-span-7 bg-neutral-900/10 border border-white/5 hover:border-white/10 rounded-3xl p-6 sm:p-10 shadow-2xl relative transition-all duration-300">
              
              <div className="border-b border-white/5 pb-6 mb-8">
                <h4 className="font-serif font-light text-lg uppercase tracking-wide text-[#F3F0E8]">
                  Smart Inquiry Router
                </h4>
                <p className="font-sans text-xs text-[#F3F0E8]/40">
                  The fields below adapt dynamically to capture exact requirements
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Router selector */}
                <div className="space-y-2">
                  <label htmlFor="inquiryType" className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#F3F0E8]/50 block font-semibold">
                    WHAT ARE YOU CONTACTING ME ABOUT? *
                  </label>
                  <select
                    id="inquiryType"
                    name="inquiryType"
                    value={formData.inquiryType}
                    onChange={handleInputChange}
                    className="w-full bg-neutral-900/40 border border-white/10 hover:border-white/25 focus:border-[#556B3A] rounded-xl px-4 py-3.5 text-xs text-[#F3F0E8] focus:outline-none transition-all duration-300"
                  >
                    <option value="Licensing">Licensing / Commercial Campaign</option>
                    <option value="Print Purchase">Fine Art Print Purchase Help</option>
                    <option value="Workshop Booking">Workshop & Expedition Booking</option>
                    <option value="Commercial Assignment">Commercial Wildlife Assignment</option>
                    <option value="Conservation Project">Conservation / NGO Partnership</option>
                    <option value="Media Request">Media Request & Interviews</option>
                    <option value="General Inquiry">General Inquiry / Message</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name field */}
                  <div className="space-y-2">
                    <label htmlFor="name" className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#F3F0E8]/50 block font-semibold">
                      YOUR FULL NAME *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Sandra Vance"
                      className="w-full bg-neutral-900/30 border border-white/10 hover:border-white/20 focus:border-[#556B3A] rounded-xl px-4 py-3.5 text-xs text-[#F3F0E8] focus:outline-none transition-all duration-300"
                    />
                  </div>

                  {/* Email address */}
                  <div className="space-y-2">
                    <label htmlFor="email" className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#F3F0E8]/50 block font-semibold">
                      YOUR EMAIL ADDRESS *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="sandra@collector.com"
                      className="w-full bg-neutral-900/30 border border-white/10 hover:border-white/20 focus:border-[#556B3A] rounded-xl px-4 py-3.5 text-xs text-[#F3F0E8] focus:outline-none transition-all duration-300"
                    />
                  </div>
                </div>

                {/* Additional optional fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Phone number */}
                  <div className="space-y-2">
                    <label htmlFor="phone" className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#F3F0E8]/50 block">
                      PHONE NUMBER (OPTIONAL)
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="+1 (555) 000-0000"
                      className="w-full bg-neutral-900/30 border border-white/10 hover:border-white/20 focus:border-[#556B3A] rounded-xl px-4 py-3.5 text-xs text-[#F3F0E8] focus:outline-none transition-all duration-300"
                    />
                  </div>
                  
                  {/* Dynamic context subject mapping */}
                  <div className="space-y-2">
                    <label htmlFor="subject" className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#F3F0E8]/50 block">
                      SUBJECT LINE
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      placeholder={
                        formData.inquiryType === "Licensing" ? "Licensing inquiry for digital campaign"
                        : formData.inquiryType === "Print Purchase" ? "Fine art purchase coordination"
                        : formData.inquiryType === "Workshop Booking" ? "Expedition seat request"
                        : "General correspondence"
                      }
                      className="w-full bg-neutral-900/30 border border-white/10 hover:border-white/20 focus:border-[#556B3A] rounded-xl px-4 py-3.5 text-xs text-[#F3F0E8] focus:outline-none transition-all duration-300"
                    />
                  </div>
                </div>

                {/* DYNAMIC SHIFTING FIELDSETS */}
                <AnimatePresence mode="wait">
                  
                  {/* TYPE A: Licensing Form Fields */}
                  {(formData.inquiryType === "Licensing" || 
                    formData.inquiryType === "Commercial Assignment" || 
                    formData.inquiryType === "Conservation Project") && (
                    <motion.div
                      key="licensing-fields"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-6 pt-4  overflow-hidden"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label htmlFor="publication" className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#F3F0E8]/50 block font-semibold">
                            PUBLICATION / BRAND / AGENCY *
                          </label>
                          <input
                            type="text"
                            id="publication"
                            name="publication"
                            value={formData.publication}
                            onChange={handleInputChange}
                            placeholder="e.g. National Geographic, Discovery"
                            className="w-full bg-neutral-900/40 border border-white/10 hover:border-white/20 focus:border-[#556B3A] rounded-xl px-4 py-3.5 text-xs text-[#F3F0E8] focus:outline-none"
                          />
                        </div>

                        <div className="space-y-2">
                          <label htmlFor="usageType" className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#F3F0E8]/50 block font-semibold">
                            USAGE TYPE/FORMAT
                          </label>
                          <select
                            id="usageType"
                            name="usageType"
                            value={formData.usageType}
                            onChange={handleInputChange}
                            className="w-full bg-neutral-900/40 border border-white/10 focus:border-[#556B3A] rounded-xl px-4 py-3.5 text-xs text-[#F3F0E8]"
                          >
                            <option value="Editorial Use">Editorial Use (Magazines, News)</option>
                            <option value="Commercial campaigns">Commercial campaigns & Advertising</option>
                            <option value="Publishing/Book Cover">Publishing / Book Covers</option>
                            <option value="Social/Digital">Social / Digital Channels</option>
                            <option value="Conservation/Non-profit">Conservation NGO Rate Discount</option>
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label htmlFor="deadline" className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#F3F0E8]/50 block font-semibold">
                            DEADLINE DETAILS
                          </label>
                          <input
                            type="text"
                            id="deadline"
                            name="deadline"
                            value={formData.deadline}
                            onChange={handleInputChange}
                            placeholder="e.g. End of August 2026, Urgent 48h approval"
                            className="w-full bg-neutral-900/40 border border-white/10 hover:border-white/20 focus:border-[#556B3A] rounded-xl px-4 py-3.5 text-xs text-[#F3F0E8] focus:outline-none"
                          />
                        </div>

                        <div className="space-y-2">
                          <label htmlFor="budgetRange" className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#F3F0E8]/50 block font-semibold">
                            ESTIMATED BUDGET RANGE *
                          </label>
                          <select
                            id="budgetRange"
                            name="budgetRange"
                            value={formData.budgetRange}
                            onChange={handleInputChange}
                            className="w-full bg-neutral-900/40 border border-white/10 focus:border-[#556B3A] rounded-xl px-4 py-3.5 text-xs text-[#F3F0E8]"
                          >
                            <option value="Under ₹80,000">Under ₹80,000</option>
                            <option value="₹80,000 - ₹4,00,000">₹80,000 - ₹4,00,000</option>
                            <option value="₹4,00,000 - ₹8,00,000">₹4,00,000 - ₹8,00,000</option>
                            <option value="₹8,00,000+">₹8,00,000+</option>
                            <option value="NGO Partner">Conservation NGO/Educational discount request</option>
                          </select>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* TYPE B: Fine Art Print Specific Fields */}
                  {formData.inquiryType === "Print Purchase" && (
                    <motion.div
                      key="print-fields"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-6 pt-4  overflow-hidden"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label htmlFor="printName" className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#F3F0E8]/50 block font-semibold">
                            IMAGE TITLE / REFERENCE PRINT *
                          </label>
                          <input
                            type="text"
                            id="printName"
                            name="printName"
                            value={formData.printName || ""}
                            onChange={handleInputChange}
                            placeholder="e.g. Master under the Canopy / Bengal Tiger"
                            className="w-full bg-neutral-900/40 border border-white/10 hover:border-white/20 focus:border-[#556B3A] rounded-xl px-4 py-3.5 text-xs text-[#F3F0E8] focus:outline-none"
                          />
                        </div>

                        <div className="space-y-2">
                          <label htmlFor="sizePreference" className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#F3F0E8]/50 block font-semibold">
                            PREFFERED DIMENSIONS
                          </label>
                          <select
                            id="sizePreference"
                            name="sizePreference"
                            value={formData.sizePreference}
                            onChange={handleInputChange}
                            className="w-full bg-neutral-900/40 border border-white/10 focus:border-[#556B3A] rounded-xl px-4 py-3.5 text-xs text-[#F3F0E8]"
                          >
                            <option value='16" x 24"'>Medium: 16" x 24" (Standard Classic)</option>
                            <option value='24" x 36"'>Large Exhibition: 24" x 36"</option>
                            <option value='30" x 45"'>Museum Statement: 30" x 45"</option>
                            <option value="Custom Size">Bespoke Custom Ratio Installation</option>
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label htmlFor="framingPreference" className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#F3F0E8]/50 block font-semibold">
                            MOUNT/FRAMING SPECIFICATION
                          </label>
                          <select
                            id="framingPreference"
                            name="framingPreference"
                            value={formData.framingPreference}
                            onChange={handleInputChange}
                            className="w-full bg-neutral-900/40 border border-white/10 focus:border-[#556B3A] rounded-xl px-4 py-3.5 text-xs text-[#F3F0E8]"
                          >
                            <option value="None (Print Only)">Fine Art Archival Print Only (Shipped in Hard Tube)</option>
                            <option value="Premium Walnut Frame">Premium Hand-Made Walnut Frame & Accent Mat</option>
                            <option value="High-Contrast Charcoal Frame">High-Contrast Charcoal Gray Aluminium Box Frame</option>
                            <option value="Museum Acrylic Guard">Museum Non-Reflective Plexiglass Box Floater Mount</option>
                          </select>
                        </div>

                        <div className="space-y-2">
                          <label htmlFor="shippingCountry" className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#F3F0E8]/50 block font-semibold">
                            SHIPPING COUNTRY *
                          </label>
                          <input
                            type="text"
                            id="shippingCountry"
                            name="shippingCountry"
                            value={formData.shippingCountry || ""}
                            onChange={handleInputChange}
                            placeholder="e.g. United States, Germany, United Kingdom"
                            className="w-full bg-neutral-900/40 border border-white/10 hover:border-white/20 focus:border-[#556B3A] rounded-xl px-4 py-3.5 text-xs text-[#F3F0E8] focus:outline-none"
                          />
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* TYPE C: Workshop Inquiry Specific Fields */}
                  {formData.inquiryType === "Workshop Booking" && (
                    <motion.div
                      key="workshop-fields"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-6 pt-4  overflow-hidden"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label htmlFor="workshopName" className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#F3F0E8]/50 block font-semibold">
                            EXPEDITION / TOUR OF INTEREST *
                          </label>
                          <select
                            id="workshopName"
                            name="workshopName"
                            value={formData.workshopName}
                            onChange={handleInputChange}
                            className="w-full bg-neutral-900/40 border border-white/10 focus:border-[#556B3A] rounded-xl px-4 py-3.5 text-xs text-[#F3F0E8]"
                          >
                            <option value="Kenya Wildlife Safari">Kenya Big Cat Safari (Amboseli & Mara)</option>
                            <option value="India Tiger Masterclass">India Tigers Expedition (Kabini & Tadoba)</option>
                            <option value="Arctic Wildlife Expedition">Arctic Sights Polar Guardians (Norway/Svalbard)</option>
                            <option value="Bird Photography Academy">Ranganthittu Bird Masterclass</option>
                            <option value="Bespoke Guiding">Private 1-on-1 Bespoke Guided Assignment</option>
                          </select>
                        </div>

                        <div className="space-y-2">
                          <label htmlFor="participants" className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#F3F0E8]/50 block font-semibold">
                            NUMBER OF PARTICIPANTS
                          </label>
                          <select
                            id="participants"
                            name="participants"
                            value={formData.participants}
                            onChange={handleInputChange}
                            className="w-full bg-neutral-900/40 border border-white/10 focus:border-[#556B3A] rounded-xl px-4 py-3.5 text-xs text-[#F3F0E8]"
                          >
                            <option value="1 Person">Just Myself (1 Photographer)</option>
                            <option value="2 People">2 Participants (Spouse/Teammate)</option>
                            <option value="3-4 People">Small Group Expedition (3-4 People)</option>
                            <option value="Corporate/Private Group">Corporate/Exclusive Travel Group (Private Buy-Out)</option>
                          </select>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label htmlFor="experienceLevel" className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#F3F0E8]/50 block font-semibold">
                          PHOTOGRAPHY EXPERIENCE LEVEL
                        </label>
                        <select
                          id="experienceLevel"
                          name="experienceLevel"
                          value={formData.experienceLevel}
                          onChange={handleInputChange}
                          className="w-full bg-neutral-900/40 border border-[#556B3A]/30 focus:border-[#556B3A] rounded-xl px-4 py-3.5 text-xs text-[#F3F0E8]"
                        >
                          <option value="Beginner">Beginner (Comfortable with basic auto/semi-auto modes)</option>
                          <option value="Intermediate">Intermediate (Understands exposure triangle, raw formats)</option>
                          <option value="Professional / Advanced">Advanced/Professional (Has high-speed focal lenses, seeks behavior tracking)</option>
                        </select>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Shared standard message field */}
                <div className="space-y-2">
                  <label htmlFor="message" className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#F3F0E8]/50 block font-semibold">
                    {formData.inquiryType === "Workshop Booking" 
                      ? "QUESTIONS / SPECIFIC FOCUS TOPICS" 
                      : "YOUR MESSAGE / ASSIGNMENT REVIEWS *"}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={formData.inquiryType === "General Inquiry" ? 5 : 4}
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder={
                      formData.inquiryType === "Licensing" ? "Please detail standard print sizes needed, specific images you found in the portfolio, print media formats, and layout deadlines..."
                      : formData.inquiryType === "Print Purchase" ? "Please let us know if this is for a commercial/private project, or if you require custom sizes, specific signatures, or custom glass..."
                      : formData.inquiryType === "Workshop Booking" ? "Explicate details: Are you flying with long telephoto lenses? Any dietary conditions? What species are you most hoping to capture?"
                      : "Transmit brief guidelines, assignment scope, media timelines, or fine art inquiries here..."
                    }
                    className="w-full bg-neutral-900/30 border border-white/10 hover:border-white/20 focus:border-[#556B3A] rounded-xl px-4 py-3.5 text-xs text-[#F3F0E8] placeholder-neutral-700 focus:outline-none transition-all duration-300 resize-none"
                  />
                </div>

                {/* Form submit confirmation alerts */}
                <AnimatePresence>
                  {submitError && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="p-5 rounded-xl bg-red-950/40 border border-red-500/20 text-red-500 flex items-start space-x-3 text-xs leading-relaxed"
                    >
                      <div className="w-5 h-5 shrink-0 text-red-500 font-bold mt-0.5">!</div>
                      <div>
                        <p className="font-semibold text-red-400">Submission Failed</p>
                        <p className="opacity-95 mt-1">{submitError}</p>
                      </div>
                    </motion.div>
                  )}
                  {submitted && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="p-5 rounded-xl bg-emerald-950/40 border border-emerald-500/20 text-emerald-400 flex items-start space-x-3 text-xs leading-relaxed"
                    >
                      <CheckCircle className="w-5 h-5 shrink-0 text-emerald-400 mt-0.5" />
                      <div>
                        <p className="font-medium">Message Received</p>
                        <p className="opacity-80 mt-1">
                          Thank you for reaching out, {submittedName}. Your message has arrived safely and will be reviewed personally. We look forward to continuing the conversation.
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Form submit dispatch trigger button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full group flex items-center justify-center space-x-3 py-4 rounded-full border border-[#556B3A] bg-[#556B3A] hover:bg-[#647B45] text-[#F3F0E8] font-sans font-semibold text-xs tracking-widest uppercase transition-all duration-300 cursor-pointer disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-[#F3F0E8] border-t-transparent rounded-full animate-spin" />
                      <span>SENDING...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </>
                  )}
                </button>

              </form>
            </div>

          </div>
        </div>
      </section>



      {/* 9. SOCIAL MEDIA SECTION */}
      <section className="py-20 sm:py-28  bg-[#090b08]/50 relative">
        <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8">
          
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between border-b border-white/5 pb-10 mb-16">
            <div className="max-w-2xl mb-8 md:mb-0">
              <h2 className="font-serif font-light text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tighter text-[#F3F0E8] mt-3">
                Follow The Journey
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <a 
                href="https://www.instagram.com/yashasnarayan/" 
                target="_blank" 
                rel="noreferrer"
                className="p-3.5 bg-neutral-900 hover:bg-[#556B3A] rounded-full border border-white/5 text-[#F3F0E8] hover:text-[#F3F0E8] transition-all cursor-pointer"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a 
                href="https://www.youtube.com/channel/UCRjl7AtjprUKpv7y-0tJ06Q" 
                target="_blank" 
                rel="noreferrer"
                className="p-3.5 bg-neutral-900 hover:bg-[#556B3A] rounded-full border border-white/5 text-[#F3F0E8] hover:text-[#F3F0E8] transition-all cursor-pointer"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a 
                href="https://www.facebook.com/yashasnarayanphotography/" 
                target="_blank" 
                rel="noreferrer"
                className="p-3.5 bg-neutral-900 hover:bg-[#556B3A] rounded-full border border-white/5 text-[#F3F0E8] hover:text-[#F3F0E8] transition-all cursor-pointer"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          <style>{`
            @keyframes marquee {
              0% { transform: translateX(0%); }
              100% { transform: translateX(-50%); }
            }
            .marquee-track {
              display: flex;
              width: max-content;
              animation: marquee 30s linear infinite;
            }
            .marquee-container:hover .marquee-track {
              animation-play-state: paused;
            }
          `}</style>
          <div className="marquee-container overflow-hidden w-full">
            <div className="marquee-track gap-6">
              {[...socialPreviews, ...socialPreviews].map((photo, idx) => (
                <div 
                  key={idx}
                  className="group relative rounded-2xl overflow-hidden aspect-square border border-white/5 bg-neutral-900/40 cursor-default w-[280px] sm:w-[320px] lg:w-[360px] shrink-0"
                >
                  <img 
                    src={photo.src} 
                    alt={photo.title}
                    className="w-full h-full object-cover filter brightness-95"
                    referrerPolicy="no-referrer"
                  />
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
