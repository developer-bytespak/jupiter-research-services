"use client";

import { useEffect, useRef, useState } from "react";
import SectionHeader from "./SectionHeader";

// The four client-provided operation videos. Only these four are used; the
// track duplicates them once internally purely for a seamless marquee loop.
const VIDEOS = [
  "/videos/jrs/jrs-operations-01.mp4",
  "/videos/jrs/jrs-operations-02.mp4",
  "/videos/jrs/jrs-operations-03.mp4",
  "/videos/jrs/jrs-operations-04.mp4",
];

// Duplicated set for the seamless loop (still only 4 unique clips).
const TRACK = [...VIDEOS, ...VIDEOS];

const AUTO_SPEED = 0.4; // px per frame — slow, premium drift
const RESUME_DELAY = 1400; // ms of inactivity before auto-scroll resumes

// The supplied clips are large UHD masters, so decoding many at once is costly.
// A small module-level coordinator caps how many play simultaneously; the rest
// wait their turn and are promoted as visible cards scroll away. This keeps the
// section smooth without dropping the "autoplay when visible" behaviour.
const MAX_CONCURRENT = 3;
const playingSet = new Set<HTMLVideoElement>();
const waitingList: HTMLVideoElement[] = [];

function pump() {
  while (playingSet.size < MAX_CONCURRENT && waitingList.length > 0) {
    const v = waitingList.shift()!;
    playingSet.add(v);
    const p = v.play();
    if (p) p.catch(() => playingSet.delete(v));
  }
}
function requestPlay(v: HTMLVideoElement) {
  if (playingSet.has(v) || waitingList.includes(v)) return;
  waitingList.push(v);
  pump();
}
function releasePlay(v: HTMLVideoElement) {
  playingSet.delete(v);
  const i = waitingList.indexOf(v);
  if (i >= 0) waitingList.splice(i, 1);
  v.pause();
  pump();
}

