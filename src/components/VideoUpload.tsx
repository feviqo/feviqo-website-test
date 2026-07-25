import React, { useState, useRef, useEffect } from "react";
import { UploadCloud, Film, Sparkles, Check, AlertCircle, RefreshCw, X, Play, Pause, Link as LinkIcon, Globe } from "lucide-react";

// Helper to convert Google Drive, Dropbox, OneDrive sharing links to direct raw streaming URLs
const cleanVideoUrl = (url: string): string => {
  if (!url) return "";
  let cleaned = url.trim();

  const gdMatch = cleaned.match(/(?:drive\.google\.com\/(?:file\/d\/|open\?id=)|docs\.google\.com\/file\/d\/)([a-zA-Z0-9_-]+)/i);
  if (gdMatch && gdMatch[1]) {
    return `https://drive.google.com/uc?export=download&id=${gdMatch[1]}`;
  }

  if (cleaned.includes("dropbox.com/s/") || cleaned.includes("dropbox.com/scl/fi/")) {
    if (cleaned.includes("?")) {
      cleaned = cleaned.replace(/[\?&]dl=[01]/, "").replace(/[\?&]preview=[01]/, "");
      cleaned += cleaned.includes("?") ? "&raw=1" : "?raw=1";
    } else {
      cleaned += "?raw=1";
    }
    return cleaned;
  }

  if (cleaned.includes("onedrive.live.com/embed")) {
    return cleaned.replace("/embed", "/download");
  }

  return cleaned;
};

interface VideoUploadProps {
  onUploadSuccess?: () => void;
}

