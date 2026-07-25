import { useState, useRef, UIEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  GitBranch, 
  Sparkles, 
  Cpu, 
  Layers, 
  Eye, 
  MousePointerClick, 
  Coins, 
  Check, 
  RotateCcw, 
  Sliders, 
  Tv, 
  ArrowRight,
  TrendingUp,
  Inbox,
  UserCheck,
  ChevronLeft,
  ChevronRight
} from "lucide-react";

export default function Pillars() {
  const [activePillarIndex, setActivePillarIndex] = useState(0);
  const gridRef = useRef<HTMLDivElement>(null);

  const handleScroll = (e: UIEvent<HTMLDivElement>) => {
    const container = e.currentTarget;
    const scrollLeft = container.scrollLeft;
    const cardWidth = container.clientWidth * 0.88;
    if (cardWidth > 0) {
      const index = Math.round(scrollLeft / (cardWidth + 20));
      setActivePillarIndex(Math.min(2, Math.max(0, index)));
    }
  };

  const scrollToPillar = (index: number) => {
    if (gridRef.current) {
      const cardWidth = gridRef.current.clientWidth * 0.88;
      gridRef.current.scrollTo({
        left: index * (cardWidth + 20),
        behavior: "smooth"
      });
      setActivePillarIndex(index);
    }
  };

  // States for interactive simulations inside each pillar card
  const [activeHookIndex, setActiveHookIndex] = useState(0);
  const [visualMode, setVisualMode] = useState<"standard" | "feviqo">("feviqo");
  const [activeWorkflowStep, setActiveWorkflowStep] = useState(0);

  // Hook simulator data
  const hookVariations = [
    {
      title: "Hook A: The Direct Metric Challenge",
      retention: 82,
      text: "“Your agency is losing exactly 34% of its pipeline to this tiny editing mistake...”",
      color: "text-brand-accent",
    },
    {
      title: "Hook B: The Contrarian Pattern Interrupt",
      retention: 94,
      text: "“Stop hiring full time video editors. Here is why the high end brands fired them...”",
      color: "text-brand-success",
    },
    {
      title: "Hook C: The Visual Loop Hook",
      retention: 76,
      text: "“This 3 second visual sequence generated $42,000 without saying a word...”",
      color: "text-amber-400",
    },
  ];

  // Acquisition workflow steps
  const acquisitionWorkflow = [
    {
      title: "1. Raw Footage Intake",
      desc: "Upload your raw footage, zoom recordings, or loom files directly.",
      metric: "Instant Asset Sync",
      icon: Eye,
    },
    {
      title: "2. Strategic Pacing & Cut",
      desc: "Our senior editors structure the story, removing fluff and selecting premium takes.",
      metric: "Optimized Story Pacing",
      icon: Layers,
    },
    {
      title: "3. Sound & Text Polish",
      desc: "We insert custom sound design, color grading, and dynamic kinetic typography.",
      metric: "Dynamic Hook Design",
      icon: MousePointerClick,
    },
    {
      title: "4. Platform Ready Delivery",
      desc: "Get pristine high definition deliverables formatted and optimized for native reach.",
      metric: "48 Hour Max Turnaround",
      icon: UserCheck,
    },
  ];

  return (
    <section className="relative px-4 py-20 bg-[#0B0B0D] sm:px-6 lg:px-8" id="pillars-section">
      {/* Background accents */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="glow-spot-blue absolute top-1/2 left-0 h-[400px] w-[400px] rounded-full -translate-y-1/2" />
        <div className="glow-spot-success absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Section Header - Centered & Spacious */}
        <div className="text-center max-w-2xl mx-auto mb-8 lg:mb-16 space-y-3">
          <span className="text-xs font-bold tracking-[0.2em] text-brand-accent uppercase">
            OUR EDITING METRIC FRAMEWORK
          </span>
          <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white">
            Engineered For Direct ROI
          </h2>
          <p className="text-sm sm:text-base text-white/50">
            We don't create viral noise. We create high performing videos designed to retain viewers and scale brand authority.
          </p>
        </div>

        {/* Mobile Swipe Hint Indicator */}
        <div className="flex lg:hidden justify-center items-center gap-2 text-xs text-white/40 font-medium mb-8 bg-white/[0.03] border border-white/5 rounded-full px-4 py-1.5 w-fit mx-auto" id="swipe-hint-pillars">
          <span className="inline-block animate-bounce-horizontal">←</span>
          <span>Swipe to explore our framework</span>
          <span className="inline-block animate-bounce-horizontal text-[#22C55E]">→</span>
        </div>

        {/* 3 Core Pillars Grid - Horizontal Swipe on Mobile, Grid on Desktop */}
        <div 
          ref={gridRef}
          onScroll={handleScroll}
          className="flex lg:grid lg:grid-cols-3 gap-6 lg:gap-8 max-w-7xl mx-auto items-stretch overflow-x-auto lg:overflow-visible snap-x snap-mandatory pb-6 lg:pb-0 scrollbar-none -mx-4 px-4 lg:mx-0 lg:px-0" 
          id="pillars-grid"
        >
          
          {/* Pillar 1: Strategic Hook Engineering */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/5 bg-white/[0.01] p-4 sm:p-6 lg:p-8 transition-all duration-300 hover:border-white/10 snap-center shrink-0 w-[85vw] xs:w-[80vw] sm:w-[380px] lg:w-auto">
            <div className="space-y-2.5 sm:space-y-4">
              <div className="flex items-center justify-between">
                <div className="text-[#22C55E] font-mono text-[10px] sm:text-xs uppercase font-bold tracking-widest underline underline-offset-4">
                  Strategy
                </div>
                <div className="inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-lg bg-brand-accent/10 text-brand-accent">
                  <GitBranch className="h-4 sm:h-4.5 w-4 sm:w-4.5" />
                </div>
              </div>
               <h3 className="text-base sm:text-xl font-bold tracking-tight text-white pt-0.5">
                Strategic Hook Engineering
              </h3>
              <p className="text-[11px] sm:text-sm leading-relaxed text-white/60">
                A video's success is determined in the first 3 seconds. We build 3 entirely unique hook variations for every single video, allowing systematic split testing for optimal organic and paid distribution.
              </p>
            </div>

            {/* Interactive Split testing simulator */}
            <div className="mt-3 sm:mt-6 lg:mt-8 rounded-xl border border-white/5 bg-white/[0.02] p-2.5 sm:p-4.5 space-y-2 sm:space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[8px] sm:text-[10px] font-bold tracking-widest text-white/40 uppercase">
                  Hook Split Test Simulator
                </span>
                <span className="text-[8px] sm:text-[10px] font-semibold text-brand-success bg-brand-success/10 px-2 py-0.5 rounded-full flex items-center gap-1">
                  <TrendingUp className="h-3 w-3" /> Live Proof
                </span>
              </div>

              {/* Hook selector list */}
              <div className="space-y-1">
                {hookVariations.map((h, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveHookIndex(idx)}
                    className={`w-full text-left p-1.5 sm:p-2.5 rounded-lg border text-[10px] sm:text-xs transition-all flex items-center justify-between ${
                      activeHookIndex === idx
                        ? "border-brand-accent bg-brand-accent/5 text-white"
                        : "border-white/5 bg-transparent text-white/50 hover:border-white/10"
                    }`}
                  >
                    <span className="truncate pr-2">{h.title}</span>
                    <span className={`font-bold flex-shrink-0 ${h.color}`}>{h.retention}% Ret.</span>
                  </button>
                ))}
              </div>

              {/* Simulated Screen Playback Hook content */}
              <div className="rounded-lg bg-[#050507] p-2 sm:p-3 text-center border border-white/5 relative min-h-[48px] sm:min-h-[70px] flex flex-col justify-center">
                <span className="absolute top-1 left-2 text-[6px] sm:text-[8px] font-bold text-white/30 tracking-widest">PREVIEW</span>
                <p className="text-[10px] sm:text-xs italic text-white/80 max-w-xs mx-auto line-clamp-2">
                  {hookVariations[activeHookIndex].text}
                </p>
              </div>
            </div>
          </div>

          {/* Pillar 2: Premium Cinematic Visuals */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/5 bg-white/[0.01] p-4 sm:p-6 lg:p-8 transition-all duration-300 hover:border-white/10 snap-center shrink-0 w-[85vw] xs:w-[80vw] sm:w-[380px] lg:w-auto">
            <div className="space-y-2.5 sm:space-y-4">
              <div className="flex items-center justify-between">
                <div className="text-[#22C55E] font-mono text-[10px] sm:text-xs uppercase font-bold tracking-widest underline underline-offset-4">
                  Production
                </div>
                <div className="inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-lg bg-brand-accent/10 text-brand-accent">
                  <Sparkles className="h-4 sm:h-4.5 w-4 sm:w-4.5" />
                </div>
              </div>
              <h3 className="text-base sm:text-xl font-bold tracking-tight text-white pt-0.5">
                Premium Cinematic Visuals
              </h3>
              <p className="text-[11px] sm:text-sm leading-relaxed text-white/60">
                No low quality stock videos or amateur templates. We leverage custom high-fidelity cinematic grading, native 4K design layouts, custom keyframed vectors, and ultra crisp dynamic typography that aligns strictly with elite corporate branding.
              </p>
            </div>

            {/* Quality Comparison Visual */}
            <div className="mt-3 sm:mt-6 lg:mt-8 rounded-xl border border-white/5 bg-white/[0.02] p-2.5 sm:p-4.5 space-y-2 sm:space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[8px] sm:text-[10px] font-bold tracking-widest text-white/40 uppercase">
                  Visual Fidelity Comparison
                </span>
                <div className="flex bg-[#050507] p-0.5 rounded-md border border-white/5">
                  <button
                    onClick={() => setVisualMode("standard")}
                    className={`px-1.5 sm:px-2 py-0.5 sm:py-1 text-[8px] sm:text-[9px] font-bold rounded-sm transition-all ${
                      visualMode === "standard"
                        ? "bg-white/15 text-white"
                        : "text-white/40 hover:text-white"
                    }`}
                  >
                    STOCK
                  </button>
                  <button
                    onClick={() => setVisualMode("feviqo")}
                    className={`px-1.5 sm:px-2 py-0.5 sm:py-1 text-[8px] sm:text-[9px] font-bold rounded-sm transition-all ${
                      visualMode === "feviqo"
                        ? "bg-brand-accent text-white"
                        : "text-white/40 hover:text-white"
                    }`}
                  >
                    FEVIQO
                  </button>
                </div>
              </div>

              {/* Visual simulated frame */}
              <div className="relative h-16 sm:h-24 w-full overflow-hidden rounded-lg bg-[#050507] border border-white/5 flex items-center justify-center">
                {visualMode === "standard" ? (
                  <div className="text-center p-1.5 sm:p-4 space-y-0.5">
                    <span className="text-base opacity-50">😴</span>
                    <p className="text-[7px] sm:text-[10px] text-white/40 uppercase tracking-widest font-bold">Standard 1080p Stock Footage</p>
                    <p className="text-[7px] sm:text-[9px] text-white/30">Low retention, generic watermark aesthetic</p>
                  </div>
                ) : (
                  <div className="absolute inset-0 p-1.5 sm:p-3 flex flex-col justify-between bg-gradient-to-t from-black/80 via-black/40 to-black/20">
                    <div className="flex justify-between items-center">
                      <span className="text-[6px] sm:text-[8px] font-black tracking-widest text-white/40">FEVIQO ULTRA RENDER</span>
                      <span className="text-[6px] sm:text-[8px] font-bold text-brand-success bg-brand-success/10 px-1.5 py-0.5 rounded">NATIVE 4K</span>
                    </div>
                    
                    {/* Animated kinetic typography simulation */}
                    <div className="text-left space-y-0.5">
                      <span className="text-brand-accent text-[6px] sm:text-[8px] font-black uppercase tracking-wider block">KEY INSIGHT</span>
                      <p className="text-[10px] sm:text-xs font-black tracking-tight text-white animate-pulse">
                        “ACTUAL CONVERSIONS OVER CUTS”
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Pillar 3: Full Scale Post Production */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/5 bg-white/[0.01] p-4 sm:p-6 lg:p-8 transition-all duration-300 hover:border-white/10 snap-center shrink-0 w-[85vw] xs:w-[80vw] sm:w-[380px] lg:w-auto">
            <div className="space-y-2.5 sm:space-y-4">
              <div className="flex items-center justify-between">
                <div className="text-[#22C55E] font-mono text-[10px] sm:text-xs uppercase font-bold tracking-widest underline underline-offset-4">
                  Operations
                </div>
                <div className="inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-lg bg-brand-accent/10 text-brand-accent">
                  <Cpu className="h-4 sm:h-4.5 w-4 sm:w-4.5" />
                </div>
              </div>
              <h3 className="text-base sm:text-xl font-bold tracking-tight text-white pt-0.5">
                Full Scale Post Production
              </h3>
              <p className="text-[11px] sm:text-sm leading-relaxed text-white/60">
                We manage the entire editing process from start to finish. Our specialized post production pipeline ensures your videos are delivered in high volume, with pristine pacing, custom sound design, and professional color grading without you having to manage a single freelancer.
              </p>
            </div>

            {/* Interactive workflow showcase */}
            <div className="mt-3 sm:mt-6 lg:mt-8 rounded-xl border border-white/5 bg-white/[0.02] p-2.5 sm:p-4.5 space-y-2 sm:space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[8px] sm:text-[10px] font-bold tracking-widest text-white/40 uppercase">
                  Creative Editing Pipeline
                </span>
                
                {/* Horizontal Navigation Control Arrows & Numeric Indicator */}
                <div className="flex items-center gap-1">
                  <span className="text-[8px] sm:text-[10px] text-white/40 font-mono">
                    Step {activeWorkflowStep + 1}/4
                  </span>
                  <div className="flex items-center gap-0.5">
                    <button 
                      onClick={() => setActiveWorkflowStep(prev => (prev > 0 ? prev - 1 : 3))}
                      className="p-0.5 rounded bg-white/5 border border-white/5 hover:bg-white/10 text-white/60 hover:text-white cursor-pointer transition-colors"
                      aria-label="Previous step"
                    >
                      <ChevronLeft className="h-2.5 sm:h-3 w-2.5 sm:w-3" />
                    </button>
                    <button 
                      onClick={() => setActiveWorkflowStep(prev => (prev < 3 ? prev + 1 : 0))}
                      className="p-0.5 rounded bg-white/5 border border-white/5 hover:bg-white/10 text-white/60 hover:text-white cursor-pointer transition-colors"
                      aria-label="Next step"
                    >
                      <ChevronRight className="h-2.5 sm:h-3 w-2.5 sm:w-3" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Easy-to-click Horizontal Swipeable / Scrollable Slider Card List */}
              <div 
                className="flex gap-1.5 overflow-x-auto scrollbar-none py-0.5 -mx-1 px-1 snap-x snap-mandatory"
                style={{ WebkitOverflowScrolling: "touch" }}
              >
                {acquisitionWorkflow.map((step, i) => {
                  const StepIcon = step.icon;
                  const isActive = activeWorkflowStep === i;
                  return (
                    <button
                      key={i}
                      onClick={() => setActiveWorkflowStep(i)}
                      className={`flex-shrink-0 snap-start select-none cursor-pointer text-left transition-all duration-300 rounded-xl p-2 border min-w-[125px] w-[125px] flex flex-col justify-between gap-1.5 relative ${
                        isActive 
                          ? "bg-brand-success/10 border-brand-success/30 shadow-lg shadow-brand-success/5" 
                          : "bg-[#050507]/40 border-white/5 hover:bg-white/[0.03] hover:border-white/10"
                      }`}
                    >
                      {/* Springy Active Highlight Indicator */}
                      {isActive && (
                        <motion.div 
                          layoutId="activePillarWorkflowHighlight"
                          className="absolute inset-0 rounded-xl border border-brand-success/50 pointer-events-none"
                          transition={{ type: "spring", stiffness: 350, damping: 25 }}
                        />
                      )}
                      
                      <div className="flex items-center justify-between relative z-10">
                        <span className={`text-[9px] font-mono font-bold ${isActive ? "text-brand-success" : "text-white/30"}`}>
                          0{i + 1}
                        </span>
                        <div className={`p-0.5 rounded ${isActive ? "bg-brand-success/20 text-brand-success" : "bg-white/5 text-white/40"}`}>
                          <StepIcon className="h-3 w-3" />
                        </div>
                      </div>

                      <div className="space-y-0.5 relative z-10">
                        <h4 className={`text-[10px] font-extrabold leading-tight line-clamp-1 ${isActive ? "text-white" : "text-white/60"}`}>
                          {step.title.includes(". ") ? step.title.split(". ")[1] : step.title}
                        </h4>
                        <span className={`text-[8px] block font-bold ${isActive ? "text-brand-success" : "text-white/40"}`}>
                          {step.metric}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Active Step Content with Gorgeous Motion Transitions */}
              <div className="relative rounded-lg bg-[#050507] p-2.5 border border-white/5 min-h-[75px] sm:min-h-[95px] overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeWorkflowStep}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-start gap-2.5 text-left"
                  >
                    {(() => {
                      const CurrentIcon = acquisitionWorkflow[activeWorkflowStep].icon;
                      return (
                        <>
                          <div className="mt-0.5 rounded-lg bg-brand-success/10 p-1.5 text-brand-success flex-shrink-0">
                            <CurrentIcon className="h-3.5 w-3.5" />
                          </div>
                          <div className="space-y-0.5">
                            <span className="text-[8px] font-mono font-bold text-brand-success uppercase tracking-wider">
                              STEP {activeWorkflowStep + 1} • {acquisitionWorkflow[activeWorkflowStep].metric}
                            </span>
                            <h4 className="text-[11px] font-bold text-white leading-tight">
                              {acquisitionWorkflow[activeWorkflowStep].title}
                            </h4>
                            <p className="text-[9px] text-white/50 leading-relaxed">
                              {acquisitionWorkflow[activeWorkflowStep].desc}
                            </p>
                          </div>
                        </>
                      );
                    })()}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

        </div>

        {/* Mobile Swipe Indicators (only visible on mobile) */}
        <div className="flex lg:hidden justify-center items-center gap-2.5 mt-6" id="pillars-mobile-dots">
          {[0, 1, 2].map((idx) => (
            <button
              key={idx}
              onClick={() => scrollToPillar(idx)}
              className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                activePillarIndex === idx 
                  ? "w-8 bg-brand-accent" 
                  : "w-2.5 bg-white/20 hover:bg-white/40"
              }`}
              aria-label={`Go to pillar card ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
