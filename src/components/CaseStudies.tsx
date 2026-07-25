import { useState, useRef, UIEvent } from "react";
import { motion } from "motion/react";
import { CheckCircle2, TrendingUp, Sparkles, ArrowRight, Video, Target, DollarSign } from "lucide-react";

interface CaseStudiesProps {
  onOpenBooking: () => void;
}

export default function CaseStudies({ onOpenBooking }: CaseStudiesProps) {
  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const gridRef = useRef<HTMLDivElement>(null);

  const handleScroll = (e: UIEvent<HTMLDivElement>) => {
    const container = e.currentTarget;
    const scrollLeft = container.scrollLeft;
    const cardWidth = container.clientWidth * 0.88;
    if (cardWidth > 0) {
      const index = Math.round(scrollLeft / (cardWidth + 20));
      setActiveCardIndex(Math.min(cases.length - 1, Math.max(0, index)));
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

  const cases = [
    {
      client: "Aura Cosmetics",
      industry: "Ecommerce",
      results: [
        { label: "ROAS Attained", value: "5.8x", icon: TrendingUp },
        { label: "Impression Lift", value: "+240%", icon: Target },
        { label: "CPL Reduced", value: "-44%", icon: DollarSign },
      ],
      hookStrategy: "The 3 Second Split Comparison",
      retentionRate: "74% Hook Rate",
      description: "We replaced their generic product footage with high impact side by side comparison hooks. This kept viewers engaged past the critical 3 second drop off zone, lowering customer acquisition costs dramatically.",
      color: "from-[#22C55E]/10 to-transparent",
      borderColor: "border-[#22C55E]/20",
      accentColor: "text-[#22C55E]",
      badgeBg: "bg-[#22C55E]/10",
      isPopular: true,
    },
    {
      client: "Finch Financial",
      industry: "Fintech & B2C",
      results: [
        { label: "CPL Reduction", value: "-52%", icon: Target },
        { label: "Lead Volume", value: "+3.2x", icon: TrendingUp },
        { label: "Cost Per Call", value: "$42", icon: DollarSign },
      ],
      hookStrategy: "The Contrarian Industry Secret",
      retentionRate: "81% 5 Sec Retention",
      description: "Designed a series of educational 'industry secrets' guides. By utilizing custom kinetic typography and professional, fast paced editing, we filtered and booked high intent qualified calendar calls automatically.",
      color: "from-[#3B82F6]/10 to-transparent",
      borderColor: "border-[#3B82F6]/20",
      accentColor: "text-[#3B82F6]",
      badgeBg: "bg-[#3B82F6]/10",
      isPopular: false,
    },
    {
      client: "AeroGear Activewear",
      industry: "D2C Apparel",
      results: [
        { label: "Direct Revenue", value: "$124,000", icon: DollarSign },
        { label: "Paid CTR Lift", value: "+180%", icon: Target },
        { label: "Hook Stop Rate", value: "68%", icon: TrendingUp },
      ],
      hookStrategy: "Dynamic Sound Sync Rhythm",
      retentionRate: "68% Completion",
      description: "Engineered ultra crisp custom kinetic typography and rhythmic audio sound sync transitions. This transformed standard scrolling feeds into immersive brand experiences, generating massive direct sales.",
      color: "from-emerald-500/10 to-transparent",
      borderColor: "border-emerald-500/20",
      accentColor: "text-emerald-400",
      badgeBg: "bg-emerald-500/10",
      isPopular: false,
    }
  ];

  return (
    <section className="relative px-4 py-20 bg-[#0E0E11] sm:px-6 lg:px-8 border-y border-white/[0.04]" id="case-studies-section">
      {/* Background gradients */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="glow-spot-success absolute -top-1/4 left-1/3 h-[500px] w-[500px] rounded-full" />
        <div className="glow-spot-blue absolute bottom-0 right-1/3 h-[500px] w-[500px] rounded-full" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 md:mb-16 space-y-3">
          <span className="text-xs font-bold tracking-[0.25em] text-[#22C55E] uppercase bg-[#22C55E]/10 px-3.5 py-1 rounded-full">
            OUR ACQUISITION METRICS
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white pt-2">
            Real Case Studies. <br />
            Proven Cash Flow.
          </h2>
          <p className="text-sm sm:text-base text-white/50 leading-relaxed">
            How we combine strategic hook engineering, fast paced custom editing, and psychological conversion triggers to scale pipeline for leading commerce brands.
          </p>
        </div>

        {/* Mobile Swipe Hint Indicator */}
        <div className="flex md:hidden justify-center items-center gap-2 text-xs text-white/40 font-medium mb-8 bg-white/[0.03] border border-white/5 rounded-full px-4 py-1.5 w-fit mx-auto" id="swipe-hint-cases">
          <span className="inline-block animate-bounce-horizontal">←</span>
          <span>Swipe to view all case studies</span>
          <span className="inline-block animate-bounce-horizontal text-[#22C55E]">→</span>
        </div>

        {/* Case Studies Grid - Horizontal Swipe on Mobile, Grid on Desktop */}
        <div 
          ref={gridRef}
          onScroll={handleScroll}
          className="flex md:grid md:grid-cols-3 gap-6 md:gap-8 max-w-7xl mx-auto items-stretch overflow-x-auto md:overflow-visible snap-x snap-mandatory pb-6 md:pb-0 scrollbar-none -mx-4 px-4 md:mx-0 md:px-0" 
          id="case-studies-grid"
        >
          {cases.map((c, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className={`relative flex flex-col justify-between rounded-2xl border ${c.borderColor} bg-gradient-to-b ${c.color} p-6 sm:p-8 transition-all duration-300 hover:border-white/10 group snap-center shrink-0 w-[85vw] xs:w-[80vw] sm:w-[380px] md:w-auto`}
              id={`case-card-${idx}`}
            >
              <div className="space-y-6">
                {/* Client & Industry */}
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[10px] font-black tracking-widest text-white/40 uppercase block">
                      {c.industry}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-black tracking-tight text-white mt-1">
                      {c.client}
                    </h3>
                  </div>
                  <span className={`text-[10px] font-black uppercase tracking-wider ${c.accentColor} ${c.badgeBg} px-3 py-1 rounded-md flex items-center gap-1`}>
                    <Sparkles className="h-3 w-3 animate-pulse" /> {c.retentionRate}
                  </span>
                </div>

                {/* Key Metrics Section */}
                <div className="grid grid-cols-3 gap-2 bg-[#050507]/80 p-3.5 rounded-xl border border-white/5">
                  {c.results.map((r, rIdx) => {
                    const MetricIcon = r.icon;
                    return (
                      <div key={rIdx} className="text-center space-y-1">
                        <span className="text-[9px] text-white/40 block font-bold truncate uppercase tracking-wider">
                          {r.label}
                        </span>
                        <span className={`text-base sm:text-lg font-black ${c.accentColor} tracking-tight block`}>
                          {r.value}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Strategy Details */}
                <div className="space-y-2.5">
                  <div className="text-[9px] font-black text-white/30 tracking-widest uppercase">
                    HOOK ARCHITECTURE STYLE
                  </div>
                  <div className="flex items-center gap-2 text-white">
                    <CheckCircle2 className={`h-4.5 w-4.5 ${c.accentColor} flex-shrink-0`} />
                    <span className="text-xs sm:text-sm font-bold tracking-tight">{c.hookStrategy}</span>
                  </div>
                  <p className="text-white/60 leading-relaxed text-xs pt-1">
                    {c.description}
                  </p>
                </div>
              </div>

              {/* Action arrow inside case study */}
              <div className="mt-8 pt-4 border-t border-white/[0.04] flex items-center justify-between text-xs font-bold uppercase tracking-wider text-white/70 group-hover:text-white transition-colors">
                <span>Want results like this?</span>
                <button 
                  onClick={() => onOpenBooking()}
                  className="flex items-center gap-1 text-[#22C55E] hover:underline cursor-pointer"
                >
                  <span>Inquire</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mobile Swipe Indicators (only visible on mobile) */}
        <div className="flex md:hidden justify-center items-center gap-2.5 mt-6" id="case-studies-mobile-dots">
          {cases.map((_, idx) => (
            <button
              key={idx}
              onClick={() => scrollToCard(idx)}
              className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                activeCardIndex === idx 
                  ? "w-8 bg-[#22C55E]" 
                  : "w-2.5 bg-white/20 hover:bg-white/40"
              }`}
              aria-label={`Go to case study ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
