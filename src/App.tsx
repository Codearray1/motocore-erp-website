import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrustedBy from "./components/TrustedBy";
import Features from "./components/Features";
import IndustrySection from "./components/IndustrySection";
import EarlyAccess from "./components/EarlyAccess";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { EarlyAccessModal, DemoRequestModal } from "./components/LaunchDialogs";
import NadaExclusive from "./components/NadaExclusive";
import ProductPage from "./pages/ProductPage";
import ProductsPage from "./pages/ProductsPage";
import LegalPage from "./pages/LegalPage";
import ProductStrip from "./components/ProductStrip";
import LatestPosts from "./components/LatestPosts";
import FeaturedBike from "./components/FeaturedBike";
import AppShowcase from "./components/AppShowcase";
import HomeFaq from "./components/HomeFaq";
import { HOME_FAQ_NE } from "./seo/content";
import WhatsAppButton from "./components/WhatsAppButton";
import { BlogArticle, BlogIndex } from "./pages/BlogPage";
import type { RouteDef } from "./seo/routes";

export default function App({ route }: { route: RouteDef }) {
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true);
  const [isEarlyAccessOpen, setIsEarlyAccessOpen] = useState<boolean>(false);
  const [isDemoRequestOpen, setIsDemoRequestOpen] = useState<boolean>(false);

  // Sync theme with local storage on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem("motocore_theme");
    let prefersDark = true;
    if (savedTheme) {
      prefersDark = savedTheme === "dark";
    } else {
      // Detect system preference on first visit
      prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    }
    
    setIsDarkMode(prefersDark);
    if (prefersDark) {
      document.documentElement.classList.add("dark");
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      document.documentElement.setAttribute("data-theme", "light");
    }
  }, []);

  // Theme Toggle Trigger Handler
  const handleToggleTheme = () => {
    const nextTheme = !isDarkMode;
    setIsDarkMode(nextTheme);
    
    if (nextTheme) {
      document.documentElement.classList.add("dark");
      document.documentElement.setAttribute("data-theme", "dark");
      localStorage.setItem("motocore_theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      document.documentElement.setAttribute("data-theme", "light");
      localStorage.setItem("motocore_theme", "light");
    }
  };

  const handleOpenEarlyAccess = () => setIsEarlyAccessOpen(true);
  const handleOpenDemoRequest = () => setIsDemoRequestOpen(true);
  const handleCloseAllModals = () => {
    setIsEarlyAccessOpen(false);
    setIsDemoRequestOpen(false);
  };

  return (
    <div id="top" className="min-h-screen flex flex-col font-sans bg-[var(--bg)] text-[var(--text)]">
      {/* 1. Global Navigation Bar */}
      <Navbar 
        route={route}
        isDarkMode={isDarkMode} 
        onToggleTheme={handleToggleTheme} 
        onOpenEarlyAccess={handleOpenEarlyAccess} 
      />

      {/* 2. Main content: the home sections, or a search landing page */}
      {route.kind !== "home" ? (
        <main className="flex-grow mt-7">
          {route.kind === "product" && route.page && <ProductPage page={route.page} />}
          {route.kind === "products" && route.hub && <ProductsPage lang={route.lang} hub={route.hub} faq={route.path === "/ne" ? HOME_FAQ_NE : undefined} />}
          {route.kind === "legal" && route.legal && <LegalPage doc={route.legal} />}
          {route.kind === "blog" && <BlogIndex />}
          {route.kind === "post" && route.post && <BlogArticle post={route.post} />}
        </main>
      ) : (
      <main className="flex-grow mt-7">
        {/* Launch Intro Block with Ticking HUD Countdown */}
        <Hero 
          // onOpenEarlyAccess={handleOpenEarlyAccess} 
          // onOpenDemoRequest={handleOpenDemoRequest} 
        />
        
        {/* Sector validation caps */}
        <TrustedBy />

        {/* The MotoCore product line */}
        <ProductStrip />

        {/* Featured product: MotoCore Bike */}
        <FeaturedBike />

        {/* MotoCore Bike mobile app: real screens */}
        <AppShowcase />

        {/* Early launch offer (Parts, Workshop, Recon-Lite) */}
        <NadaExclusive />

        {/* 8-Card Business Management Feature Suite */}
        <Features />

        {/* Industry Focus Showcase & Core Benefits checks */}
        <IndustrySection />

        {/* Newest blog posts */}
        <LatestPosts />

        <HomeFaq />

        {/* Priority registration block */}
        <EarlyAccess />

        {/* Multi-Branch inquiries form and contacts details */}
        <Contact />
      </main>
      )}

      {/* 3. Global Footer & upper Features Bar alignment */}
      <Footer route={route} />

      {/* Interactive overlays & forms */}
      <EarlyAccessModal isOpen={isEarlyAccessOpen} onClose={handleCloseAllModals} />
      <DemoRequestModal isOpen={isDemoRequestOpen} onClose={handleCloseAllModals} />
      <WhatsAppButton lang={route.lang} />
    </div>
  );
}
