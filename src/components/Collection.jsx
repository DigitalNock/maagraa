import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Collection.css";

gsap.registerPlugin(ScrollTrigger);

// Mobile address-bar show/hide must NOT re-calculate pins (this causes jumps/overlap).
ScrollTrigger.config({ ignoreMobileResize: true });

/* Default chapters (frame numbers). Used only if you don't pass a `chapters` prop. */
const DEFAULT_CHAPTERS = [
  { from: 0, to: 22, no: "01", title: "Where it begins", text: "A spark of gold across fine silk — every MAGRAA piece starts with a thought." },
  { from: 22, to: 62, no: "02", title: "Trims & Details", text: "Zippers, woven labels and buttons, finished to the last detail." },
  { from: 62, to: 104, no: "03", title: "Precision Hardware", text: "Buckles, D-rings, hooks and studs engineered for strength and shine." },
  { from: 104, to: 134, no: "04", title: "Coming Together", text: "Each component finds its place, crafted to elevate the product." },
  { from: 134, to: 150, no: "05", title: "The Finished Piece", text: "More than accessories — a mark of identity." },
];

const isLoaded = (img) => img && img.complete && img.naturalWidth > 0;

// How many frames download at the same time (per sequence).
const CONCURRENCY = 6;

// Extra zoom applied while scrolling (drawn inside the canvas, NOT via CSS transform,
// so nothing can bleed outside the section and overlap the next one).
const ZOOM = 0.07;

// Loading order: first, last, then every 16th, 8th, 4th, 2nd, every frame.
const buildOrder = (n) => {
  const seen = new Set();
  const order = [];
  const add = (i) => {
    if (i >= 0 && i < n && !seen.has(i)) {
      seen.add(i);
      order.push(i);
    }
  };
  add(0);
  add(n - 1);
  [16, 8, 4, 2, 1].forEach((step) => {
    for (let i = 0; i < n; i += step) add(i);
  });
  return order;
};

/**
 * Props (all optional):
 *  id            unique id per section, e.g. "collection-1"
 *  frameDir      folder inside /public, e.g. "/sequence1"
 *  frameCount    number of frames in that folder
 *  ext           "webp" | "jpg" | "png"
 *  chapters      [{ from, to, no, title, text }]  from/to = FRAME numbers
 *  eyebrow/title heading text
 *  scrollLength  how many screen-heights the section stays pinned (default 4.5)
 *  preloadMargin how early (before the section scrolls in) frames start loading
 *  order         position of this section on the page (0 = first pinned section,
 *                1 = second, ...). Needed so GSAP calculates pins top-to-bottom.
 */
