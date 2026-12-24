// Slideshow behaviour shared by the hero, the device slideshows, the service
// showcase and the client quotes. The fill of the active underscore is a CSS
// animation, and its end moves to the next slide: pausing the animation
// pauses the slideshow, so there are no timers to keep in step.
import { useCallback, useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";

/**
 * State for one slideshow of `count` slides. Plays only after the page has
 * loaded, while on screen, and never with reduced motion or data saving.
 * Pauses under the pointer and on keyboard focus; swipes on touch.
 * `const [ref, show] = useSlides(4); <div ref={ref} {...show.bind}>...`
 */
export function useSlides(count) {
  const ref = useRef(null);
  const startX = useRef(null);
  const [at, setAt] = useState({ index: 0, was: -1 });
  const [ready, setReady] = useState(false);
  const [auto, setAuto] = useState(false);
  const [seen, setSeen] = useState(false);
  const [held, setHeld] = useState(false);
  const [stopped, setStopped] = useState(false);

  useEffect(() => {
    let timer;
    const go = () => {
      timer = window.setTimeout(() => {
        setReady(true);
        setAuto(
          !window.matchMedia("(prefers-reduced-motion: reduce)").matches && !window.navigator.connection?.saveData,
        );
      }, 300);
    };
    if (document.readyState === "complete") go();
    else window.addEventListener("load", go, { once: true });
    let io;
    if ("IntersectionObserver" in window && ref.current) {
      io = new window.IntersectionObserver(([entry]) => setSeen(entry.isIntersecting), { threshold: 0.2 });
      io.observe(ref.current);
    }
    return () => {
      window.removeEventListener("load", go);
      window.clearTimeout(timer);
      io?.disconnect();
    };
  }, []);

  const go = useCallback(
    (to) => setAt((s) => (to === s.index ? s : { index: to, was: s.index })),
    [],
  );
  const step = useCallback((by) => setAt((s) => ({ index: (s.index + by + count) % count, was: s.index })), [count]);

  const bind = {
    onPointerEnter: (e) => e.pointerType === "mouse" && setHeld(true),
    onPointerLeave: (e) => e.pointerType === "mouse" && setHeld(false),
    onFocus: (e) => e.target.matches(":focus-visible") && setHeld(true),
    onBlur: () => setHeld(false),
    onPointerDown: (e) => {
      startX.current = e.pointerType === "mouse" ? null : e.clientX;
    },
    onPointerUp: (e) => {
      if (startX.current == null) return;
      const dx = e.clientX - startX.current;
      startX.current = null;
      if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
    },
  };
  const show = {
    ...at, bind, ready, auto, stopped, count, go,
    next: () => step(1),
    prev: () => step(-1),
    toggle: () => setStopped((s) => !s),
    stop: () => setStopped(true),
    playing: auto && seen && !held && !stopped && count > 1,
  };
  return [ref, show];
}

/**
 * The underscores that show progress, with a pause button and optional
 * arrows. `<SlideControls show={show} noun="Project picture" arrows />`
 */
export function SlideControls({ show, noun = "Slide", arrows = false, seconds = 6 }) {
  if (show.count < 2) return null;
  return (
    <div className={`st-controls${show.playing ? " is-playing" : ""}${show.auto ? "" : " is-still"}`} style={{ "--dur": seconds + "s" }}>
      <div className="st-dashes">
        {Array.from({ length: show.count }, (_, k) => (
          <button
            key={k}
            type="button"
            aria-label={`${noun} ${k + 1} of ${show.count}`}
            aria-current={k === show.index ? "true" : undefined}
            onClick={() => show.go(k)}
          >
            <span>{k === show.index && <i onAnimationEnd={show.next} />}</span>
          </button>
        ))}
      </div>
      {show.auto && (
        <button type="button" className={show.stopped ? "st-pause is-paused" : "st-pause"} onClick={show.toggle} aria-label={show.stopped ? "Play slideshow" : "Pause slideshow"} />
      )}
      {arrows && (
        <div className="st-arrows">
          <button type="button" aria-label={`Previous ${noun.toLowerCase()}`} onClick={show.prev}>
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M21 12H4M10.5 5.5 4 12l6.5 6.5" /></svg>
          </button>
          <button type="button" aria-label={`Next ${noun.toLowerCase()}`} onClick={show.next}>
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M3 12h17M13.5 5.5 20 12l-6.5 6.5" /></svg>
          </button>
        </div>
      )}
    </div>
  );
}
SlideControls.propTypes = {
  show: PropTypes.object.isRequired,
  noun: PropTypes.string,
  arrows: PropTypes.bool,
  seconds: PropTypes.number,
};
