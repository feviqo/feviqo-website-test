import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Play, Pause, Sparkles, Volume2, VolumeX } from "lucide-react";
import VideoPlayerWrapper from "./VideoPlayerWrapper";

interface VideoWork {
  id: string;
  title: string;
  client: string;
  category: string;
  stat: string;
  statLabel: string;
  videoUrl: string;
  posterUrl: string;
  accentColor: string;
}

export default function FeaturedWork() {
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);
  const [muted, setMuted] = useState(true);
  const [portfolio, setPortfolio] = useState<VideoWork[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const fetchPortfolio = async () => {
    try {
      const response = await fetch("/api/portfolio");
      if (response.ok) {
        const data = await response.json();
        setPortfolio(data);
      }
    } catch (e) {
      console.error("Error fetching portfolio:", e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPortfolio();

    const handleUpdate = () => {
      fetchPortfolio();
    };

    window.addEventListener("portfolio-updated", handleUpdate);
    return () => {
      window.removeEventListener("portfolio-updated", handleUpdate);
    };
  }, []);

  const handlePlayToggle = (id: string) => {
    if (activeVideoId === id) {
      setActiveVideoId(null);
    } else {
      setActiveVideoId(id);
    }
  };

  return (
    <section className="relative px-4 py-20 bg-[#0B0B0D] sm:px-6 lg:px-8 border-t border-white/[0.04]" id="featured-work-section">
      {/* Background radial highlight */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="glow-spot-success absolute -bottom-1/4 left-1/4 h-[500px] w-[500px] rounded-full opacity-30" />
        <div className="glow-spot-blue absolute top-0 right-1/4 h-[500px] w-[500px] rounded-full opacity-20" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold tracking-[0.25em] text-[#22C55E] uppercase bg-[#22C55E]/10 px-3.5 py-1 rounded-full flex items-center justify-center gap-1.5 w-fit mx-auto">
            <Sparkles className="h-3.5 w-3.5 text-[#22C55E]" />
            FEATURED PORTFOLIO
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white pt-2">
            Featured Work
          </h2>
          <p className="text-sm sm:text-base text-white/50 leading-relaxed">
            See the exact pacing, visual authority, and strategic editing style that helps our clients capture high ticket pipeline attention.
          </p>
        </div>

        {/* Global Sound Control */}
        <div className="flex justify-end mb-6 max-w-5xl mx-auto">
          <button
            onClick={() => setMuted(!muted)}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-bold text-white transition-all cursor-pointer"
          >
            {muted ? (
              <>
                <VolumeX className="h-4 w-4 text-[#3B82F6]" />
                <span>Unmute Previews</span>
              </>
            ) : (
              <>
                <Volume2 className="h-4 w-4 text-[#22C55E]" />
                <span>Mute Previews</span>
              </>
            )}
          </button>
        </div>

        {/* Portfolio Showcase Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto" id="portfolio-grid">
          {isLoading ? (
            <div className="col-span-full grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
              {[1, 2, 3, 4].map((n) => (
                <div 
                  key={n} 
                  className="relative aspect-[9/16] w-full rounded-2xl border border-white/5 bg-[#0C0C10] overflow-hidden animate-pulse flex flex-col justify-between p-6"
                >
                  <div className="space-y-2">
                    <div className="h-3 w-16 bg-white/10 rounded-full" />
                    <div className="h-4 w-28 bg-white/10 rounded-full" />
                  </div>
                  <div className="h-12 w-12 rounded-full bg-white/10 mx-auto flex items-center justify-center my-auto" />
                  <div className="p-4 rounded-xl bg-white/5 border border-white/5 flex justify-between items-center mt-auto">
                    <div className="space-y-1.5">
                      <div className="h-2 w-20 bg-white/10 rounded-full" />
                      <div className="h-3.5 w-32 bg-white/10 rounded-full" />
                    </div>
                    <div className="h-5 w-12 bg-white/10 rounded-full" />
                  </div>
                </div>
              ))}
            </div>
          ) : portfolio.length === 0 ? (
            <div className="col-span-full py-16 text-center text-white/40 border border-dashed border-white/10 rounded-2xl bg-white/[0.01]">
              <p className="text-sm font-medium">No portfolio videos available.</p>
              <p className="text-xs text-white/30 mt-1">Upload files directly in the admin panel to showcase your talent!</p>
            </div>
          ) : (
            portfolio.map((work, idx) => {
              const isPlaying = activeVideoId === work.id;
              return (
                <motion.div
                  key={work.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="relative flex flex-col rounded-2xl border border-white/5 bg-[#08080A] overflow-hidden group hover:border-white/15 transition-all duration-300"
                  id={`portfolio-card-${work.id}`}
                >
                  {/* 9:16 Video Container */}
                  <div className="relative aspect-[9/16] w-full bg-black overflow-hidden group-hover:shadow-2xl transition-all duration-300">
                    {/* Absolute Gradient overlays */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/30 z-10 pointer-events-none" />

                    {/* Top tags */}
                    {!isPlaying && (
                      <div className="absolute top-4 left-4 z-20 flex flex-col gap-1.5">
                        <span className="text-[9px] font-black tracking-widest text-white/40 uppercase">
                          {work.client}
                        </span>
                        <span className="text-xs font-bold text-white tracking-tight">
                          {work.category}
                        </span>
                      </div>
                    )}

                    {/* Floating Custom Pause Stream Control (Exclusive to playing state) */}
                    {isPlaying && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handlePlayToggle(work.id);
                        }}
                        className="absolute top-4 right-4 z-30 px-3 py-1.5 rounded-full bg-black/60 hover:bg-black/80 border border-white/10 hover:border-white/20 text-white transition-all shadow-lg flex items-center gap-1.5 cursor-pointer backdrop-blur-md"
                        title="Pause Portfolio Stream"
                      >
                        <Pause className="h-3 w-3 text-[#22C55E] fill-[#22C55E] animate-pulse" />
                        <span className="text-[9px] font-bold uppercase tracking-wider text-white">Pause Stream</span>
                      </button>
                    )}

                    {/* Playback indicator overlay */}
                    {!isPlaying && (
                      <button
                        onClick={() => handlePlayToggle(work.id)}
                        className="absolute inset-0 w-full h-full z-20 flex items-center justify-center transition-all duration-300 cursor-pointer bg-black/45 opacity-100"
                        aria-label="Play video"
                      >
                        <div 
                          className="h-14 w-14 rounded-full flex items-center justify-center transition-all duration-300 transform group-hover:scale-110 shadow-lg"
                          style={{ 
                            backgroundColor: work.accentColor,
                            boxShadow: `0 0 20px ${work.accentColor}70`
                          }}
                        >
                          <Play className="h-6 w-6 text-white fill-white translate-x-0.5" />
                        </div>
                      </button>
                    )}

                    {/* Robust VideoPlayerWrapper */}
                    <VideoPlayerWrapper
                      id={work.id}
                      url={work.videoUrl}
                      playing={isPlaying}
                      muted={muted}
                      poster={work.posterUrl}
                    />

                    {/* High Ticket Metric Card Tag Overlay */}
                    {!isPlaying && (
                      <div className="absolute bottom-4 left-4 right-4 z-20 p-3.5 rounded-xl bg-black/80 border border-white/5 backdrop-blur-md flex items-center justify-between">
                        <div className="space-y-0.5">
                          <span className="text-[8px] font-black tracking-widest text-white/40 uppercase block leading-none">
                            {work.statLabel}
                          </span>
                          <span className="text-sm font-bold text-white leading-none">
                            {work.title}
                          </span>
                        </div>
                        <div className="text-right flex-shrink-0">
                          <span 
                            className="text-base font-black tracking-tight block"
                            style={{ color: work.accentColor }}
                          >
                            {work.stat}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}
