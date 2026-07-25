import { useState, useRef, UIEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Check, Sparkles, Zap, ArrowRight, Info } from "lucide-react";
import { PricingPlan } from "../types";

interface PricingProps {
  onOpenBooking: (planName?: string) => void;
}

type TabType = "short" | "long";

export default function Pricing({ onOpenBooking }: PricingProps) {
  const [activeTab, setActiveTab] = useState<TabType>("short");
  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({});
  const gridRef = useRef<HTMLDivElement>(null);

  const toggleCardExpanded = (id: string) => {
    setExpandedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleTabChange = (tab: TabType) => {
    setActiveTab(tab);
    setActiveCardIndex(0);
    if (gridRef.current) {
      gridRef.current.scrollTo({ left: 0, behavior: "smooth" });
    }
  };

  const handleScroll = (e: UIEvent<HTMLDivElement>) => {
    const container = e.currentTarget;
    const scrollLeft = container.scrollLeft;
    // Calculate which card is in view based on scroll position
    const cardWidth = container.clientWidth * 0.88;
    if (cardWidth > 0) {
      const index = Math.round(scrollLeft / (cardWidth + 20));
      setActiveCardIndex(Math.min(activePlans.length - 1, Math.max(0, index)));
    }
  };

  const scrollToCard = (index: number) => {
    if (gridRef.current) {
      const cardWidth = gridRef.current.clientWidth * 0.88;
      gridRef.current.scrollTo({
        left: index * (cardWidth + 20),
        behavior: "smooth"
      });
      setActiveCardIndex(index);
    }
  };

  const shortFormPlans: PricingPlan[] = [
    {
      id: "sf-starter",
      name: "Starter",
      price: "$995",
      priceSub: "/month",
      description: "Perfect for founders, startups, and growing brands building a consistent content presence.",
      features: [
        "10 Custom Short Form Videos",
        "Up to 60 Seconds Per Video",
        "Platform Optimized for TikTok Reels and Shorts",
        "Performance Focused Editing",
        "Dynamic Captions & Motion Graphics",
        "Premium Color Enhancement",
        "Licensed Stock Footage (When Needed)",
        "1 Hook Variation Per Video",
        "48 Hour Turnaround",
        "2 Revision Rounds",
        "Dedicated Project Manager",
      ],
      deliveryTime: "48 Hour SLA",
      ctaText: "Get Started",
      isPopular: false,
    },
    {
      id: "sf-growth",
      name: "Growth",
      price: "$1,480",
      priceSub: "/month",
      description: "Built for brands ready to scale content production and create more winning creatives every month.",
      features: [
        "15 Custom Short Form Videos",
        "Up to 60 Seconds Per Video",
        "2 Strategic Hook Variations Per Video",
        "High Retention Editing Style",
        "Dynamic Captions & Motion Graphics",
        "Premium Color Enhancement",
        "Licensed Stock Footage (When Needed)",
        "Platform Optimization",
        "Unlimited Revisions",
        "Guaranteed 48 Hour Turnaround",
        "Monthly Creative Review",
        "Dedicated Project Manager",
      ],
      deliveryTime: "Most Popular",
      ctaText: "Choose Growth",
      isPopular: true,
    },
    {
      id: "sf-pro",
      name: "Pro Partner",
      price: "$2,970",
      priceSub: "/month",
      description: "A complete creative partnership for brands and agencies that need consistent, high volume production.",
      features: [
        "Up to 30 Custom Short Form Videos",
        "3 Strategic Hook Variations Per Video",
        "Performance Ad Creative Editing",
        "Creative Testing Support",
        "Advanced Motion Graphics & Premium VFX",
        "Priority Delivery Queue SLA",
        "Unlimited Revisions",
        "Dedicated Slack Channel",
        "Weekly Strategy Calls",
        "Dedicated Creative Manager",
        "Monthly Creative Performance Review",
        "Priority Support",
      ],
      deliveryTime: "Priority SLA Queue",
      ctaText: "Book a Strategy Call",
      isPopular: false,
    },
  ];

  const longFormPlans: PricingPlan[] = [
    {
      id: "lf-starter",
      name: "Starter",
      price: "$1,570",
      priceSub: "/month",
      description: "Professional editing for creators, coaches, podcasts, and businesses producing long form content.",
      features: [
        "4 Long Form Videos",
        "Up to 20 Minutes Per Video",
        "4 Short Form Clips Included",
        "Professional Storytelling Edit",
        "Motion Graphics",
        "Audio Enhancement",
        "Premium Color Enhancement",
        "B Roll Integration",
        "Branded Intro & Outro",
        "2 Revision Rounds",
        "5 to 7 Business Day Delivery",
      ],
      deliveryTime: "Standard SLA",
      ctaText: "Get Started",
      isPopular: false,
    },
    {
      id: "lf-growth",
      name: "Growth",
      price: "$2,470",
      priceSub: "/month",
      description: "Designed for YouTube channels, podcasts, educational brands, and businesses publishing consistently.",
      features: [
        "4 Premium Long Form Videos",
        "Up to 30 Minutes Per Video",
        "12 Short Form Clips Included",
        "Advanced Storytelling Edit",
        "Premium Motion Graphics",
        "Professional Audio Mixing",
        "Thumbnail Design",
        "Hook Optimization",
        "Platform Ready Exports",
        "Unlimited Revisions",
        "Priority Delivery",
        "Monthly Strategy Call",
      ],
      deliveryTime: "Most Popular",
      ctaText: "Choose Growth",
      isPopular: true,
    },
    {
      id: "lf-pro",
      name: "Pro",
      price: "$3,950",
      priceSub: "/month",
      description: "A complete production solution for creators, agencies, and brands publishing content at scale.",
      features: [
        "8 Premium Long Form Videos",
        "Up to 45 Minutes Per Video",
        "30 Short Form Clips Included",
        "Cinematic Editing",
        "Advanced Motion Graphics Package",
        "Professional Audio Mixing",
        "Storytelling Optimization",
        "Thumbnail Design",
        "Dedicated Video Editor",
        "Dedicated Project Manager",
        "Private Slack Channel",
        "Weekly Strategy Sessions",
        "Priority Turnaround",
        "Unlimited Revisions",
      ],
      deliveryTime: "Full Stack Service",
      ctaText: "Contact Sales",
      isPopular: false,
    },
  ];

  const activePlans = activeTab === "short" ? shortFormPlans : longFormPlans;

  return (
    <section className="relative px-4 py-24 bg-[#0B0B0D] sm:px-6 lg:px-8 border-t border-white/[0.04]" id="pricing-section">
      {/* Visual background elements */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className={`absolute top-1/2 left-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-750 blur-[130px] opacity-25 ${
          activeTab === "short" ? "bg-[#3B82F6]" : "bg-[#22C55E]"
        }`} />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Section Header - Centered & Spacious */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className={`text-xs font-bold tracking-[0.25em] uppercase transition-colors duration-500 ${
            activeTab === "short" ? "text-[#3B82F6]" : "text-[#22C55E]"
          }`}>
            MEMBERSHIP TIERS
          </span>
          <h2 className="text-2xl xs:text-3xl sm:text-5xl font-black tracking-tight text-white">
            Simple, Performance Driven Pricing
          </h2>
          <p className="text-sm sm:text-base text-white/50 max-w-2xl mx-auto">
            No bloated agency overheads, unpredictable fees, or hidden retainers. Select a transparent flat monthly subscription that perfectly matches your content goals.
          </p>

          {/* Premium Selector System with Motion Slider */}
          <div className="pt-6 flex flex-col items-center gap-2">
            <div className="relative inline-flex rounded-full bg-white/[0.03] border border-white/10 p-1">
              {/* Short Form tab button */}
              <button
                onClick={() => handleTabChange("short")}
                className="relative px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-colors duration-300 cursor-pointer select-none"
                id="tab-short-form"
              >
                {activeTab === "short" && (
                  <motion.span
                    layoutId="pricingActiveTab"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#3B82F6]"
                  />
                )}
                <span className={`relative z-10 transition-colors duration-300 ${
                  activeTab === "short" ? "text-white" : "text-white/60 hover:text-white"
                }`}>
                  Short Form Editing
                </span>
              </button>

              {/* Long Form tab button */}
              <button
                onClick={() => handleTabChange("long")}
                className="relative px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-colors duration-300 cursor-pointer select-none"
                id="tab-long-form"
              >
                {activeTab === "long" && (
                  <motion.span
                    layoutId="pricingActiveTab"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#22C55E]"
                  />
                )}
                <span className={`relative z-10 transition-colors duration-300 ${
                  activeTab === "long" ? "text-white" : "text-white/60 hover:text-white"
                }`}>
                  Long Form Editing
                </span>
              </button>
            </div>
            
            {/* Mobile design indicator */}
            <span className="text-[10px] font-semibold text-white/30 tracking-widest uppercase md:hidden block mt-2">
              Select your tier below
            </span>
          </div>
        </div>

        {/* Mobile Swipe Hint Indicator */}
        <div className="flex md:hidden justify-center items-center gap-2 text-xs text-white/40 font-medium mb-8 bg-white/[0.03] border border-white/5 rounded-full px-4 py-1.5 w-fit mx-auto animate-pulse" id="swipe-hint-pricing">
          <span className="inline-block animate-bounce-horizontal">←</span>
          <span>Swipe to compare pricing plans</span>
          <span className="inline-block animate-bounce-horizontal text-[#22C55E]">→</span>
        </div>

        {/* Pricing Cards Grid - Horizontal Snap-Scroll on Mobile, Grid on Desktop */}
        <div 
          ref={gridRef}
          onScroll={handleScroll}
          className="flex md:grid md:grid-cols-3 gap-6 md:gap-8 max-w-7xl mx-auto items-stretch overflow-x-auto md:overflow-visible snap-x snap-mandatory pt-8 pb-6 md:pt-0 md:pb-0 scrollbar-none -mx-4 px-4 md:mx-0 md:px-0" 
          id="pricing-grid"
        >
          {activePlans.map((p, idx) => {
            const isActiveMobile = activeCardIndex === idx;
            const borderBgClass = p.isPopular
              ? "bg-[#22C55E]/5 border-2 border-[#22C55E] shadow-2xl shadow-[#22C55E]/10"
              : "bg-white/5 border border-white/10";
            
            const zIndexClass = isActiveMobile
              ? "z-30 scale-[1.01] !border-white/35 shadow-2xl shadow-white/5"
              : p.isPopular
                ? "z-10 md:z-10 hover:z-40 md:hover:scale-[1.02]"
                : "z-0 md:z-0 hover:z-40 md:hover:scale-[1.02]";

            return (
              <div
                key={p.id}
                className={`relative flex flex-col justify-between rounded-2xl p-5 xs:p-6 sm:p-8 transition-all duration-300 snap-center shrink-0 w-[85vw] xs:w-[80vw] sm:w-[380px] md:w-auto ${zIndexClass} ${borderBgClass}`}
                id={`pricing-card-${p.id}`}
              >
                {/* Highlight ribbon for Growth (Most Popular) tier */}
                {p.isPopular && (
                  <span className="absolute top-0 right-6 -translate-y-1/2 bg-[#22C55E] px-3.5 py-1 rounded-full text-[9px] font-black tracking-widest text-white uppercase flex items-center gap-1 z-50">
                    <Sparkles className="h-3 w-3 animate-spin" /> MOST POPULAR
                  </span>
                )}

                {/* Tier Header */}
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-black tracking-tight text-white flex items-center gap-2">
                      {p.isPopular && <span className="text-[#22C55E] text-lg sm:text-xl">⭐</span>}
                      {p.name}
                    </h3>
                    <p className="mt-2 text-[11px] sm:text-xs text-white/50 leading-relaxed min-h-0 md:min-h-[48px]">
                      {p.description}
                    </p>
                  </div>

                  {/* Pricing values */}
                  <div className="pt-1 flex items-baseline">
                    <span className="text-3xl xs:text-4xl sm:text-5xl font-black tracking-tight text-white">
                      {p.price}
                    </span>
                    <span className="ml-1 text-xs sm:text-sm font-medium text-white/40">
                      {p.priceSub}
                    </span>
                  </div>

                  {/* Key feature SLA highlight */}
                  <div className="inline-flex items-center gap-1.5 rounded-md bg-white/5 px-2.5 py-1 text-[10px] font-bold text-white/70">
                    <Zap className={`h-3.5 w-3.5 ${p.isPopular ? "text-[#22C55E]" : "text-[#3B82F6]"}`} />
                    <span>{p.deliveryTime}</span>
                  </div>

                  {/* Divider */}
                  <div className="h-px bg-white/5 my-3" />

                  {/* Feature List */}
                  <ul className="space-y-2" id={`features-list-${p.id}`}>
                    {p.features.slice(0, expandedCards[p.id] ? p.features.length : 5).map((f, index) => (
                      <li key={index} className="flex items-start gap-2.5 text-[11px] sm:text-xs text-white/80 leading-normal">
                        <Check className="h-3.5 w-3.5 text-[#22C55E] flex-shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>

                  {p.features.length > 5 && (
                    <button
                      onClick={() => toggleCardExpanded(p.id)}
                      className={`mt-2.5 text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors ${
                        p.isPopular ? "text-[#22C55E] hover:text-[#22C55E]/80" : "text-[#3B82F6] hover:text-[#3B82F6]/80"
                      }`}
                    >
                      <span>{expandedCards[p.id] ? "− Hide full specifications" : `+ Show ${p.features.length - 5} more features`}</span>
                    </button>
                  )}
                </div>

                {/* Action CTA Trigger Button */}
                <div className="mt-6 pt-3">
                  <button
                    onClick={() => onOpenBooking(`${activeTab === "short" ? "Short Form" : "Long Form"} ${p.name}`)}
                    className={`w-full py-3 sm:py-4 px-5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 group cursor-pointer ${
                      p.isPopular
                        ? "bg-[#22C55E] text-white hover:bg-[#22C55E]/90 shadow-lg shadow-[#22C55E]/30"
                        : "bg-white/5 text-white hover:bg-white/10 border border-white/10"
                    }`}
                    id={`cta-btn-${p.id}`}
                  >
                    <span>{p.ctaText}</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile Swipe Indicators (only visible on mobile) */}
        <div className="flex md:hidden justify-center items-center gap-2.5 mt-6" id="pricing-mobile-dots">
          {activePlans.map((_, idx) => (
            <button
              key={idx}
              onClick={() => scrollToCard(idx)}
              className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                activeCardIndex === idx 
                  ? `w-8 ${activeTab === "short" ? "bg-[#3B82F6]" : "bg-[#22C55E]"}` 
                  : "w-2.5 bg-white/20 hover:bg-white/40"
              }`}
              aria-label={`Go to card ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
