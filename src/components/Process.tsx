import { motion } from "motion/react";
import { Upload, Film, Edit3, Rocket, ArrowRight } from "lucide-react";

export default function Process() {
  const steps = [
    {
      number: "01",
      title: "Submit your footage",
      description: "Upload your raw recording, loom captures, or phone videos to our secure portal, along with any branding guidelines or reference edits.",
      icon: Upload,
      color: "from-[#3B82F6]/10 to-transparent",
      borderColor: "border-[#3B82F6]/20",
      accentColor: "text-[#3B82F6]"
    },
    {
      number: "02",
      title: "We edit and deliver",
      description: "Our professional editors compile your hooks, clean your audio, add custom kinetic typography, and send back premium exports in 48 hours or less.",
      icon: Film,
      color: "from-[#22C55E]/10 to-transparent",
      borderColor: "border-[#22C55E]/20",
      accentColor: "text-[#22C55E]"
    },
    {
      number: "03",
      title: "Request revisions",
      description: "Use our point and click feedback interface to request precise frame adjustments. We handle revision cycles rapidly until you are completely satisfied.",
      icon: Edit3,
      color: "from-emerald-500/10 to-transparent",
      borderColor: "border-emerald-500/20",
      accentColor: "text-emerald-400"
    },
    {
      number: "04",
      title: "Publish and scale",
      description: "Receive fully formatted deliverables optimized for native platform reach. Push live to build authentic brand authority and drive organic traffic.",
      icon: Rocket,
      color: "from-[#3B82F6]/10 to-transparent",
      borderColor: "border-[#3B82F6]/20",
      accentColor: "text-[#3B82F6]"
    }
  ];

  return (
    <section className="relative px-4 py-24 bg-[#0E0E11] sm:px-6 lg:px-8 border-t border-white/[0.04]" id="process-section">
      {/* Background decoration */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="glow-spot-blue absolute top-1/4 right-1/4 h-[500px] w-[500px] rounded-full opacity-10" />
        <div className="glow-spot-success absolute bottom-1/4 left-1/4 h-[500px] w-[500px] rounded-full opacity-10" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold tracking-[0.25em] text-[#22C55E] uppercase bg-[#22C55E]/10 px-3.5 py-1 rounded-full">
            HOW WE PARTNER WITH YOU
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white pt-2">
            Our Process
          </h2>
          <p className="text-sm sm:text-base text-white/50 leading-relaxed">
            A frictionless post production pipeline built to handle high volume scaling without the friction of managing individual freelancers.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 items-stretch" id="process-steps-grid">
          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.12 }}
              className={`relative flex flex-col justify-between rounded-2xl border ${step.borderColor} bg-gradient-to-b ${step.color} p-6 sm:p-8 hover:border-white/10 transition-all duration-300 group`}
              id={`process-card-${idx}`}
            >
              <div className="space-y-6">
                {/* Step Number & Icon */}
                <div className="flex items-center justify-between">
                  <span className={`text-4xl font-black ${step.accentColor} opacity-90 font-mono`}>
                    {step.number}
                  </span>
                  <div className={`inline-flex p-3 rounded-xl bg-white/5 border border-white/5 text-white group-hover:scale-105 transition-transform duration-300`}>
                    <step.icon className={`h-5 w-5 ${step.accentColor}`} />
                  </div>
                </div>

                {/* Step Text */}
                <div className="space-y-2">
                  <h3 className="text-lg font-bold tracking-tight text-white">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/50 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>

              {/* Decorative line linking to next card on desktop */}
              {idx < 3 && (
                <div className="hidden md:block absolute top-1/2 -right-4 translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none">
                  <ArrowRight className="h-5 w-5 text-white/10" />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
