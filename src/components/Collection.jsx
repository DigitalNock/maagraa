
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Collection.css";

gsap.registerPlugin(ScrollTrigger);

// Mobile resize handling
ScrollTrigger.config({
  ignoreMobileResize: true,
});

// Default chapters
const DEFAULT_CHAPTERS = [
  {
    from: 0,
    to: 22,
    no: "01",
    title: "Where it begins",
    text: "A spark of gold across fine silk — every MAGRAA piece starts with a thought.",
  },
  {
    from: 22,
    to: 62,
    no: "02",
    title: "Trims & Details",
    text: "Zippers, woven labels and buttons, finished to the last detail.",
  },
  {
    from: 62,
    to: 104,
    no: "03",
    title: "Precision Hardware",
    text: "Buckles, D-rings, hooks and studs engineered for strength and shine.",
  },
  {
    from: 104,
    to: 134,
    no: "04",
    title: "Coming Together",
    text: "Each component finds its place, crafted to elevate the product.",
  },
  {
    from: 134,
    to: 150,
    no: "05",
    title: "The Finished Piece",
    text: "More than accessories — a mark of identity.",
  },
];

const isLoaded = (img) =>
  img && img.complete && img.naturalWidth > 0;

const CONCURRENCY = 6;
const ZOOM = 0.07;

