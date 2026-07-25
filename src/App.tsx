import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FeaturedWork from "./components/FeaturedWork";
import Pillars from "./components/Pillars";
import InteractiveROI from "./components/InteractiveROI";
import CaseStudies from "./components/CaseStudies";
import Process from "./components/Process";
import Pricing from "./components/Pricing";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import BookingModal from "./components/BookingModal";
import AdminPanel from "./components/AdminPanel";
import { ArrowRight, Sparkles, Star, ShieldCheck, Zap } from "lucide-react";

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<string>("Growth Tier");

  const handleOpenBooking = (planName?: string) => {
    if (planName) {
      setSelectedPlan(planName);
    } else {
      setSelectedPlan("Growth Tier");
    }
    setIsBookingOpen(true);
  };

  const handleCloseBooking = () => {
    setIsBookingOpen(false);
  };

  return (
    <div className="relative min-h-screen bg-brand-bg text-white selection:bg-brand-accent selection:text-white" id="app-root-container">
      {/* Top sticky minimalist navbar */}
      <Navbar onOpenBooking={handleOpenBooking} />

      {/* Main Structural Centered Content Container */}
      <main className="relative flex flex-col items-center justify-center w-full" id="main-content-flow">
        
        {/* Full-width interactive hero */}
        <div className="w-full">
          <Hero onOpenBooking={handleOpenBooking} />
        </div>

        {/* Minimalist social proof bar - centered */}
        <div className="w-full bg-[#0E0E11]/60 py-8 border-y border-white/[0.04]" id="social-proof-bar">
          <div className="mx-auto max-w-7xl px-4 text-center">
            <p className="text-[10px] font-bold tracking-[0.25em] text-white/35 uppercase mb-6">
              PARTNERED WITH WORLD CLASS COMMERCE BRANDS
            </p>
            
            <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
              <span className="text-sm font-black tracking-widest text-white">VANGUARD EDITORIAL</span>
              <span className="text-sm font-black tracking-widest text-white">HYPER SCALE MEDIA</span>
              <span className="text-sm font-black tracking-widest text-white">APEX ACQUISITION</span>
              <span className="text-sm font-black tracking-widest text-white">CHRONOS BRAND</span>
            </div>
          </div>
        </div>

        {/* Showcase Portfolio of Video Work */}
        <div className="w-full">
          <FeaturedWork />
        </div>

        {/* 3 Core Pillars Section */}
        <div className="w-full">
          <Pillars />
        </div>

        {/* Interactive ROI Calculator */}
        <div className="w-full">
          <InteractiveROI />
        </div>

        {/* Brand Case Studies Section */}
        <div className="w-full">
          <CaseStudies onOpenBooking={handleOpenBooking} />
        </div>

        {/* Dynamic "Our Process" Section */}
        <div className="w-full">
          <Process />
        </div>

        {/* Pricing Tiers (2 Centered Cards) */}
        <div className="w-full">
          <Pricing onOpenBooking={handleOpenBooking} />
        </div>

        {/* Objection buster / FAQ accordian */}
        <div className="w-full">
          <FAQ />
        </div>

        {/* Final Conversion Callout Section - Centered */}
        <section className="relative w-full py-20 bg-gradient-to-b from-[#0E0E11] to-[#0B0B0D] border-t border-white/[0.04]" id="final-cta-section">
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <div className="glow-spot-blue absolute top-1/2 left-1/2 h-[350px] w-[350px] -translate-x-1/2 -translate-y-1/2 rounded-full" />
          </div>

          <div className="relative z-10 mx-auto max-w-3xl px-4 text-center space-y-8">
            <span className="inline-flex items-center gap-1 text-[10px] font-bold tracking-[0.2em] text-brand-success bg-brand-success/10 px-3.5 py-1 rounded-full uppercase">
              <Sparkles className="h-3 w-3" /> CAP LIMIT RECRUITMENT OPEN
            </span>
            
            <h2 className="text-3xl font-black tracking-tight text-white sm:text-4xl md:text-5xl leading-tight">
              Ready to Turn Social Views <br />
              Into Automated Cash Flow?
            </h2>
            
            <p className="mx-auto max-w-xl text-sm sm:text-base text-white/60 font-light leading-relaxed">
              We only accept 4 new brand partners per month to guarantee absolute creative quality and strict 48 hour delivery SLAs. Secure your slot prior to calendar capacity limits.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <button
                onClick={() => handleOpenBooking()}
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-brand-accent px-8 py-4 text-xs font-bold uppercase tracking-wider text-white hover:bg-brand-accent/90 transition-all shadow-md shadow-brand-accent/20 cursor-pointer active:scale-95"
                id="final-call-to-action-btn"
              >
                <span>Scale Your Ads Today</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>

            <div className="flex items-center justify-center gap-6 text-xs text-white/40 pt-4">
              <span className="flex items-center gap-1">
                <ShieldCheck className="h-4 w-4 text-brand-success" /> Fully Covered NDA
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Zap className="h-4 w-4 text-brand-success" /> 48 Hour Delivery SLA
              </span>
            </div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <Footer onOpenAdmin={() => setIsAdminOpen(true)} />

      {/* Consultation Booking Modal Container */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={handleCloseBooking}
        preselectedPlan={selectedPlan}
      />

      {/* Admin Panel Overlay */}
      <AdminPanel
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
      />
    </div>
  );
}