export default function VideoUpload({ onUploadSuccess }: VideoUploadProps) {
  const [uploadMode, setUploadMode] = useState<"link" | "file">("link");
  
  // File upload state
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  
  // Link paste state
  const [pastedVideoUrl, setPastedVideoUrl] = useState("");

  // Common meta state
  const [title, setTitle] = useState("");
  const [client, setClient] = useState("");
  const [category, setCategory] = useState("");
  const [stat, setStat] = useState("");
  const [statLabel, setStatLabel] = useState("");
  const [accentColor, setAccentColor] = useState("#22C55E");
  const [posterUrl, setPosterUrl] = useState("");

  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const previewVideoRef = useRef<HTMLVideoElement>(null);
  const [isPlayingPreview, setIsPlayingPreview] = useState(false);

  // Clean up blob URL on unmount
  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setError("");
    setSuccess(false);
    const selectedFile = e.target.files?.[0];
    if (!selectedFile) return;

    if (!selectedFile.type.startsWith("video/mp4") && !selectedFile.name.endsWith(".mp4")) {
      setError("Please select a standard MP4 (.mp4) video file.");
      return;
    }

    if (selectedFile.size > 25 * 1024 * 1024) {
      setError("Video file exceeds the 25MB limit. To add larger videos, please upload the file to Google Drive, Dropbox, or OneDrive, and paste the sharing link in the 'Paste Link' tab instead!");
      return;
    }

    // Revoke old URL if exists
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }

    setFile(selectedFile);
    setPreviewUrl(URL.createObjectURL(selectedFile));
    setIsPlayingPreview(false);

    // Auto-prepopulate title field
    if (!title) {
      const cleanName = selectedFile.name.replace(/\.[^/.]+$/, "").replace(/[-_]/g, " ");
      setTitle(cleanName.charAt(0).toUpperCase() + cleanName.slice(1));
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setError("");
    setSuccess(false);
    const droppedFile = e.dataTransfer.files?.[0];
    if (!droppedFile) return;

    if (!droppedFile.type.startsWith("video/mp4") && !droppedFile.name.endsWith(".mp4")) {
      setError("Only MP4 files are supported.");
      return;
    }

    if (droppedFile.size > 25 * 1024 * 1024) {
      setError("Video file exceeds the 25MB limit. To add larger videos, please upload the file to Google Drive, Dropbox, or OneDrive, and paste the sharing link in the 'Paste Link' tab instead!");
      return;
    }

    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }

    setFile(droppedFile);
    setPreviewUrl(URL.createObjectURL(droppedFile));
    setIsPlayingPreview(false);

    if (!title) {
      const cleanName = droppedFile.name.replace(/\.[^/.]+$/, "").replace(/[-_]/g, " ");
      setTitle(cleanName.charAt(0).toUpperCase() + cleanName.slice(1));
    }
  };

  const handleRemoveFile = () => {
    setFile(null);
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
    setPreviewUrl(null);
    setIsPlayingPreview(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handlePreviewPlayToggle = () => {
    const video = previewVideoRef.current;
    if (!video) return;

    if (video.paused) {
      video.play().then(() => setIsPlayingPreview(true)).catch(() => {});
    } else {
      video.pause();
      setIsPlayingPreview(false);
    }
  };

  const getPreviewEmbed = () => {
    if (!pastedVideoUrl.trim()) return null;
    
    const rawUrl = pastedVideoUrl.trim();

    // Google Drive Match (matched before cleaning so we don't lose the ID)
    const gdMatch = rawUrl.match(/(?:drive\.google\.com\/(?:file\/d\/|open\?id=)|docs\.google\.com\/file\/d\/)([a-zA-Z0-9_-]+)/i);
    if (gdMatch && gdMatch[1]) {
      return { type: "google-drive", url: `https://drive.google.com/file/d/${gdMatch[1]}/preview` };
    }

    const cleanedUrl = cleanVideoUrl(pastedVideoUrl);

    // YouTube Match
    const ytMatch = cleanedUrl.match(/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/i);
    if (ytMatch && ytMatch[1]) {
      return { type: "youtube", url: `https://www.youtube.com/embed/${ytMatch[1]}` };
    }
    
    // Vimeo Match
    const vimeoMatch = cleanedUrl.match(/(?:vimeo\.com\/|player\.vimeo\.com\/video\/)(\d+)/i);
    if (vimeoMatch && vimeoMatch[1]) {
      return { type: "vimeo", url: `https://player.vimeo.com/video/${vimeoMatch[1]}` };
    }
    
    // Native Direct Link
    return { type: "native", url: cleanedUrl };
  };

  const handleUploadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (uploadMode === "file" && !file) {
      setError("Please choose or drag a portfolio video file to upload.");
      return;
    }

    if (uploadMode === "link" && !pastedVideoUrl.trim()) {
      setError("Please paste a direct video stream link, YouTube URL, or Vimeo video link.");
      return;
    }

    if (!title.trim()) {
      setError("Please supply a descriptive portfolio title.");
      return;
    }

    setIsUploading(true);
    setError("");
    setSuccess(false);

    const token = localStorage.getItem("feviqo_admin_password") || "";

    try {
      let finalVideoUrl = "";

      if (uploadMode === "file" && file) {
        // 1. Upload binary file
        const uploadRes = await fetch(`/api/portfolio/upload?filename=${encodeURIComponent(file.name)}`, {
          method: "POST",
          headers: {
            "Authorization": token,
            "Content-Type": "video/mp4"
          },
          body: file // Sends the file raw binary buffer directly
        });

        if (!uploadRes.ok) {
          const errorData = await uploadRes.json().catch(() => ({}));
          throw new Error(
            errorData.error || 
            "File upload rejected. This is likely because the video file size exceeds server proxy limits. Please paste a direct YouTube or video URL in the 'Paste Video Link' tab instead!"
          );
        }

        const uploadResult = await uploadRes.json();
        finalVideoUrl = uploadResult.url;
      } else {
        finalVideoUrl = pastedVideoUrl.trim();
      }

      // 2. Save metadata
      const saveRes = await fetch("/api/portfolio", {
        method: "POST",
        headers: {
          "Authorization": token,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          title: title.trim(),
          client: client.trim() || "Brand Showcase",
          category: category.trim() || "Dynamic Creative",
          stat: stat.trim() || "Interactive Preview",
          statLabel: statLabel.trim() || "Engagement Booster",
          videoUrl: finalVideoUrl,
          posterUrl: posterUrl.trim() || "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80",
          accentColor
        })
      });

      if (!saveRes.ok) {
        const errorData = await saveRes.json().catch(() => ({}));
        throw new Error(errorData.error || "Video parsed successfully, but failed to record portfolio metadata.");
      }

      setSuccess(true);
      
      // Reset form fields
      setFile(null);
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
      setPreviewUrl(null);
      setPastedVideoUrl("");
      setTitle("");
      setClient("");
      setCategory("");
      setStat("");
      setStatLabel("");
      setPosterUrl("");

      // Dispatch custom update event to trigger dynamic reload in FeaturedWork
      window.dispatchEvent(new CustomEvent("portfolio-updated"));
      
      if (onUploadSuccess) {
        onUploadSuccess();
      }
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred during uploading.");
    } finally {
      setIsUploading(false);
    }
  };

  const colors = [
    { value: "#22C55E", name: "Emerald" },
    { value: "#3B82F6", name: "Royal" },
    { value: "#6C5CE7", name: "Amethyst" },
    { value: "#F59E0B", name: "Amber" },
    { value: "#EF4444", name: "Coral" },
    { value: "#EC4899", name: "Orchid" }
  ];

  const embedPreview = getPreviewEmbed();

  return (
    <div className="bg-[#0A0A0C] border border-white/5 rounded-2xl p-6 text-left max-w-2xl mx-auto space-y-6" id="video-uploader-container">
      <div className="flex justify-between items-start gap-4">
        <div>
          <h3 className="text-sm font-bold text-white tracking-tight flex items-center gap-1.5 uppercase">
            <Film className="h-4 w-4 text-[#22C55E]" />
            Add Showcase Video
          </h3>
          <p className="text-xs text-white/40 mt-1">Configure and add custom high-impact video showcase items onto your live website.</p>
        </div>
        
        {/* Mode Switcher */}
        <div className="bg-white/[0.02] border border-white/5 rounded-xl p-1 flex">
          <button
            type="button"
            onClick={() => { setUploadMode("link"); setError(""); setSuccess(false); }}
            className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer ${
              uploadMode === "link"
                ? "bg-white/10 text-white shadow"
                : "text-white/40 hover:text-white/60"
            }`}
          >
            <LinkIcon className="h-3 w-3" />
            Paste Link (No Limits)
          </button>
          <button
            type="button"
            onClick={() => { setUploadMode("file"); setError(""); setSuccess(false); }}
            className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer ${
              uploadMode === "file"
                ? "bg-white/10 text-white shadow"
                : "text-white/40 hover:text-white/60"
            }`}
          >
            <UploadCloud className="h-3 w-3" />
            Direct File Upload
          </button>
        </div>
      </div>

      <form onSubmit={handleUploadSubmit} className="space-y-5">
        {uploadMode === "link" ? (
          <div className="space-y-4" id="video-url-input-container">
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-white/50 uppercase tracking-wider block">Video URL *</label>
              <div className="relative">
                <input
                  type="url"
                  required
                  value={pastedVideoUrl}
                  onChange={(e) => setPastedVideoUrl(e.target.value)}
                  placeholder="e.g. https://example.com/video.mp4, YouTube, or Vimeo link"
                  className="w-full bg-[#111116] border border-white/5 rounded-xl pl-9 pr-4 py-2.5 text-xs text-white placeholder-white/25 focus:outline-none focus:border-[#22C55E]/40 font-mono"
                />
                <Globe className="absolute left-3 top-3 h-3.5 w-3.5 text-white/30" />
              </div>
              <p className="text-[10px] text-white/30 leading-relaxed mt-1">
                Pro-Tip: We support direct links (MP4/WebM), custom video streams, as well as YouTube and Vimeo watch links. Paste your link above and we will render it beautifully.
              </p>
            </div>

            {/* Dynamic Link Preview */}
            {embedPreview && pastedVideoUrl.trim() && (
              <div className="space-y-2 pt-2 border-t border-white/[0.03]">
                <span className="text-[9px] font-bold text-white/30 uppercase tracking-widest block">Live Embedded Stream Preview</span>
                <div className="relative aspect-[9/16] w-full max-w-[240px] mx-auto bg-black rounded-xl border border-white/10 overflow-hidden shadow-2xl">
                  {embedPreview.type === "youtube" || embedPreview.type === "vimeo" || embedPreview.type === "google-drive" ? (
                    <iframe
                      src={embedPreview.url}
                      className="w-full h-full border-none pointer-events-auto"
                      allow="autoplay; encrypted-media"
                      title="Web embed preview"
                    />
                  ) : (
                    <video
                      src={embedPreview.url}
                      loop
                      muted
                      controls
                      playsInline
                      className="w-full h-full object-cover"
                    />
                  )}
                  <div className="absolute bottom-3 left-3 z-10 text-[9px] font-bold text-white/50 bg-black/60 px-2 py-0.5 rounded backdrop-blur-sm uppercase font-mono">
                    {embedPreview.type} Stream Loaded
                  </div>
                </div>
              </div>
            )}
          </div>
        ) : (
          /* Drag & Drop File Selector */
          <div className="space-y-4">
            {!previewUrl ? (
              <div
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-white/10 hover:border-[#22C55E]/40 rounded-2xl p-8 text-center bg-white/[0.01] hover:bg-white/[0.03] transition-all cursor-pointer group flex flex-col items-center justify-center space-y-3"
                id="drag-drop-video-zone"
              >
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  accept="video/mp4"
                  className="hidden"
                />
                <div className="h-12 w-12 rounded-full bg-white/[0.02] border border-white/5 flex items-center justify-center text-white/30 group-hover:text-[#22C55E] group-hover:border-[#22C55E]/20 transition-all duration-300">
                  <UploadCloud className="h-6 w-6" />
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-bold text-white group-hover:text-white/95">
                    Drag and drop your MP4 file, or <span className="text-[#22C55E]">browse</span>
                  </p>
                  <p className="text-[10px] text-white/30">
                    Supports vertical 9:16 or landscape MP4 files up to 25MB (use 'Paste Link' for larger files)
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-3" id="video-local-preview-panel">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-white/50 font-medium truncate max-w-[70%] flex items-center gap-2">
                    <Check className="h-4 w-4 text-[#22C55E]" />
                    {file?.name} ({file && (file.size / (1024 * 1024)).toFixed(1)} MB)
                  </span>
                  <button
                    type="button"
                    onClick={handleRemoveFile}
                    className="text-white/40 hover:text-white flex items-center gap-1 hover:bg-white/5 px-2.5 py-1 rounded-lg border border-white/5 transition-all text-[11px]"
                  >
                    <X className="h-3 w-3" /> Remove File
                  </button>
                </div>

                {/* Local Blob URL Video Player */}
                <div className="relative aspect-[9/16] w-full max-w-[240px] mx-auto bg-black rounded-xl border border-white/10 overflow-hidden shadow-2xl group">
                  <video
                    ref={previewVideoRef}
                    src={previewUrl}
                    loop
                    muted
                    className="w-full h-full object-cover"
                    onClick={handlePreviewPlayToggle}
                  />
                  
                  {/* Playback Control overlay */}
                  <button
                    type="button"
                    onClick={handlePreviewPlayToggle}
                    className={`absolute inset-0 z-10 flex items-center justify-center bg-black/40 transition-all duration-200 ${
                      isPlayingPreview ? "opacity-0 group-hover:opacity-100" : "opacity-100"
                    }`}
                  >
                    <div className="h-12 w-12 rounded-full bg-[#22C55E] text-white flex items-center justify-center shadow-lg">
                      {isPlayingPreview ? (
                        <Pause className="h-5 w-5 fill-white" />
                      ) : (
                        <Play className="h-5 w-5 fill-white translate-x-0.5" />
                      )}
                    </div>
                  </button>

                  <div className="absolute bottom-3 left-3 z-10 text-[9px] font-bold text-white/50 bg-black/60 px-2 py-0.5 rounded backdrop-blur-sm uppercase">
                    Instant Local Preview
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Form Meta Fields */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-white/50 uppercase tracking-wider block">Video Title *</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., 10-Year Real Estate Playbook"
              className="w-full bg-[#111116] border border-white/5 rounded-xl px-4 py-2.5 text-xs text-white placeholder-white/25 focus:outline-none focus:border-[#22C55E]/40"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-white/50 uppercase tracking-wider block">Client Brand Name</label>
            <input
              type="text"
              value={client}
              onChange={(e) => setClient(e.target.value)}
              placeholder="e.g., Heather Dolan Real Estate"
              className="w-full bg-[#111116] border border-white/5 rounded-xl px-4 py-2.5 text-xs text-white placeholder-white/25 focus:outline-none focus:border-[#22C55E]/40"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-white/50 uppercase tracking-wider block">Editing Category / Hook</label>
            <input
              type="text"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              placeholder="e.g., Luxury ADU Hook v2"
              className="w-full bg-[#111116] border border-white/5 rounded-xl px-4 py-2.5 text-xs text-white placeholder-white/25 focus:outline-none focus:border-[#22C55E]/40"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-white/50 uppercase tracking-wider block">Conversion Stat (Highlight)</label>
            <input
              type="text"
              value={stat}
              onChange={(e) => setStat(e.target.value)}
              placeholder="e.g., 9.4x ROAS / 150k+ Reach"
              className="w-full bg-[#111116] border border-white/5 rounded-xl px-4 py-2.5 text-xs text-white placeholder-white/25 focus:outline-none focus:border-[#22C55E]/40"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-white/50 uppercase tracking-wider block">Stat Description Subtitle</label>
            <input
              type="text"
              value={statLabel}
              onChange={(e) => setStatLabel(e.target.value)}
              placeholder="e.g., Organic Social Funnel"
              className="w-full bg-[#111116] border border-white/5 rounded-xl px-4 py-2.5 text-xs text-white placeholder-white/25 focus:outline-none focus:border-[#22C55E]/40"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-white/50 uppercase tracking-wider block">Custom Poster Image URL (Optional)</label>
            <input
              type="text"
              value={posterUrl}
              onChange={(e) => setPosterUrl(e.target.value)}
              placeholder="Unsplash image URL or fallback placeholder"
              className="w-full bg-[#111116] border border-white/5 rounded-xl px-4 py-2.5 text-xs text-white placeholder-white/25 focus:outline-none focus:border-[#22C55E]/40"
            />
          </div>
        </div>

        {/* Accent Color selection */}
        <div className="space-y-2 pt-1">
          <label className="text-[10px] font-bold text-white/50 uppercase tracking-wider block">Showcase Accent Color Highlight</label>
          <div className="flex flex-wrap gap-2.5">
            {colors.map((c) => (
              <button
                key={c.value}
                type="button"
                onClick={() => setAccentColor(c.value)}
                className={`px-3 py-1.5 text-[10px] font-bold rounded-lg border flex items-center gap-1.5 transition-all uppercase tracking-wider ${
                  accentColor === c.value
                    ? "border-white/40 bg-white/5 text-white"
                    : "border-white/5 bg-transparent text-white/40 hover:text-white/60 hover:border-white/10"
                }`}
              >
                <span className="h-2 w-2 rounded-full inline-block" style={{ backgroundColor: c.value }} />
                {c.name}
              </button>
            ))}
          </div>
        </div>

        {/* Success/Error displays */}
        {error && (
          <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-400 text-xs rounded-xl flex items-center gap-2 leading-relaxed">
            <AlertCircle className="h-4 w-4 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="p-3 bg-[#22C55E]/10 border border-[#22C55E]/20 text-[#22C55E] text-xs rounded-xl flex items-center gap-2">
            <Check className="h-4 w-4 flex-shrink-0 font-black" />
            <span>Showcase video appended successfully! Check your homepage portfolio grid.</span>
          </div>
        )}

        {/* Trigger Button */}
        <button
          type="submit"
          disabled={isUploading}
          className="w-full bg-[#22C55E] hover:bg-[#22C55E]/90 disabled:bg-[#22C55E]/50 text-white font-black py-3 px-4 rounded-xl text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-[#22C55E]/10"
        >
          {isUploading ? (
            <>
              <RefreshCw className="h-4 w-4 animate-spin" />
              <span>Saving showcase video & metadata...</span>
            </>
          ) : (
            <>
              {uploadMode === "file" ? <UploadCloud className="h-4 w-4" /> : <LinkIcon className="h-4 w-4" />}
              <span>{uploadMode === "file" ? "Upload & Append to Showcase" : "Save Link & Append to Showcase"}</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}
