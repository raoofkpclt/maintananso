import { useEffect, useState } from "react";
import Container from "../ui/Container";
import SectionHead from "../ui/SectionHead";
import { REELS } from "../../data/Reels";
import type { Reel } from "../../data/Reels";

function thumbOf(r: Reel): string | undefined {
  if (r.thumbnail) return r.thumbnail;
  if (r.source === "youtube") return `https://i.ytimg.com/vi/${r.ref}/hqdefault.jpg`;
  return undefined;
}

function PlayIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path fill="currentColor" d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" />
    </svg>
  );
}

function Player({ reel }: { reel: Reel }) {
  if (reel.ref === "REPLACE_ME") {
    return (
      <div className="grid size-full place-items-center bg-navy p-8 text-center text-white">
        <p className="m-0 text-[15px]">
          Placeholder reel.
          <br />
          Add the real video in <b>src/data/reels.ts</b>.
        </p>
      </div>
    );
  }
  if (reel.source === "file") {
    return <video className="size-full bg-black object-contain" src={reel.ref} controls autoPlay playsInline />;
  }
  const src =
    reel.source === "youtube"
      ? `https://www.youtube-nocookie.com/embed/${reel.ref}?autoplay=1&rel=0&modestbranding=1&playsinline=1`
      : `https://www.instagram.com/reel/${reel.ref}/embed`;
  return (
    <iframe
      className="size-full border-0 bg-white"
      src={src}
      title={reel.title}
      allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
      allowFullScreen
    />
  );
}

function Lightbox({ reel, onClose }: { reel: Reel; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={reel.title}
      className="fixed inset-0 z-50 grid place-items-center bg-navy/85 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <button
        type="button"
        autoFocus
        onClick={onClose}
        aria-label="Close video"
        className="absolute right-4 top-4 grid size-11 cursor-pointer place-items-center rounded-full border-0 bg-white text-2xl font-bold leading-none text-navy"
      >
        ×
      </button>
      <div
        className="aspect-[9/16] h-[min(85vh,760px)] max-w-[92vw] overflow-hidden rounded-[20px] bg-black"
        onClick={(e) => e.stopPropagation()}
      >
        <Player reel={reel} />
      </div>
    </div>
  );
}

export default function Reels() {
  const [active, setActive] = useState<Reel | null>(null);
  if (REELS.length === 0) return null;

  return (
    <section id="reels" className="py-24">
      <Container>
        <SectionHead title="See our work in motion" note="Short clips from recent jobs. Tap any video to watch." />
        <div className="-mx-[4%] flex snap-x snap-mandatory gap-[18px] overflow-x-auto px-[4%] pb-4 [scrollbar-width:none] lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-[26px] lg:overflow-visible lg:px-0 lg:pb-0">
          {REELS.map((r) => {
            const thumb = thumbOf(r);
            return (
              <button
                key={r.id}
                type="button"
                onClick={() => setActive(r)}
                aria-label={`Play video: ${r.title}`}
                className="group relative aspect-[9/16] w-[68%] shrink-0 cursor-pointer snap-start overflow-hidden rounded-[20px] border-0 bg-linear-to-br from-[#0F3A80] to-[#0A2B60] p-0 text-left sm:w-[260px] lg:w-auto"
              >
                {thumb && (
                  <img
                    src={thumb}
                    alt=""
                    loading="lazy"
                    className="absolute inset-0 size-full object-cover transition duration-500 group-hover:scale-105"
                  />
                )}
                <span className="absolute inset-0 bg-linear-to-t from-navy/80 via-transparent to-transparent" />
                <span className="absolute left-1/2 top-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-brand shadow-lg transition group-hover:scale-110">
                  <PlayIcon className="ml-0.5 size-7" />
                </span>
                <span className="absolute inset-x-0 bottom-0 p-4 font-hd text-[17px] font-bold leading-tight text-white">
                  {r.title}
                </span>
              </button>
            );
          })}
        </div>
      </Container>
      {active && <Lightbox reel={active} onClose={() => setActive(null)} />}
    </section>
  );
}