// Frame loading order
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
    for (let i = 0; i < n; i += step) {
      add(i);
    }
  });

  return order;
};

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

  const chaptersRef = useRef(chapters);
  chaptersRef.current = chapters;

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;

    if (!section || !canvas || frameCount <= 0) return;

    const ctx2d = canvas.getContext("2d", {
      alpha: false,
    });

    if (!ctx2d) return;

    const images = new Array(frameCount);
    const frameOrder = buildOrder(frameCount);

    const state = {
      target: 0,
      current: 0,
    };

    let cancelled = false;
    let done = 0;
    let errors = 0;
    let active = 0;
    let next = 0;
    let activeChapter = -1;

    let refreshFrame = null;

    const frameSrc = (i) =>
      `${frameDir}/frame_${String(i + 1).padStart(4, "0")}.${ext}`;

    // Draw canvas frame
    const draw = (frame, zoom) => {
      let i = Math.min(
        frameCount - 1,
        Math.max(0, Math.round(frame))
      );

      if (!isLoaded(images[i])) {
        let found = -1;

        for (let d = 1; d < frameCount; d++) {
          if (isLoaded(images[i - d])) {
            found = i - d;
            break;
          }

          if (isLoaded(images[i + d])) {
            found = i + d;
            break;
          }
        }

        if (found === -1) return;

        i = found;
      }

      const img = images[i];

      const cw = canvas.width;
      const ch = canvas.height;

      if (!cw || !ch) return;

      const scale =
        Math.max(
          cw / img.naturalWidth,
          ch / img.naturalHeight
        ) * zoom;

      const w = img.naturalWidth * scale;
      const h = img.naturalHeight * scale;

      ctx2d.drawImage(
        img,
        (cw - w) / 2,
        (ch - h) / 2,
        w,
        h
      );
    };

    // Update active chapter
    const setChapter = (idx) => {
      if (idx === activeChapter) return;

      activeChapter = idx;

      chapterEls.current.forEach((el, n) => {
        if (el) {
          el.classList.toggle("is-active", n === idx);
        }
      });

      if (countRef.current) {
        const countText = countRef.current.firstChild;

        if (countText) {
          countText.textContent = String(idx + 1).padStart(2, "0");
        }
      }
    };

    // Render current progress
    const render = () => {
      if (cancelled) return;

      const p = state.current;
      const frame = p * (frameCount - 1);

      draw(frame, 1 + ZOOM * p);

      if (railRef.current) {
        railRef.current.style.transform = `scaleY(${p})`;
      }

      const list = chaptersRef.current;

      const idx = list.findIndex(
        (c) => frame >= c.from && frame < c.to
      );

      setChapter(idx === -1 ? list.length - 1 : idx);
    };

    // Canvas resize
    const size = () => {
      if (cancelled) return;

      const dpr = Math.min(
        window.devicePixelRatio || 1,
        1.5
      );

      const w = Math.round(canvas.clientWidth * dpr);
      const h = Math.round(canvas.clientHeight * dpr);

      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }

      render();
    };

    size();

    // Resize observer
    const ro = new ResizeObserver(size);
    ro.observe(canvas);

    // Smooth animation
    const tick = () => {
      if (cancelled) return;

      const diff = state.target - state.current;

      if (Math.abs(diff) < 0.0004) {
        if (state.current !== state.target) {
          state.current = state.target;
          render();
        }

        return;
      }

      const k =
        1 - Math.pow(1 - 0.14, gsap.ticker.deltaRatio());

      state.current += diff * k;

      render();
    };

    gsap.ticker.add(tick);

    // GSAP ScrollTrigger
    const gctx = gsap.context(() => {
      ScrollTrigger.create({
        id: `${id}-scroll-trigger`,
        trigger: section,
        start: "top top",

        end: () =>
          `+=${Math.round(section.offsetHeight * scrollLength)}`,

        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        refreshPriority: -sectionOrder,

        onUpdate: (self) => {
          state.target = self.progress;
        },
      });
    }, section);

    // Background image loading
    const pump = () => {
      if (cancelled) return;

      while (
        !cancelled &&
        active < CONCURRENCY &&
        next < frameOrder.length
      ) {
        const i = frameOrder[next++];

        active++;

        const img = new Image();

        img.decoding = "async";
        images[i] = img;

        const settle = (ok) => {
          if (cancelled) return;

          active--;

          if (ok) {
            done++;
            render();
          } else {
            errors++;
          }

          if (done + errors === frameCount) {
            if (errors > 0) {
              console.warn(
                `[${id}] ${errors} frame(s) not found in ${frameDir}`
              );
            }
          } else {
            pump();
          }
        };

        img.onload = () => settle(true);
        img.onerror = () => settle(false);

        img.src = frameSrc(i);
      }
    };

    // Start loading near viewport
    const io = new IntersectionObserver(
      (entries) => {
        if (
          !cancelled &&
          entries.some((entry) => entry.isIntersecting)
        ) {
          io.disconnect();
          pump();
        }
      },
      {
        rootMargin: `${preloadMargin} 0px ${preloadMargin} 0px`,
      }
    );

    io.observe(section);

    // Refresh ScrollTrigger after page load
    const onWindowLoad = () => {
      if (!cancelled) {
        ScrollTrigger.refresh();
      }
    };

    if (document.readyState === "complete") {
      refreshFrame = requestAnimationFrame(onWindowLoad);
    } else {
      window.addEventListener("load", onWindowLoad);
    }

    // Refresh after fonts load
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) {
          ScrollTrigger.refresh();
        }
      });
    }

    // Cleanup
    return () => {
      cancelled = true;

      // Stop pending callbacks
      if (refreshFrame !== null) {
        cancelAnimationFrame(refreshFrame);
      }

      window.removeEventListener("load", onWindowLoad);

      // Stop observers
      io.disconnect();
      ro.disconnect();

      // Stop GSAP ticker
      gsap.ticker.remove(tick);

      // Revert GSAP animations and pinned DOM
      gctx.revert();

      // Clear image events
      images.forEach((img) => {
        if (img) {
          img.onload = null;
          img.onerror = null;
        }
      });

      // Clear chapter references
      chapterEls.current = [];
    };
  }, [
    id,
    frameDir,
    frameCount,
    ext,
    preloadMargin,
    scrollLength,
    sectionOrder,
  ]);

  return (
    <section
      className="collection"
      id={id}
      ref={sectionRef}
    >
      <canvas
        className="collection__canvas"
        ref={canvasRef}
      />

      <div className="collection__shade" />

      {/* Heading */}
      <header className="collection__head">
        <span className="collection__eyebrow">
          {eyebrow}
        </span>

        <h2 className="collection__title">
          {title}
        </h2>
      </header>

      {/* Chapters */}
      <div className="collection__chapters">
        {chapters.map((c, i) => (
          <article
            key={c.no}
            ref={(el) => {
              chapterEls.current[i] = el;
            }}
            className="collection__chapter"
          >
            <span className="collection__no">
              {c.no}
            </span>

            <h3>{c.title}</h3>

            <p>{c.text}</p>
          </article>
        ))}
      </div>

      {/* Progress rail */}
      <div
        className="collection__rail"
        aria-hidden="true"
      >
        <span
          className="collection__count"
          ref={countRef}
        >
          {"01"}
          <small>
            {" / "}
            {String(chapters.length).padStart(2, "0")}
          </small>
        </span>

        <div className="collection__rail-track">
          <i ref={railRef} />
        </div>

        <span className="collection__scroll">
          Scroll
        </span>
      </div>
    </section>
  );
}
