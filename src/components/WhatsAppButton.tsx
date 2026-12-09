import { MessageCircle } from "lucide-react";
import { SITE } from "../seo/content";

const TEXT = {
  en: "Hello MotoCore, I would like to know more about",
  ne: "नमस्ते MotoCore, मलाई यसबारे जानकारी चाहिएको थियो:",
};

/** Floating WhatsApp chat button on every page. The message names the page the visitor was reading, so a WhatsApp lead arrives with its source. */
export default function WhatsAppButton({ lang }: { lang: "en" | "ne" }) {
  const href = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(TEXT[lang])}`;
  // Add the page the visitor is on at click time (the pre-rendered HTML is the same for everyone)
  const addPage = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const page = document.title.split("|")[0].trim() || window.location.pathname;
    e.currentTarget.href = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(`${TEXT[lang]} ${page} (${window.location.pathname})`)}`;
  };
  return (
    <a
      href={href}
      onClick={addPage}
      target="_blank"
      rel="noopener"
      aria-label={lang === "ne" ? "WhatsApp मा च्याट गर्नुहोस्" : "Chat with MotoCore on WhatsApp"}
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-bold text-white shadow-lg hover:brightness-95 focus:outline-none focus:ring-2 focus:ring-[#25D366] focus:ring-offset-2"
    >
      <MessageCircle className="h-5 w-5" aria-hidden="true" />
      <span className="hidden sm:inline">{lang === "ne" ? "WhatsApp मा च्याट" : "Chat on WhatsApp"}</span>
    </a>
  );
}
