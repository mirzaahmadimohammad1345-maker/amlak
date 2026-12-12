import { useEffect, useRef, useState } from 'react';
import { useScrollScrub } from '../../../lib/useScrollScrub';
import { HeroCopy } from './HeroCopy';
import { StaticHero } from './StaticHero';

/**
 * The clip is re-encoded from the original master specifically for scrubbing:
 * H.264 (hardware-decoded almost everywhere), one keyframe every 4 frames
 * (~0.17s), no audio track, `+faststart`, and a bitrate low enough that the
 * whole file buffers in a couple of seconds. The source had a single keyframe
 * for all 217 frames, which makes every seek decode from the very beginning —
 * that is the usual cause of stuttering in scroll-scrubbed heroes. Keep these
 * characteristics if the video is ever replaced.
 */
const DESKTOP_SRC = '/video/hero-scrub.mp4';
const MOBILE_SRC = '/video/hero-scrub-mobile.mp4';
const POSTER_SRC = '/video/hero-poster.jpg';

/** 3.2 viewports: 1 for the pinned stage, 2.2 of actual scrubbing runway. */
const TRACK_HEIGHT = 'h-[320vh]';

/**
 * Deliberately light scrim — just enough to hold the navigation and the
 * headline against bright frames. The footage stays dominant.
 */
const SCRIM =
  'bg-[linear-gradient(180deg,rgba(7,17,31,0.58)_0%,rgba(7,17,31,0.26)_20%,rgba(7,17,31,0.04)_46%,rgba(7,17,31,0.16)_74%,rgba(7,17,31,0.62)_100%)]';

export function ScrollHero() {
  const trackRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const cueRef = useRef<HTMLDivElement>(null);

  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  // Pick the lighter encode for phones once, before the element starts loading.
  const [src] = useState(() =>
    window.matchMedia('(max-width: 820px)').matches ? MOBILE_SRC : DESKTOP_SRC,
  );

  useScrollScrub({
    trackRef,
    videoRef,
    copyRef,
    cueRef,
    enabled: ready && !failed,
  });

  // The element may already hold a frame (cache / fast connection) before the
  // listener below is attached.
  useEffect(() => {
    const video = videoRef.current;
    if (video && video.readyState >= 2) setReady(true);
  }, []);

  if (failed) return <StaticHero />;

  return (
    <section ref={trackRef} className={`relative ${TRACK_HEIGHT} bg-navy-950`}>
      <div className="sticky top-0 isolate h-[100svh] w-full overflow-hidden">
        {/* First frame of the clip, so the reveal never flashes an empty box. */}
        <img
          src={POSTER_SRC}
          alt=""
          aria-hidden="true"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* Paused, muted, no autoplay and no loop: scroll owns the timeline. */}
        <video
          ref={videoRef}
          src={src}
          poster={POSTER_SRC}
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
          controls={false}
          tabIndex={-1}
          aria-hidden="true"
          onLoadedData={() => setReady(true)}
          onCanPlay={() => setReady(true)}
          onPlay={(event) => event.currentTarget.pause()}
          onError={() => setFailed(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-soft ${
            ready ? 'opacity-100' : 'opacity-0'
          }`}
        />

        <div aria-hidden="true" className={`absolute inset-0 ${SCRIM}`} />

        <div
          ref={copyRef}
          className="absolute inset-0 z-10 pt-[22vh] will-change-[opacity,transform] sm:pt-[24vh]"
        >
          <HeroCopy />
        </div>

        <div
          className={`absolute inset-x-0 bottom-7 z-10 transition-opacity duration-500 ease-soft ${
            ready ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div ref={cueRef} aria-hidden="true" className="flex flex-col items-center gap-3">
            <span className="text-[0.55rem] font-medium uppercase tracking-[0.34em] text-white/45">
              Scroll
            </span>
            <span className="h-12 w-px animate-scroll-line bg-champagne/70" />
          </div>
        </div>

        {/* Minimal preparation state: a hairline that fills, no spinner. */}
        <div
          aria-hidden={ready}
          className={`absolute inset-x-0 bottom-7 z-20 flex flex-col items-center gap-3 transition-opacity duration-500 ease-soft ${
            ready ? 'pointer-events-none opacity-0' : 'opacity-100'
          }`}
        >
          <span className="text-[0.55rem] font-medium uppercase tracking-[0.34em] text-white/50">
            Preparing the view
          </span>
          <span className="relative block h-px w-24 overflow-hidden bg-white/20">
            <span className="absolute inset-y-0 left-0 w-1/3 animate-progress-sweep bg-champagne" />
          </span>
        </div>
      </div>
    </section>
  );
}