export default function Collection({
  id = "collection",
  frameDir = "/sequence",
  frameCount = 150,
  ext = "webp",
  chapters = DEFAULT_CHAPTERS,
  eyebrow = "The Collection",
  title = (
    <>
      Crafted <em>detail</em> by detail
    </>
  ),
  scrollLength = 4.5,
  preloadMargin = "300%",
  order: sectionOrder = 0,
}) {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const chapterEls = useRef([]);
  const countRef = useRef(null);
  const railRef = useRef(null);

  // Keep chapters in a ref so a new array on every parent render
  // does NOT tear down and rebuild the ScrollTrigger.
  const chaptersRef = useRef(chapters);
  chaptersRef.current = chapters;

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx2d = canvas.getContext("2d", { alpha: false });
    const images = new Array(frameCount);
    const order = buildOrder(frameCount);

    // target  = where the scroll is (0..1)
    // current = smoothed value that we actually draw (0..1)
    const state = { target: 0, current: 0 };
    let cancelled = false;
    let done = 0;
    let errors = 0;
    let active = 0;
    let next = 0;
    let activeChapter = -1;

    const frameSrc = (i) =>
      `${frameDir}/frame_${String(i + 1).padStart(4, "0")}.${ext}`;

    /* ---------- draw one frame (cover-fit + zoom); falls back to nearest loaded ---------- */
    const draw = (f, zoom) => {
      let i = Math.min(frameCount - 1, Math.max(0, Math.round(f)));
      if (!isLoaded(images[i])) {
        let found = -1;
        for (let d = 1; d < frameCount; d++) {
          if (isLoaded(images[i - d])) { found = i - d; break; }
          if (isLoaded(images[i + d])) { found = i + d; break; }
        }
        if (found === -1) return;
        i = found;
      }
      const img = images[i];
      const cw = canvas.width;
      const ch = canvas.height;
      if (!cw || !ch) return;
      const scale = Math.max(cw / img.naturalWidth, ch / img.naturalHeight) * zoom;
      const w = img.naturalWidth * scale;
      const h = img.naturalHeight * scale;
      ctx2d.drawImage(img, (cw - w) / 2, (ch - h) / 2, w, h);
    };

    /* ---------- chapters / counter (direct DOM, no React re-render) ---------- */
    const setChapter = (idx) => {
      if (idx === activeChapter) return;
      activeChapter = idx;
      chapterEls.current.forEach((el, n) => {
        if (el) el.classList.toggle("is-active", n === idx);
      });
      if (countRef.current && countRef.current.firstChild) {
        countRef.current.firstChild.textContent = String(idx + 1).padStart(2, "0");
      }
    };

    /* ---------- render everything for the current (smoothed) progress ---------- */
    const render = () => {
      const p = state.current;
      const f = p * (frameCount - 1);
      draw(f, 1 + ZOOM * p);
      if (railRef.current) railRef.current.style.transform = `scaleY(${p})`;
      const list = chaptersRef.current;
      const idx = list.findIndex((c) => f >= c.from && f < c.to);
      setChapter(idx === -1 ? list.length - 1 : idx);
    };

    /* ---------- keep canvas pixel size in sync with its CSS size ---------- */
    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.round(canvas.clientWidth * dpr);
      const h = Math.round(canvas.clientHeight * dpr);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      render();
    };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(canvas);

    /* ---------- smooth follow: ease `current` towards `target` ---------- */
    const tick = () => {
      const diff = state.target - state.current;
      if (Math.abs(diff) < 0.0004) {
        if (state.current !== state.target) {
          state.current = state.target;
          render();
        }
        return;
      }
      // frame-rate independent easing
      const k = 1 - Math.pow(1 - 0.14, gsap.ticker.deltaRatio());
      state.current += diff * k;
      render();
    };
    gsap.ticker.add(tick);

    /* ---------- ScrollTrigger: pins the section, only stores progress ---------- */
    const gctx = gsap.context(() => {
      ScrollTrigger.create({
        id,
        trigger: sectionRef.current,
        start: "top top",
        // Use the section's own CSS height (100svh) so pin length and layout always agree.
        end: () =>
          `+=${Math.round(sectionRef.current.offsetHeight * scrollLength)}`,
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        // Earlier sections must be calculated first (higher number = first).
        refreshPriority: -sectionOrder,
        onUpdate: (self) => {
          state.target = self.progress;
        },
      });
    }, sectionRef);

    /* ---------- silent background loading ---------- */
    const pump = () => {
      while (!cancelled && active < CONCURRENCY && next < order.length) {
        const i = order[next++];
        active++;
        const img = new Image();
        img.decoding = "async";
        images[i] = img;

        const settle = (ok) => {
          if (cancelled) return;
          active--;
          if (ok) {
            done++;
            render(); // show the best frame available right now
          } else {
            errors++;
          }
          if (done + errors === frameCount) {
            if (errors > 0) {
              console.warn(`[${id}] ${errors} frame(s) not found in ${frameDir}`);
            }
          } else {
            pump();
          }
        };

        img.onload = () => settle(true);
        img.onerror = () => settle(false); // a missing frame never blocks the rest
        img.src = frameSrc(i);
      }
    };

    // Start loading when the section is close to the viewport.
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          pump();
        }
      },
      { rootMargin: `${preloadMargin} 0px ${preloadMargin} 0px` }
    );
    io.observe(sectionRef.current);

    // Recalculate every pin position once fonts/images of the WHOLE page are in.
    // (Wrong positions here = sections overlapping each other.)
    const onWindowLoad = () => ScrollTrigger.refresh();
    if (document.readyState === "complete") {
      requestAnimationFrame(onWindowLoad);
    } else {
      window.addEventListener("load", onWindowLoad);
    }
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => !cancelled && ScrollTrigger.refresh());
    }

    return () => {
      cancelled = true;
      gsap.ticker.remove(tick);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("load", onWindowLoad);
      gctx.revert(); // kills the trigger and removes the pin-spacer cleanly
      images.forEach((img) => {
        if (img) { img.onload = null; img.onerror = null; }
      });
    };
  }, [id, frameDir, frameCount, ext, preloadMargin, scrollLength, sectionOrder]);

  return (
    <section className="collection" id={id} ref={sectionRef}>
      <canvas className="collection__canvas" ref={canvasRef} />
      <div className="collection__shade" />

      {/* heading */}
      <header className="collection__head">
        <span className="collection__eyebrow">{eyebrow}</span>
        <h2 className="collection__title">{title}</h2>
      </header>

      {/* chapters (all stacked in one grid cell, only the active one is visible) */}
      <div className="collection__chapters">
        {chapters.map((c, i) => (
          <article
            key={c.no}
            ref={(el) => (chapterEls.current[i] = el)}
            className="collection__chapter"
          >
            <span className="collection__no">{c.no}</span>
            <h3>{c.title}</h3>
            <p>{c.text}</p>
          </article>
        ))}
      </div>

      {/* progress rail */}
      <div className="collection__rail" aria-hidden="true">
        <span className="collection__count" ref={countRef}>
          {"01"}
          <small> / {String(chapters.length).padStart(2, "0")}</small>
        </span>
        <div className="collection__rail-track">
          <i ref={railRef} />
        </div>
        <span className="collection__scroll">Scroll</span>
      </div>
    </section>
  );
}
