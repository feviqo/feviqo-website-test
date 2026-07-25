import { motion } from "motion/react";
import { ArrowRight, Sparkles, TrendingUp, Zap, Shield, Play } from "lucide-react";

interface HeroProps {
  onOpenBooking: () => void;
}

export default function Hero({ onOpenBooking }: HeroProps) {
  // Stats highlighting premium ROI-green (#22C55E)
  const trustMetrics = [
    { label: "AVERAGE HOOK RATE", value: "64.2%", icon: Zap },
    { label: "CPL REDUCTION", value: "-42%", icon: TrendingUp },
    { label: "ROAS ACHIEVED", value: "5.4x", icon: Shield },
  ];

  return (
    <section
      className="relative flex min-h-[85vh] flex-col items-center justify-center overflow-hidden px-4 py-16 text-center md:py-24 md:px-8"
      id="hero-section"
    >
      {/* Background radial glowing gradients for luxury startup atmosphere */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="glow-spot-blue absolute -top-1/4 left-1/2 h-[600px] w-[600px] -translate-x-1/2 rounded-full" />
        <div className="glow-spot-success absolute bottom-0 left-1/2 h-[400px] w-[500px] -translate-x-1/2 rounded-full" />
      </div>

      <div className="relative z-10 w-full max-w-4xl mx-auto space-y-8" id="hero-content">
        {/* Brand Green Subheading */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="inline-flex items-center gap-2 rounded-full border border-brand-success/30 bg-brand-success/5 px-4.5 py-1.5 text-xs font-extrabold uppercase tracking-[0.25em] text-brand-success"
          id="hero-subheading-container"
        >
          <Sparkles className="h-3.5 w-3.5 text-brand-success animate-pulse" />
          <span>THE CONTENT GROWTH PARTNER FOR US BRANDS</span>
        </motion.div>

        {/* Main Heading (Pure White, Bold, Centered) */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
          className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.1]"
          id="hero-main-title"
        >
          Stop Paying for Cuts. <br />
          Start Paying for <span className="text-brand-success">Conversions.</span>
        </motion.h1>

        {/* Subtext - spacing, modern line height, maximum readable width */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mx-auto max-w-2xl text-base sm:text-lg lg:text-xl font-light leading-relaxed text-white/70"
          id="hero-subtext"
        >
          We create high performing short form videos and ad creatives designed to increase watch time, engagement, and conversion potential. No buzzwords, no bloated retainers, just premium post production that scales your brand.
        </motion.p>

        {/* Action Button & Trust Statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="flex flex-col items-center justify-center gap-4 pt-4"
          id="hero-cta-group"
        >
          {/* Main CTA */}
          <button
            onClick={() => onOpenBooking()}
            className="group relative inline-flex items-center gap-2.5 rounded-full bg-brand-accent px-8 py-4.5 text-sm font-bold uppercase tracking-wider text-white transition-all hover:bg-brand-accent/90 shadow-lg shadow-brand-accent/30 cursor-pointer hover:shadow-brand-accent/50 active:scale-95"
            id="hero-primary-cta"
          >
            <span>Scale Your Ads Today</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>

          {/* Quick NDA & SLA reassurance */}
          <div className="flex items-center gap-2 text-xs text-white/40" id="hero-trust-badges">
            <span className="flex h-2 w-2 rounded-full bg-brand-success" />
            <span>48 hour SLA Guaranteed</span>
            <span className="text-white/20">•</span>
            <span>No Long Term Lock in</span>
          </div>
        </motion.div>

        {/* Divider */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 1 }}
          className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent my-12"
        />

        {/* Success Metrics (Green #22C55E to represent Growth and ROI) */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="grid grid-cols-1 gap-6 sm:grid-cols-3 max-w-3xl mx-auto pt-4"
          id="hero-metrics-grid"
        >
          {trustMetrics.map((m, index) => (
            <div
              key={index}
              className="relative overflow-hidden rounded-xl border border-white/5 bg-white/[0.02] p-5 text-center transition-all duration-300 hover:border-white/10 group"
            >
              {/* Soft background glow */}
              <div className="absolute inset-0 bg-gradient-to-b from-brand-success/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className="relative z-10 flex flex-col items-center justify-center">
                <m.icon className="h-5 w-5 text-brand-success mb-2.5" />
                <span className="text-3xl font-black tracking-tight text-brand-success">
                  {m.value}
                </span>
                <span className="mt-1 text-[10px] font-bold tracking-[0.15em] text-white/50 uppercase">
                  {m.label}
                </span>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
