import { useState } from "react";
import ReactPlayer from "react-player";
import { AlertCircle, ExternalLink } from "lucide-react";

interface VideoPlayerWrapperProps {
  url: string;
  playing: boolean;
  muted: boolean;
  loop?: boolean;
  poster?: string;
  id: string;
  onError?: () => void;
  className?: string;
}

export default function VideoPlayerWrapper({
  url,
  playing,
  muted,
  loop = true,
  poster,
  id,
  onError,
  className = "absolute inset-0 w-full h-full"
}: VideoPlayerWrapperProps) {
  const [hasError, setHasError] = useState(false);

  // Helper to clean and format common storage links (Dropbox, OneDrive)
  const cleanVideoUrl = (rawUrl: string): string => {
    if (!rawUrl) return "";
    let cleaned = rawUrl.trim();

    // Dropbox Sharing Links
    if (cleaned.includes("dropbox.com/s/") || cleaned.includes("dropbox.com/scl/fi/")) {
      if (cleaned.includes("?")) {
        cleaned = cleaned.replace(/[\?&]dl=[01]/, "").replace(/[\?&]preview=[01]/, "");
        cleaned += cleaned.includes("?") ? "&raw=1" : "?raw=1";
      } else {
        cleaned += "?raw=1";
      }
      return cleaned;
    }

    // OneDrive Links
    if (cleaned.includes("onedrive.live.com/embed")) {
      return cleaned.replace("/embed", "/download");
    }

    return cleaned;
  };

  const cleanedUrl = cleanVideoUrl(url);

  // Check if it is a Google Drive link
  const gdMatch = cleanedUrl.match(/(?:drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?id=|uc\?export=download&id=)|docs\.google\.com\/file\/d\/)([a-zA-Z0-9_-]+)/i);
  if (gdMatch && gdMatch[1]) {
    const videoId = gdMatch[1];
    const driveThumbnail = `https://drive.google.com/thumbnail?id=${videoId}&sz=w1000`;
    
    // Google Drive's native web player iframe works 100% of the time, bypasses size constraints, virus scans, and CORS
    // We only load the heavy iframe when the video is actively being played. When it is paused/inactive,
    // we show a lightweight image rendering of the actual video's first-frame thumbnail directly from Google Drive!
    return (
      <div className={className}>
        {playing ? (
          <iframe
            src={`https://drive.google.com/file/d/${videoId}/preview?autoplay=1&mute=1`}
            className="w-full h-full border-none pointer-events-auto"
            allow="autoplay; encrypted-media"
            title="Google Drive Video Preview"
          />
        ) : (
          <img
            src={driveThumbnail}
            alt="Google Drive Video Cover"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
            onError={(e) => {
              // Fallback to high end abstract digital background if the thumbnail fails to load
              (e.currentTarget as HTMLImageElement).src = poster || "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80";
            }}
          />
        )}
      </div>
    );
  }

  const handleVideoError = () => {
    setHasError(true);
    if (onError) {
      onError();
    }
  };

  if (hasError) {
    return (
      <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0C0C10] border border-red-500/10 p-6 text-center space-y-4">
        <div className="h-10 w-10 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400">
          <AlertCircle className="h-5 w-5" />
        </div>
        <div className="space-y-1 max-w-[200px]">
          <p className="text-[11px] font-bold text-white uppercase tracking-wider">Stream Unavailable</p>
          <p className="text-[9px] text-white/40 leading-relaxed">
            The video stream failed to load. Check link access, format, or open it directly.
          </p>
        </div>
        <a
          href={cleanedUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/5 hover:bg-white/10 border border-white/5 rounded-lg text-[10px] font-bold uppercase tracking-wider text-white transition-all z-30"
        >
          <ExternalLink className="h-3 w-3" />
          Open Direct Video
        </a>
      </div>
    );
  }

  const Player = ReactPlayer as any;

  return (
    <div className={className}>
      <Player
        url={cleanedUrl}
        playing={playing}
        muted={muted}
        loop={loop}
        light={false}
        width="100%"
        height="100%"
        playsinline
        controls={true}
        config={{
          youtube: {
            playerVars: {
              autoplay: playing ? 1 : 0,
              mute: muted ? 1 : 0,
              loop: loop ? 1 : 0,
              controls: 1,
              modestbranding: 1,
              rel: 0,
              showinfo: 0,
              iv_load_policy: 3
            }
          } as any,
          vimeo: {
            playerVars: {
              autoplay: playing ? 1 : 0,
              muted: muted ? 1 : 0,
              loop: loop ? 1 : 0,
              controls: 1
            }
          } as any
        } as any}
        onError={handleVideoError}
        style={{ objectFit: "cover" }}
      />
    </div>
  );
}