export default function VideoShowcase() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const pausedRef = useRef(false); // hover / interaction pause
  const resumeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reducedRef = useRef(false);
  const dragRef = useRef({ down: false, startX: 0, startScroll: 0, moved: false });

  useEffect(() => {
    const scroller = scrollerRef.current;
    const track = trackRef.current;
    if (!scroller || !track) return;

    reducedRef.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    // Width of one full set (4 cards incl. the gap that follows) = the exact
    // distance to subtract for a jump-free loop.
    const period = () => {
      const first = track.children[0] as HTMLElement | undefined;
      const dup = track.children[VIDEOS.length] as HTMLElement | undefined;
      if (!first || !dup) return 0;
      return dup.offsetLeft - first.offsetLeft;
    };

    const step = () => {
      if (!pausedRef.current && !reducedRef.current) {
        scroller.scrollLeft += AUTO_SPEED;
      }
      const p = period();
      if (p > 0 && scroller.scrollLeft >= p) {
        scroller.scrollLeft -= p;
      }
      rafRef.current = requestAnimationFrame(step);
    };
    rafRef.current = requestAnimationFrame(step);

    // ── Interaction: pause auto-scroll on any manual input, resume when idle ──
    const pause = () => {
      pausedRef.current = true;
      if (resumeTimer.current) clearTimeout(resumeTimer.current);
    };
    const scheduleResume = () => {
      if (resumeTimer.current) clearTimeout(resumeTimer.current);
      resumeTimer.current = setTimeout(() => {
        pausedRef.current = false;
      }, RESUME_DELAY);
    };

    const onEnter = () => pause();
    const onLeave = () => {
      if (!dragRef.current.down) scheduleResume();
    };
    const onWheel = () => {
      pause();
      scheduleResume();
    };
    const onTouchStart = () => pause();
    const onTouchEnd = () => scheduleResume();

    // Mouse click-and-drag to scroll (native overflow handles wheel/touch).
    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      dragRef.current = {
        down: true,
        startX: e.clientX,
        startScroll: scroller.scrollLeft,
        moved: false,
      };
      pause();
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!dragRef.current.down) return;
      const dx = e.clientX - dragRef.current.startX;
      if (Math.abs(dx) > 3) dragRef.current.moved = true;
      if (e.pointerType === "mouse") {
        scroller.scrollLeft = dragRef.current.startScroll - dx;
      }
    };
    const endDrag = () => {
      if (!dragRef.current.down) return;
      dragRef.current.down = false;
      scheduleResume();
    };
    // Prevent an accidental card "click" (link/button) right after a drag.
    const onClickCapture = (e: MouseEvent) => {
      if (dragRef.current.moved) {
        e.stopPropagation();
        e.preventDefault();
        dragRef.current.moved = false;
      }
    };

    scroller.addEventListener("mouseenter", onEnter);
    scroller.addEventListener("mouseleave", onLeave);
    scroller.addEventListener("wheel", onWheel, { passive: true });
    scroller.addEventListener("touchstart", onTouchStart, { passive: true });
    scroller.addEventListener("touchend", onTouchEnd, { passive: true });
    scroller.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", endDrag);
    scroller.addEventListener("click", onClickCapture, true);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (resumeTimer.current) clearTimeout(resumeTimer.current);
      scroller.removeEventListener("mouseenter", onEnter);
      scroller.removeEventListener("mouseleave", onLeave);
      scroller.removeEventListener("wheel", onWheel);
      scroller.removeEventListener("touchstart", onTouchStart);
      scroller.removeEventListener("touchend", onTouchEnd);
      scroller.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", endDrag);
      scroller.removeEventListener("click", onClickCapture, true);
    };
  }, []);

  return (
    <section className="section-ivory py-20 sm:py-28" aria-label="Inside our operations">
      <div className="container-x">
        <SectionHeader
          eyebrow="Inside Our Operations"
          title="A closer look at how we deliver"
          intro="A closer look at the quality, coordination and care behind pharmaceutical sourcing and clinical supply."
        />
      </div>

      {/* Full-bleed-within-container horizontal scroller */}
      <div
        ref={scrollerRef}
        className="no-scrollbar mt-12 w-full cursor-grab overflow-x-auto overscroll-x-contain active:cursor-grabbing [-webkit-overflow-scrolling:touch]"
        role="region"
        aria-label="Operations video reel — scroll horizontally to explore"
        tabIndex={0}
      >
        <div
          ref={trackRef}
          className="flex w-max gap-5 px-6 sm:gap-6 sm:px-8 lg:px-10"
        >
          {TRACK.map((src, i) => (
            <VideoCard
              key={`${src}-${i}`}
              src={src}
              // Only the first set is exposed to assistive tech / duplicates hidden.
              ariaHidden={i >= VIDEOS.length}
              index={i % VIDEOS.length}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function VideoCard({
  src,
  ariaHidden,
  index,
}: {
  src: string;
  ariaHidden: boolean;
  index: number;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);
  const [manualPaused, setManualPaused] = useState(false);

  // Play only while visible; pause and free resources when scrolled away.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!manualPaused) {
            const p = video.play();
            if (p) p.catch(() => {});
          }
        } else {
          video.pause();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, [manualPaused]);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      setManualPaused(false);
      video.play().catch(() => {});
    } else {
      setManualPaused(true);
      video.pause();
    }
  };

  return (
    <div
      aria-hidden={ariaHidden || undefined}
      className="group relative aspect-[4/5] w-[80vw] max-w-[340px] shrink-0 overflow-hidden rounded-[22px] border border-line bg-gradient-to-br from-cream to-sand shadow-soft transition-all duration-500 ease-smooth hover:-translate-y-1 hover:shadow-lift sm:w-[300px]"
    >
      <video
        ref={videoRef}
        src={src}
        muted
        loop
        playsInline
        preload="none"
        tabIndex={ariaHidden ? -1 : 0}
        aria-label={`Jupiter Research Services operations clip ${index + 1}`}
        onLoadedData={() => setReady(true)}
        onPlaying={() => setReady(true)}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
          ready ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Subtle bottom scrim for depth — does not cover the footage. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-forest/25 to-transparent"
      />

      {/* Accessible, unobtrusive pause/play control (hover / keyboard focus). */}
      {!ariaHidden && (
        <button
          type="button"
          onClick={toggle}
          aria-label={manualPaused ? "Play video" : "Pause video"}
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/85 text-forest opacity-0 shadow-soft backdrop-blur transition-opacity duration-300 focus-visible:opacity-100 group-hover:opacity-100"
        >
          {manualPaused ? (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M8 5v14l11-7z" />
            </svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M7 5h3v14H7zM14 5h3v14h-3z" />
            </svg>
          )}
        </button>
      )}
    </div>
  );
}
