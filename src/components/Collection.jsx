import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Collection.css";

gsap.registerPlugin(ScrollTrigger);

/* Default chapters (frame numbers, same as your original). Used only if you
   don't pass a `chapters` prop. */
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

/**
 * Props (all optional):
 *  id            unique id per section, e.g. "collection-1"
 *  frameDir      folder inside /public, e.g. "/sequence1"
 *  frameCount    number of frames in that folder
 *  ext           file extension: "webp" | "jpg" | "png"
 *  chapters      [{ from, to, no, title, text }]  from/to = FRAME numbers
 *  eyebrow/title heading text
 *  preloadMargin how early (before the section scrolls in) frames start loading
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
  preloadMargin = "400%",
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

  const [loaded, setLoaded] = useState(0);
  const [ready, setReady] = useState(false);
  const [missing, setMissing] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx2d = canvas.getContext("2d");
    const images = new Array(frameCount);
    const state = { frame: 0 };
    let cancelled = false;
    let done = 0;
    let errors = 0;
    let active = 0;
    let next = 0;
    let activeChapter = -1;

    setLoaded(0);
    setMissing(0);
    setReady(false);

    const frameSrc = (i) =>
      `${frameDir}/frame_${String(i + 1).padStart(4, "0")}.${ext}`;

    /* ---------- draw one frame (cover-fit); falls back to nearest loaded ---------- */
    const draw = (value) => {
      let i = Math.min(frameCount - 1, Math.max(0, Math.round(value)));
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
      const scale = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
      const w = img.naturalWidth * scale;
      const h = img.naturalHeight * scale;
      ctx2d.drawImage(img, (cw - w) / 2, (ch - h) / 2, w, h);
    };

    /* ---------- keep canvas pixel size in sync with its CSS size ---------- */
    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.round(canvas.clientWidth * dpr);
      const h = Math.round(canvas.clientHeight * dpr);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      draw(state.frame);
    };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(canvas);

    /* ---------- chapters / counter (direct DOM, no re-render per scroll tick) ---------- */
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
    setChapter(0);

    /* ---------- ScrollTrigger is created immediately (before loading) so every
         section's pin-spacer exists in the right order ---------- */
    const gctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          id,
          trigger: sectionRef.current,
          start: "top top",
          end: "+=450%",
          pin: true,
          pinSpacing: true,
          scrub: 0.5,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (railRef.current) {
              railRef.current.style.transform = `scaleY(${self.progress})`;
            }
            const f = self.progress * (frameCount - 1);
            const list = chaptersRef.current;
            const idx = list.findIndex((c) => f >= c.from && f < c.to);
            setChapter(idx === -1 ? list.length - 1 : idx);
          },
        },
      });

      tl.to(
        state,
        {
          frame: frameCount - 1,
          ease: "none",
          duration: 1,
          onUpdate: () => draw(state.frame),
        },
        0
      );

      tl.fromTo(canvas, { scale: 1 }, { scale: 1.08, ease: "none", duration: 1 }, 0);
    }, sectionRef);

    /* ---------- frame loading ---------- */
    const finish = () => {
      if (cancelled) return;
      setReady(true);
      draw(state.frame);
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    };

    // Loads frames through a small queue so several sequences on one page
    // don't all open hundreds of connections at once (this was the cause of
    // only the first few sequences working).
    const pump = () => {
      while (!cancelled && active < CONCURRENCY && next < frameCount) {
        const i = next++;
        active++;
        const img = new Image();
        img.decoding = "async";
        images[i] = img;

        const settle = (ok) => {
          if (cancelled) return;
          active--;
          if (ok) {
            done++;
            setLoaded(done);
            if (i === 0) draw(0);
          } else {
            errors++;
            setMissing(errors);
          }
          if (done + errors === frameCount) finish();
          else pump();
        };

        img.onload = () => settle(true);
        img.onerror = () => settle(false); // a missing frame never blocks the loader
        img.src = frameSrc(i);
      }
    };

    // Start loading only when the section is close to the viewport.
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

    // Recalculate positions once all images/fonts on the page are in.
    const onWindowLoad = () => ScrollTrigger.refresh();
    if (document.readyState === "complete") onWindowLoad();
    else window.addEventListener("load", onWindowLoad);

    return () => {
      cancelled = true;
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("load", onWindowLoad);
      gctx.revert();
      images.forEach((img) => {
        if (img) { img.onload = null; img.onerror = null; }
      });
    };
  }, [id, frameDir, frameCount, ext, preloadMargin]);

  const pct = Math.round((loaded / frameCount) * 100);

  return (
    <section className="collection" id={id} ref={sectionRef}>
      <canvas className="collection__canvas" ref={canvasRef} />
      <div className="collection__shade" />

      {/* loader */}
      <div className={`collection__loader ${ready ? "is-done" : ""}`}>
        <span className="collection__loader-label">Preparing the collection</span>
        <div className="collection__loader-bar">
          <i style={{ transform: `scaleX(${pct / 100})` }} />
        </div>
        <span className="collection__loader-pct">
          {pct}%
          {missing > 0 ? ` — ${missing} frame(s) not found in ${frameDir}` : ""}
        </span>
      </div>

      {/* heading */}
      <header className="collection__head">
        <span className="collection__eyebrow">{eyebrow}</span>
        <h2 className="collection__title">{title}</h2>
      </header>

      {/* chapters */}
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
