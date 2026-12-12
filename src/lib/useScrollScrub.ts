import { useEffect, type RefObject } from 'react';

/**
 * Scroll-driven video scrubbing.
 *
 * The scroll position is the only input; it maps linearly onto the clip's
 * timeline and is written to `video.currentTime` — the element is never played,
 * never looped and never advanced on its own.
 *
 * Why it stays smooth:
 * - the scroll listener is passive and does nothing but wake a single
 *   requestAnimationFrame loop, so no work happens inside the event itself;
 * - the loop reads the cached track geometry plus `window.scrollY` (no layout
 *   reads per frame) and eases the rendered time toward the target, which
 *   absorbs the discrete jumps of wheel / trackpad / touch scrolling;
 * - `currentTime` is only assigned when the rendered frame would actually
 *   change by a meaningful amount, which keeps the decoder from being flooded
 *   with hundreds of seeks per second;
 * - nothing is stored in React state, so the page never re-renders while
 *   scrolling. Only inline styles on two refs are touched.
 */

/** Time constant of the easing (ms). Lower = tighter to the scroll, higher = silkier. */
const SMOOTHING_MS = 80;
/** Smallest change worth a seek: ~1/10th of a frame at 24fps. */
const MIN_SEEK_SECONDS = 0.004;
/** Below this the easing has arrived; the loop stops until the next scroll. */
const SETTLE_SECONDS = 0.002;
/** Fraction of the hero scroll over which the headline drifts away. */
const COPY_FADE_END = 0.3;
/** Fraction of the hero scroll over which the scroll cue disappears. */
const CUE_FADE_END = 0.06;

type ScrollScrubOptions = {
  /** Tall element the sticky viewport lives in; its height is the scroll runway. */
  trackRef: RefObject<HTMLElement>;
  videoRef: RefObject<HTMLVideoElement>;
  /** Optional layer that lifts and fades out as the journey begins. */
  copyRef?: RefObject<HTMLElement>;
  /** Optional scroll hint that fades out immediately. */
  cueRef?: RefObject<HTMLElement>;
  /** Scrubbing only starts once the clip can render a frame. */
  enabled: boolean;
};

export function useScrollScrub({
  trackRef,
  videoRef,
  copyRef,
  cueRef,
  enabled,
}: ScrollScrubOptions): void {
  useEffect(() => {
    const track = trackRef.current;
    const video = videoRef.current;
    if (!enabled || !track || !video) return;

    let frameId = 0;
    let lastTimestamp = 0;
    let current = 0;
    let applied = -1;
    let primed = false;
    let top = 0;
    let runway = 1;

    const measure = () => {
      const rect = track.getBoundingClientRect();
      top = rect.top + window.scrollY;
      runway = Math.max(1, rect.height - window.innerHeight);
    };

    const progress = () => {
      const raw = (window.scrollY - top) / runway;
      return raw <= 0 ? 0 : raw >= 1 ? 1 : raw;
    };

    const paintCopy = (p: number) => {
      const layer = copyRef?.current;
      if (!layer) return;
      const opacity = 1 - Math.min(1, p / COPY_FADE_END);
      layer.style.opacity = String(opacity);
      layer.style.transform = `translate3d(0, ${(1 - opacity) * -42}px, 0)`;
      // Keep the faded-out links out of the tab order and unclickable.
      layer.style.visibility = opacity <= 0.01 ? 'hidden' : 'visible';
      layer.style.pointerEvents = opacity <= 0.6 ? 'none' : '';
    };

    const paintCue = (p: number) => {
      const layer = cueRef?.current;
      if (!layer) return;
      layer.style.opacity = String(1 - Math.min(1, p / CUE_FADE_END));
    };

    const paint = (timestamp: number) => {
      frameId = 0;

      const duration = video.duration;
      if (!Number.isFinite(duration) || duration <= 0) return;

      const p = progress();
      // The last decodable frame sits a hair before `duration`.
      const target = p * Math.max(0, duration - 0.02);

      if (!primed) {
        // Reloading mid-hero (or scrolling during the load) lands on the frame
        // that belongs to the current scroll position, without a fast scrub.
        current = target;
        primed = true;
      }

      const delta = lastTimestamp ? Math.min(64, timestamp - lastTimestamp) : 16.7;
      lastTimestamp = timestamp;

      const easing = 1 - Math.exp(-delta / SMOOTHING_MS);
      current += (target - current) * easing;
      if (Math.abs(target - current) < SETTLE_SECONDS) current = target;

      if (applied < 0 || Math.abs(current - applied) >= MIN_SEEK_SECONDS) {
        video.currentTime = current;
        applied = current;
      }

      paintCopy(p);
      paintCue(p);

      if (Math.abs(target - current) > SETTLE_SECONDS) {
        schedule();
      } else {
        lastTimestamp = 0;
      }
    };

    const schedule = () => {
      if (!frameId) frameId = requestAnimationFrame(paint);
    };

    const onScroll = () => schedule();
    const onResize = () => {
      measure();
      lastTimestamp = 0;
      schedule();
    };
    const onVisibility = () => {
      if (!document.hidden) {
        measure();
        schedule();
      }
    };

    measure();
    // Paint the frame that belongs to the restored scroll position right away.
    paintCopy(progress());
    paintCue(progress());
    schedule();

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    window.addEventListener('orientationchange', onResize);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      if (frameId) cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('orientationchange', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [enabled, trackRef, videoRef, copyRef, cueRef]);
}
