import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, Phone, MapPin, Send, CheckCircle2, MessageCircle } from "lucide-react";
import { SITE } from "../seo/content";

const HEADING = {
  en: { eyebrow: "GET IN TOUCH", title: "Contact MotoCore ERP", intro: "Questions about MotoCore, a demo or the early launch offer? Reach our team in Lalitpur directly.", waLabel: "Chat on WhatsApp", wa: "Hello MotoCore, I would like a demo." },
  ne: { eyebrow: "सम्पर्क गर्नुहोस्", title: "MotoCore ERP लाई सम्पर्क गर्नुहोस्", intro: "MotoCore, डेमो वा प्रारम्भिक लन्च अफरबारे प्रश्न छ? ललितपुरस्थित हाम्रो टोलीलाई सिधै सम्पर्क गर्नुहोस्।", waLabel: "WhatsApp मा च्याट गर्नुहोस्", wa: "नमस्ते MotoCore, मलाई डेमो चाहिएको थियो।" },
};

export default function Contact({ lang = "en" }: { lang?: "en" | "ne" }) {
  const h = HEADING[lang];
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    companySize: "dealership",
    message: ""
  });
  
  const [isSent, setIsSent] = useState(false);
  const [showMap, setShowMap] = useState(false);
  const [errorMess, setErrorMess] = useState("");
  const [isLoading, setIsLoading] = useState(false);

 const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setErrorMess("");
  setIsLoading(true);

  if (!formData.name.trim() || !formData.phone.trim()) {
    setErrorMess(lang === "ne" ? "कृपया नाम र फोन नम्बर भर्नुहोस्।" : "Please fill out your name and phone number.");
    setIsLoading(false);
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (formData.email.trim() && !emailRegex.test(formData.email)) {
    setErrorMess("That email address does not look right. Fix it, or leave it empty.");
    setIsLoading(false);
    return;
  }

  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...formData,
        businessName: "Not provided",
        businessType: formData.companySize,
        formType: "contact",
        // Where the visitor came from, so we know which page and search brought the lead
        source: [window.location.pathname, document.referrer && `ref: ${document.referrer}`, window.location.search && `query: ${window.location.search}`].filter(Boolean).join(" | ").slice(0, 400),
      }),
    });

    if (!response.ok) {
      throw new Error("Failed to send inquiry.");
    }

    setIsSent(true);
    setFormData({
      name: "",
      email: "",
      phone: "",
      companySize: "dealership",
      message: "",
    });
  } catch (error) {
    setErrorMess("Your inquiry could not be submitted. Please email us directly at motocorenepal@gmail.com.");
  } finally {
    setIsLoading(false);
  }
};

  return (
    <section id="contact" className="py-24 md:py-32 bg-[var(--bg)] text-[var(--text)] scroll-mt-10">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          
          {/* Column Left: Contact Info and Visual Card */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="space-y-6 text-left">
              <span className="text-xs font-bold font-display tracking-widest text-brand-red uppercase">
                {h.eyebrow}
              </span>
              <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight font-display text-[var(--text)]">
                {h.title}
              </h2>
              <div className="h-1 w-16 bg-brand-red rounded"></div>
              
              <p className="text-sm md:text-base text-[var(--text)] opacity-70 leading-relaxed max-w-sm">
                {h.intro}
              </p>
              <a
                href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(h.wa)}`}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 text-sm font-bold text-white hover:brightness-95"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                {h.waLabel}
              </a>
            </div>

            {/* Direct Lines */}
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-[var(--bg-secondary)] rounded-xl text-brand-red border border-[var(--border)]">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="text-left">
                  <p className="text-[10px] uppercase font-bold text-[var(--text)] opacity-50">EMAIL SUPPORT</p>
                  <a href="mailto:motocorenepal@gmail.com" className="text-sm md:text-base font-bold text-[var(--text)] hover:text-brand-red transition-colors">
                    motocorenepal@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="p-3 bg-[var(--bg-secondary)] rounded-xl text-brand-red border border-[var(--border)]">
                  <Phone className="h-5 w-5" />
                </div>
                <div className="text-left">
                  <p className="text-[10px] uppercase font-bold text-[var(--text)] opacity-50">DIRECT LINE</p>
                  <a href="tel:+9779863473651" className="text-sm md:text-base font-bold text-[var(--text)] hover:text-brand-red transition-colors">
                    +977 9863473651
                  </a>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="p-3 bg-[var(--bg-secondary)] rounded-xl text-brand-red border border-[var(--border)]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div className="text-left">
                  <p className="text-[10px] uppercase font-bold text-[var(--text)] opacity-50">HEADQUARTERS</p>
                  <p className="text-sm md:text-base font-bold text-[var(--text)]">
                    Sanepa, Lalitpur, Nepal
                  </p>
                </div>
              </div>
            </div>

            {/* Office map: loaded only when asked for (Google Maps is heavy) */}
            <div className="relative rounded-2xl overflow-hidden h-40 border border-[var(--border)] shadow-md bg-[var(--bg-secondary)]">
              {showMap ? (
                <iframe
                  title="MotoCore office location in Sanepa, Lalitpur on Google Maps"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3533.036205783378!2d85.30035305032845!3d27.68527583696681!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb19002114198f%3A0x52f208002bfa067!2sCodesc%20Nepal%20Pvt%20Ltd!5e0!3m2!1sen!2snp!4v1787222188007!5m2!1sen!2snp"
                  className="w-full h-full"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                ></iframe>
              ) : (
                <div className="flex h-full flex-col items-center justify-center gap-2 text-sm">
                  <button type="button" onClick={() => setShowMap(true)} className="rounded-lg border border-[var(--border)] bg-[var(--card)] px-4 py-2 font-semibold hover:border-brand-red">
                    Show map
                  </button>
                  <a href="https://www.google.com/maps/search/?api=1&query=27.685276,85.300353" target="_blank" rel="noopener noreferrer" className="text-xs font-semibold text-brand-red hover:underline">
                    Open in Google Maps
                  </a>
                </div>
              )}
            </div>

          </div>

          {/* Column Right: Interactive Contact Form Cards */}
          <div className="lg:col-span-7 bg-[var(--bg-secondary)] border border-[var(--border)] rounded-3xl p-8 md:p-10 shadow-lg hover:shadow-2xl transition-all flex flex-col justify-center">
            
            <AnimatePresence mode="wait">
              {!isSent ? (
                <motion.form
                  key="contact-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-6 text-left"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="contact-name" className="text-xs font-bold tracking-wider text-[var(--text)] opacity-75 uppercase">
                        Full Name <span className="text-brand-red">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        id="contact-name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="John Doe"
                        className="w-full bg-[var(--card)] border border-[var(--border)] rounded-xl px-4 py-3.5 text-sm font-bold text-[var(--text)] placeholder:text-[var(--text)]/45 focus:outline-none focus:ring-2 focus:ring-brand-red/50"
                      />
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="contact-email" className="text-xs font-bold tracking-wider text-[var(--text)] opacity-75 uppercase">
                        {lang === "ne" ? "इमेल (ऐच्छिक)" : "Email (optional)"}
                      </label>
                      <input
                        type="email"
                        id="contact-email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="john@company.com"
                        className="w-full bg-[var(--card)] border border-[var(--border)] rounded-xl px-4 py-3.5 text-sm font-bold text-[var(--text)] placeholder:text-[var(--text)]/45 focus:outline-none focus:ring-2 focus:ring-brand-red/50"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="contact-phone" className="text-xs font-bold tracking-wider text-[var(--text)] opacity-75 uppercase">
                        Phone Number <span className="text-brand-red">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        id="contact-phone"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+977 9863473651"
                        className="w-full bg-[var(--card)] border border-[var(--border)] rounded-xl px-4 py-3.5 text-sm font-bold text-[var(--text)] placeholder:text-[var(--text)]/45 focus:outline-none focus:ring-2 focus:ring-brand-red/50"
                      />
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="contact-type" className="text-xs font-bold tracking-wider text-[var(--text)] opacity-75 uppercase">
                        Primary Business Type
                      </label>
                      <select
                        id="contact-type"
                        value={formData.companySize}
                        onChange={(e) => setFormData({ ...formData, companySize: e.target.value })}
                        className="w-full bg-[var(--card)] border border-[var(--border)] rounded-xl px-4 py-3.5 text-sm font-bold text-[var(--text)] focus:outline-none focus:ring-2 focus:ring-brand-red/50 cursor-pointer"
                      >
                        <option value="bike_showroom">Bike / EV Showroom</option>
                        <option value="dealership">Vehicle Dealership</option>
                        <option value="workshop">Service Workshop</option>
                        <option value="distributor">Parts Distributor</option>
                        <option value="enterprise">Automotive Group</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="contact-message" className="text-xs font-bold tracking-wider text-[var(--text)] opacity-75 uppercase">
                      Inquiry Details
                    </label>
                    <textarea
                      rows={4}
                      id="contact-message"
                        value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell us about your business and what you would like to see..."
                      className="w-full bg-[var(--card)] border border-[var(--border)] rounded-xl px-4 py-3.5 text-sm font-bold text-[var(--text)] placeholder:text-[var(--text)]/45 focus:outline-none focus:ring-2 focus:ring-brand-red/50"
                    ></textarea>
                  </div>

                  {errorMess && (
                    <p className="text-xs text-brand-red font-bold">{errorMess}</p>
                  )}

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center bg-brand-red hover:bg-[#C20510] text-white text-sm font-bold uppercase tracking-wider py-4 rounded-xl transition-all shadow-lg shadow-brand-red/25 active:scale-95 cursor-pointer"
                  >
                    <span>{isLoading ? "Submitting..." : "Send Inquiry Message"}</span>
                    <Send className="ml-2.5 h-4 w-4" />
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="contact-success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center p-8 space-y-6"
                >
                  <div className="inline-flex p-4 rounded-full bg-emerald-500/15 text-emerald-500 shadow-inner">
                    <CheckCircle2 className="h-10 w-10 stroke-[2]" />
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="text-xl md:text-2xl font-bold font-display text-[var(--text)]">
                      Your Inquiry Has Been Submitted Successfully
                    </h3>
                    <p className="text-sm text-[var(--text)] opacity-70 max-w-sm mx-auto leading-relaxed">
                      Thank you for your message and interest in MotoCore ERP. Our team has received your inquiry and will get back to you within 12 business hours.
                    </p>
                  </div>

                  <button
                    onClick={() => setIsSent(false)}
                    className="bg-[var(--bg-secondary)] hover:bg-[var(--border)] text-[var(--text)] text-xs font-bold uppercase tracking-wider px-6 py-3 rounded-xl transition-colors border border-[var(--border)]"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

          </div>

        </div>

      </div>
    </section>
  );
}
