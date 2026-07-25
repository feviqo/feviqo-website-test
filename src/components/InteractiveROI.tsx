import { useState } from "react";
import { Sliders, Calculator, ArrowUpRight, ShieldCheck, Zap, DollarSign } from "lucide-react";

export default function InteractiveROI() {
  const [views, setViews] = useState(250000);
  const [leadValue, setLeadValue] = useState(3500);
  const [conversionRate, setConversionRate] = useState(0.2); // as percentage (e.g. 0.2%)

  // Math conversions
  const expectedLeads = Math.round((views * (conversionRate / 100)));
  const monthlyPipeline = expectedLeads * leadValue;
  
  // FEVIQO partnership cost average ($3,000)
  const feviqoMonthlyCost = 3000;
  const roiMultiplier = feviqoMonthlyCost > 0 ? (monthlyPipeline / feviqoMonthlyCost).toFixed(1) : "0.0";

  // Formatter helper
  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(val);
  };

  const formatNumber = (val: number) => {
    return new Intl.NumberFormat("en-US").format(val);
  };

  return (
    <section className="relative px-4 py-16 bg-[#0E0E11] sm:px-6 lg:px-8 border-y border-white/[0.04]" id="roi-section">
      <div className="absolute inset-0 pointer-events-none">
        <div className="glow-spot-success absolute top-1/2 left-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full" />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl">
        {/* Centered Title */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <span className="text-xs font-bold tracking-[0.2em] text-brand-success uppercase">
            REVENUE CALCULATOR
          </span>
          <h2 className="text-2xl xs:text-3xl sm:text-4xl font-black tracking-tight text-white">
            See What Your Views Are Worth
          </h2>
          <p className="text-sm text-white/50">
            High retention content isn't a cost. Calculate the direct pipeline potential of converting your raw brand attention into high intent inbound leads.
          </p>
        </div>

        {/* Calculator Widget Frame */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch rounded-2xl border border-white/5 bg-[#08080A] p-6 sm:p-8">
          
          {/* Controls - 7 Cols */}
          <div className="lg:col-span-7 space-y-6 flex flex-col justify-center">
            <div className="flex items-center gap-2 pb-2 border-b border-white/5">
              <Sliders className="h-5 w-5 text-brand-accent" />
              <h3 className="text-base font-bold text-white uppercase tracking-wider">Adjustment Parameters</h3>
            </div>

            {/* Slider 1: Views */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-sm">
                <span className="text-white/60 font-medium">Estimated Monthly Views</span>
                <span className="text-white font-mono font-bold bg-white/5 px-2.5 py-1 rounded">
                  {formatNumber(views)}
                </span>
              </div>
              <input
                type="range"
                min="20000"
                max="2000000"
                step="20000"
                value={views}
                onChange={(e) => setViews(Number(e.target.value))}
                className="w-full h-1.5 bg-white/5 rounded-lg appearance-none cursor-pointer accent-brand-accent"
              />
              <div className="flex justify-between text-[10px] text-white/30 font-bold uppercase tracking-wider">
                <span>20k views</span>
                <span>2M views</span>
              </div>
            </div>

            {/* Slider 2: Average Contract Value */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-sm">
                <span className="text-white/60 font-medium">Average Deal Value (LTV / ACV)</span>
                <span className="text-white font-mono font-bold bg-white/5 px-2.5 py-1 rounded">
                  {formatCurrency(leadValue)}
                </span>
              </div>
              <input
                type="range"
                min="500"
                max="25000"
                step="500"
                value={leadValue}
                onChange={(e) => setLeadValue(Number(e.target.value))}
                className="w-full h-1.5 bg-white/5 rounded-lg appearance-none cursor-pointer accent-brand-accent"
              />
              <div className="flex justify-between text-[10px] text-white/30 font-bold uppercase tracking-wider">
                <span>$500</span>
                <span>$25k</span>
              </div>
            </div>

            {/* Slider 3: Conversion Rate */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-sm">
                <span className="text-white/60 font-medium font-semibold">Conversion Rate (Views → Booked Call)</span>
                <span className="text-brand-success font-mono font-bold bg-brand-success/10 px-2.5 py-1 rounded">
                  {conversionRate.toFixed(2)}%
                </span>
              </div>
              <input
                type="range"
                min="0.05"
                max="1.5"
                step="0.05"
                value={conversionRate}
                onChange={(e) => setConversionRate(Number(e.target.value))}
                className="w-full h-1.5 bg-white/5 rounded-lg appearance-none cursor-pointer accent-brand-success"
              />
              <div className="flex justify-between text-[10px] text-white/30 font-bold uppercase tracking-wider">
                <span>Conservative (0.05%)</span>
                <span>Target SLA (1.5%)</span>
              </div>
            </div>
          </div>

          {/* Results - 5 Cols */}
          <div className="lg:col-span-5 rounded-xl bg-gradient-to-b from-white/[0.02] to-white/[0.005] border border-white/5 p-6 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-brand-success">
                <Calculator className="h-5 w-5" />
                <span className="text-xs font-bold uppercase tracking-widest text-brand-success">Expected Monthly ROI</span>
              </div>

              {/* Monthly Pipeline Result */}
              <div>
                <span className="text-xs text-white/40 block uppercase tracking-wider font-semibold">Potential Pipeline Secured</span>
                <div className="text-3xl sm:text-4xl font-black text-brand-success tracking-tight mt-1">
                  {formatCurrency(monthlyPipeline)}
                </div>
                <span className="text-[10px] text-white/30 block mt-0.5">Based on {expectedLeads} qualified calendar bookings</span>
              </div>

              <div className="h-px bg-white/5" />

              {/* ROI Multiplier */}
              <div className="flex justify-between items-center">
                <div>
                  <span className="text-xs text-white/40 block font-semibold">Est. ROI Multiple</span>
                  <span className="text-[10px] text-white/20">vs. $3,000 agency flat fee</span>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-black text-white flex items-center gap-1">
                    {roiMultiplier}x
                    <ArrowUpRight className="h-4 w-4 text-brand-success" />
                  </span>
                </div>
              </div>
            </div>

            {/* Quick trust reassurance */}
            <div className="rounded-lg bg-[#050507] p-3 text-left border border-white/5 space-y-1 text-[11px] text-white/50">
              <div className="flex items-center gap-1.5 text-white/80 font-bold mb-1">
                <Zap className="h-3.5 w-3.5 text-brand-success" />
                <span>The FEVIQO Advantage</span>
              </div>
              <p>We replace random viral attempts with systematically split tested hooks that increase standard view to lead conversion rates by up to 3.8x.</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
