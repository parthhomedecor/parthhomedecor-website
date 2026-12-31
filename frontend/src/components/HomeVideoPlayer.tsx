import { useRef, useState } from "react";
import { Video } from "lucide-react";

export function HomeVideoPlayer({
  src,
  poster,
  title,
  fallback,
  instagram = false,
  aspectClassName = "aspect-video",
}: {
  src: string;
  poster: string;
  title: string;
  fallback: string;
  instagram?: boolean;
  aspectClassName?: string;
}) {
  const [failed, setFailed] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(instagram);

  const toggleSound = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !video.muted;
    video.muted = nextMuted;
    if (!nextMuted) video.volume = 1;
    setMuted(nextMuted);
  };

  return (
    <div
      className={`relative ${aspectClassName} overflow-hidden rounded-2xl border border-[#E8DDD0] bg-[#1F1916]`}
    >
      {!failed ? (
        <video
          ref={videoRef}
          poster={poster}
          controls
          autoPlay={instagram}
          muted={muted}
          loop={instagram}
          playsInline
          preload={instagram ? "metadata" : "auto"}
          onError={() => setFailed(true)}
          className={`h-full w-full ${instagram ? "object-contain" : "object-cover"}`}
          aria-label={title}
        >
          <source src={src} type="video/mp4" />
        </video>
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-[#1F1916] px-6 text-center">
          <div>
            <Video size={34} className="mx-auto text-[#C48B3B]" />
            <p className="mt-4 text-sm font-semibold text-white">{fallback}</p>
            <p className="mt-2 text-xs text-white/65">Drop the MP4 at {src}</p>
            {instagram && (
              <a href="https://www.instagram.com/parth__home_decor_etwah/" target="_blank" rel="noopener noreferrer" className="mt-4 inline-block rounded-full border border-[#C48B3B] px-4 py-2 text-xs font-semibold text-[#FAF4EC]">
                Open Instagram Profile
              </a>
            )}
          </div>
        </div>
      )}
      {instagram && !failed && (
        <button
          type="button"
          onClick={toggleSound}
          aria-pressed={!muted}
          aria-label={muted ? "Turn sound on" : "Mute video"}
          className="absolute bottom-3 right-3 z-20 inline-flex items-center gap-2 rounded-full bg-[#1F1916]/90 px-4 py-2 text-xs font-bold text-[#FAF4EC] shadow-lg"
        >
          {muted ? "🔊 Sound On" : "🔇 Mute"}
        </button>
      )}
    </div>
  );
}
