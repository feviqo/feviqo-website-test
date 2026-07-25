import { useState, FormEvent, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Calendar, ArrowRight, CheckCircle2, ChevronRight, MessageSquare, ShieldCheck, Users, DollarSign, Target } from "lucide-react";
import { db } from "../firebase";
import { doc, setDoc } from "firebase/firestore";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedPlan?: string;
}

export default function BookingModal({ isOpen, onClose, preselectedPlan }: BookingModalProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    website: "",
    country: "",
    state: "",
    budget: "$5,000 to $10,000 / mo",
    channel: "Short form (TikTok, Reels, Shorts)",
    message: "",
    plan: preselectedPlan || "Growth Tier",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  // Sync state when the modal opens or a different plan is preselected
  useEffect(() => {
    if (isOpen) {
      setStep(1);
      
      let initialPlan = preselectedPlan || "Short Form Growth";
      let initialChannel = "Short form (TikTok, Reels, Shorts)";
      
      const lowerPlan = initialPlan.toLowerCase();
      
      if (lowerPlan === "growth tier" || lowerPlan === "growth") {
        initialPlan = "Short Form Growth";
      }
      
      if (initialPlan.toLowerCase().includes("long")) {
        initialChannel = "Long form (YouTube, Podcasts, Vlogs)";
        if (initialPlan.toLowerCase().includes("starter")) {
          initialPlan = "Long Form Starter";
        } else if (initialPlan.toLowerCase().includes("pro")) {
          initialPlan = "Long Form Pro";
        } else {
          initialPlan = "Long Form Growth";
        }
      } else {
        initialChannel = "Short form (TikTok, Reels, Shorts)";
        if (initialPlan.toLowerCase().includes("starter")) {
          initialPlan = "Short Form Starter";
        } else if (initialPlan.toLowerCase().includes("pro")) {
          initialPlan = "Short Form Pro Partner";
        } else {
          initialPlan = "Short Form Growth";
        }
      }

      setFormData(prev => ({
        ...prev,
        plan: initialPlan,
        channel: initialChannel
      }));
      setErrors({});
    }
  }, [isOpen, preselectedPlan]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [requestId, setRequestId] = useState("");

  const handleNextStep = () => {
    const currentErrors: Record<string, string> = {};
    if (step === 2) {
      if (!formData.name.trim()) currentErrors.name = "Name is required";
      if (!formData.email.trim()) {
        currentErrors.email = "Email is required";
      } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
        currentErrors.email = "Please enter a valid email address";
      }
      if (!formData.phone.trim()) {
        currentErrors.phone = "Phone number is required";
      } else if (!/^[+]?[0-9\s\-()]{7,20}$/.test(formData.phone)) {
        currentErrors.phone = "Please enter a valid phone number";
      }
      if (!formData.company.trim()) currentErrors.company = "Company name is required";
    }

    if (Object.keys(currentErrors).length > 0) {
      setErrors(currentErrors);
    } else {
      setErrors({});
      setStep((prev) => prev + 1);
    }
  };

  const handlePrevStep = () => {
    setStep((prev) => Math.max(1, prev - 1));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrors({});
    try {
      const response = await fetch("/api/booking", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });
      if (!response.ok) {
        throw new Error("Failed to submit booking");
      }
      const data = await response.json();
      const bookingId = data?.booking?.id || `FEV-${Math.floor(Math.random() * 900000 + 100000)}`;
      setRequestId(bookingId);

      // Dual-sync to Google Firebase Firestore database
      try {
        await setDoc(doc(db, "bookings", bookingId), {
          name: formData.name,
          email: formData.email,
          phone: formData.phone || "",
          company: formData.company,
          website: formData.website || "",
          budget: formData.budget || "",
          message: formData.message || "",
          plan: formData.plan || "",
          createdAt: new Date().toISOString(),
          status: "New"
        });
      } catch (firestoreErr) {
        console.warn("Firestore backup write note:", firestoreErr);
      }

      setStep(4); // Success step
    } catch (err) {
      console.error("Error submitting booking:", err);
      setErrors({ submit: "There was a problem submitting your request. Please try again." });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#000000]/80 backdrop-blur-md"
            id="modal-backdrop"
          />

          {/* Modal Content Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-white/10 bg-[#0E0E11] p-6 md:p-8 shadow-2xl"
            id="modal-content-card"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-white/40 transition-colors hover:text-white"
              aria-label="Close modal"
              id="close-modal-btn"
            >
              <X className="h-6 w-6" />
            </button>

            {/* Header progress */}
            {step < 4 && (
              <div className="mb-6 flex items-center justify-between" id="modal-progress-container">
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-accent/20 text-brand-accent text-sm font-semibold">
                    {step}
                  </div>
                  <span className="text-xs text-white/50 uppercase tracking-widest font-semibold">
                    Step {step} of 3
                  </span>
                </div>
                {/* Progress Bar */}
                <div className="h-1.5 w-32 rounded-full bg-white/5 overflow-hidden">
                  <div
                    className="h-full bg-brand-accent transition-all duration-300"
                    style={{ width: `${(step / 3) * 100}%` }}
                  />
                </div>
              </div>
            )}

            {/* Form Steps */}
            <form onSubmit={handleSubmit} id="booking-modal-form">
              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div
                    key="step-1"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <div>
                      <h3 className="text-xl font-bold tracking-tight text-white md:text-2xl">
                        Optimize Your Video Conversion Strategy
                      </h3>
                      <p className="mt-2 text-sm text-white/60">
                        Let's align on your objectives to engineer high-retention content tailored to your target ROI.
                      </p>
                    </div>

                    <div className="space-y-4">
                      {/* Plan selection */}
                      <div>
                        <label className="text-xs font-semibold uppercase tracking-wider text-white/50 block mb-2">
                          Select Requested Tier
                        </label>
                        <div className="grid grid-cols-3 gap-3">
                          {["Starter", "Growth", "Pro Partner"].map((p) => {
                            const active = (formData.plan || "").toLowerCase().includes(
                              p === "Pro Partner" ? "pro" : p.toLowerCase()
                            );
                            return (
                              <button
                                key={p}
                                type="button"
                                onClick={() => {
                                  const isLongForm = formData.channel.toLowerCase().includes("long");
                                  let mappedPlan = "";
                                  if (p === "Starter") {
                                    mappedPlan = isLongForm ? "Long Form Starter" : "Short Form Starter";
                                  } else if (p === "Growth") {
                                    mappedPlan = isLongForm ? "Long Form Growth" : "Short Form Growth";
                                  } else {
                                    mappedPlan = isLongForm ? "Long Form Pro" : "Short Form Pro Partner";
                                  }
                                  setFormData({ ...formData, plan: mappedPlan });
                                }}
                                className={`p-3 text-center rounded-lg border text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                                  active
                                    ? "border-brand-accent bg-brand-accent/10 text-white"
                                    : "border-white/5 bg-white/[0.02] text-white/60 hover:border-white/10"
                                }`}
                              >
                                {p}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Content budget selection */}
                      <div>
                        <label className="text-xs font-semibold uppercase tracking-wider text-white/50 block mb-2">
                          Monthly Ad & Content Budget
                        </label>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                          {[
                            "$1,500 to $5,000",
                            "$5,000 to $15,000",
                            "$15,000+ / mo",
                          ].map((b) => (
                            <button
                              key={b}
                              type="button"
                              onClick={() => setFormData({ ...formData, budget: b })}
                              className={`p-2.5 text-center rounded-lg border text-xs font-medium transition-all ${
                                formData.budget === b
                                  ? "border-brand-accent bg-brand-accent/10 text-white"
                                  : "border-white/5 bg-white/[0.02] text-white/60 hover:border-white/10"
                              }`}
                            >
                              {b}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Prime distribution channel */}
                      <div>
                        <label className="text-xs font-semibold uppercase tracking-wider text-white/50 block mb-2">
                          Primary Target Format
                        </label>
                        <select
                          value={formData.channel}
                          onChange={(e) => {
                            const newChannel = e.target.value;
                            const isNewLong = newChannel.toLowerCase().includes("long");
                            let newPlan = formData.plan;
                            
                            if (formData.plan.toLowerCase().includes("starter")) {
                              newPlan = isNewLong ? "Long Form Starter" : "Short Form Starter";
                            } else if (formData.plan.toLowerCase().includes("pro")) {
                              newPlan = isNewLong ? "Long Form Pro" : "Short Form Pro Partner";
                            } else {
                              newPlan = isNewLong ? "Long Form Growth" : "Short Form Growth";
                            }
                            
                            setFormData({ ...formData, channel: newChannel, plan: newPlan });
                          }}
                          className="w-full p-3 bg-neutral-900 rounded-lg border border-white/10 text-sm text-white focus:outline-none focus:border-brand-accent [&>option]:bg-neutral-900"
                        >
                          <option value="Short form (TikTok, Reels, Shorts)">Short form (TikTok, Reels, Shorts)</option>
                          <option value="Long form (YouTube, Podcasts, Vlogs)">Long form (YouTube, Podcasts, Vlogs)</option>
                          <option value="Paid Social Ads (Meta, YouTube)">Meta & YouTube Paid Ad Creatives</option>
                          <option value="Hybrid (Organic + High ROI Ads)">Hybrid Organic + ROI Ads</option>
                        </select>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleNextStep}
                      className="w-full py-3.5 px-5 rounded-lg bg-brand-accent text-white font-medium hover:bg-brand-accent/90 transition-all flex items-center justify-center gap-2 text-sm mt-6 group shadow-lg shadow-brand-accent/20"
                    >
                      Next: Company Profile
                      <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key="step-2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-5"
                  >
                    <div>
                      <h3 className="text-xl font-bold tracking-tight text-white md:text-2xl">
                        Identify Your Business
                      </h3>
                      <p className="mt-2 text-sm text-white/60">
                        Help us understand your brand positioning prior to our briefing call.
                      </p>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <label className="text-xs font-semibold uppercase tracking-wider text-white/50 block mb-1.5">
                          Your Name
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Sarah Jenkins"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className={`w-full p-3 rounded-lg border bg-white/[0.03] text-sm text-white focus:outline-none focus:border-brand-accent ${
                            errors.name ? "border-red-500" : "border-white/10"
                          }`}
                        />
                        {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                      </div>

                      <div>
                        <label className="text-xs font-semibold uppercase tracking-wider text-white/50 block mb-1.5">
                          Work Email
                        </label>
                        <input
                          type="email"
                          placeholder="e.g. sarah@youragency.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className={`w-full p-3 rounded-lg border bg-white/[0.03] text-sm text-white focus:outline-none focus:border-brand-accent ${
                            errors.email ? "border-red-500" : "border-white/10"
                          }`}
                        />
                        {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                      </div>

                      <div>
                        <label className="text-xs font-semibold uppercase tracking-wider text-white/50 block mb-1.5">
                          Phone Number <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="tel"
                          placeholder="e.g. +1 (555) 019-2834"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className={`w-full p-3 rounded-lg border bg-white/[0.03] text-sm text-white focus:outline-none focus:border-brand-accent ${
                            errors.phone ? "border-red-500" : "border-white/10"
                          }`}
                        />
                        {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="text-xs font-semibold uppercase tracking-wider text-white/50 block mb-1.5">
                            Company Name
                          </label>
                          <input
                            type="text"
                            placeholder="e.g. Apex Scale"
                            value={formData.company}
                            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                            className={`w-full p-3 rounded-lg border bg-white/[0.03] text-sm text-white focus:outline-none focus:border-brand-accent ${
                              errors.company ? "border-red-500" : "border-white/10"
                            }`}
                          />
                          {errors.company && <p className="text-xs text-red-500 mt-1">{errors.company}</p>}
                        </div>

                        <div>
                          <label className="text-xs font-semibold uppercase tracking-wider text-white/50 block mb-1.5">
                            Company Website
                          </label>
                          <input
                            type="text"
                            placeholder="e.g. apexscale.co"
                            value={formData.website}
                            onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                            className="w-full p-3 rounded-lg border border-white/10 bg-white/[0.03] text-sm text-white focus:outline-none focus:border-brand-accent"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-xs font-semibold uppercase tracking-wider text-white/50 block mb-1.5">
                            Country <span className="text-white/30 text-[10px] lowercase italic font-normal">(Invoicing)</span>
                          </label>
                          <input
                            type="text"
                            placeholder="e.g. United States"
                            value={formData.country}
                            onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                            className="w-full p-3 rounded-lg border border-white/10 bg-white/[0.03] text-sm text-white focus:outline-none focus:border-brand-accent"
                          />
                        </div>

                        <div>
                          <label className="text-xs font-semibold uppercase tracking-wider text-white/50 block mb-1.5">
                            State / Province <span className="text-white/30 text-[10px] lowercase italic font-normal">(Invoicing)</span>
                          </label>
                          <input
                            type="text"
                            placeholder="e.g. California"
                            value={formData.state}
                            onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                            className="w-full p-3 rounded-lg border border-white/10 bg-white/[0.03] text-sm text-white focus:outline-none focus:border-brand-accent"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 pt-4">
                      <button
                        type="button"
                        onClick={handlePrevStep}
                        className="w-1/3 py-3.5 px-4 rounded-lg border border-white/10 text-white font-medium hover:bg-white/5 transition-all text-sm"
                      >
                        Back
                      </button>
                      <button
                        type="button"
                        onClick={handleNextStep}
                        className="w-2/3 py-3.5 px-5 rounded-lg bg-brand-accent text-white font-medium hover:bg-brand-accent/90 transition-all flex items-center justify-center gap-2 text-sm group"
                      >
                        Next: Briefing Details
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div
                    key="step-3"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-5"
                  >
                    <div>
                      <h3 className="text-xl font-bold tracking-tight text-white md:text-2xl">
                        Final Strategy Customizations
                      </h3>
                      <p className="mt-2 text-sm text-white/60">
                        Share any specific content benchmarks or challenges.
                      </p>
                    </div>

                    <div>
                      <label className="text-xs font-semibold uppercase tracking-wider text-white/50 block mb-1.5">
                        Additional Strategy Context or Competitors (Optional)
                      </label>
                      <textarea
                        rows={4}
                        placeholder="Tell us about your brand goals, target KPIs, or top video inspirations..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full p-3 rounded-lg border border-white/10 bg-white/[0.03] text-sm text-white focus:outline-none focus:border-brand-accent resize-none"
                      />
                    </div>

                    <div className="flex items-center gap-2 rounded-lg bg-brand-accent/5 border border-brand-accent/15 p-3.5 text-xs text-white/80">
                      <ShieldCheck className="h-5 w-5 text-brand-accent flex-shrink-0" />
                      <span>FEVIQO guarantees 100% NDA protection. Your metrics and data remain strictly confidential.</span>
                    </div>

                    {errors.submit && (
                      <p className="text-xs text-red-500 mt-2 bg-red-500/10 border border-red-500/20 p-2.5 rounded-lg text-center">
                        {errors.submit}
                      </p>
                    )}

                    <div className="flex items-center gap-3 pt-2">
                      <button
                        type="button"
                        onClick={handlePrevStep}
                        className="w-1/3 py-3.5 px-4 rounded-lg border border-white/10 text-white font-medium hover:bg-white/5 transition-all text-sm"
                      >
                        Back
                      </button>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-2/3 py-3.5 px-5 rounded-lg bg-brand-accent text-white font-medium hover:bg-brand-accent/90 transition-all flex items-center justify-center gap-2 text-sm disabled:opacity-50"
                      >
                        {isSubmitting ? (
                          <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                        ) : (
                          <>
                            Schedule Call Strategy
                            <Calendar className="h-4 w-4" />
                          </>
                        )}
                      </button>
                    </div>
                  </motion.div>
                )}

                {step === 4 && (
                  <motion.div
                    key="step-success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-8 text-center space-y-6"
                  >
                    <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-brand-success/10 text-brand-success">
                      <CheckCircle2 className="h-10 w-10" />
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-2xl font-bold tracking-tight text-white">
                        Briefing Strategy Initialized!
                      </h3>
                      <p className="text-sm text-white/60 max-w-sm mx-auto">
                        Thank you, {formData.name}. We've logged your request for the{" "}
                        <span className="text-brand-accent font-semibold">{formData.plan}</span>. A dedicated video strategist from FEVIQO will reach out within 2 business hours.
                      </p>
                    </div>

                    <div className="border border-white/5 bg-white/[0.01] p-4 rounded-xl text-left max-w-sm mx-auto space-y-2 text-xs">
                      <div className="flex justify-between">
                        <span className="text-white/40">Request ID:</span>
                        <span className="text-white font-mono uppercase">{requestId || "FEV-748293"}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-white/40">Agency Contact:</span>
                        <span className="text-white">partner@feviqo.com</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-white/40">Estimated SLA:</span>
                        <span className="text-brand-success font-semibold">Immediate Callback Queue</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={onClose}
                      className="w-full py-3 px-5 rounded-lg border border-white/10 text-white font-medium hover:bg-white/5 transition-all text-sm"
                    >
                      Close Window
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
