import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import "./Preloader.css";

/*
  BUTTON STITCH PRELOADER
  A gold button is sewn on with thread: the X stitch is drawn through its
  four holes while a running-stitch ring fills around it. When it reaches
  100%, the screen opens from the centre like a round button hole.
*/
export default function Preloader({ onComplete }) {
  const root = useRef(null);
  const bg = useRef(null);
  const iris = useRef(null);
  const stage = useRef(null);
  const float = useRef(null);
  const btn = useRef(null);
  const ring = useRef(null);
  const counter = useRef(null);
  const t1a = useRef(null);
  const t1b = useRef(null);
  const t2a = useRef(null);
  const t2b = useRef(null);
  const done = useRef(onComplete);

  done.current = onComplete;

  useLayoutEffect(() => {
    document.body.style.overflow = "hidden";

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const state = { p: 0, r: 0 };

    /* progress: first stitch 0-50%, second stitch 50-100% */
    const draw = (p) => {
      const a = Math.min(1, p / 0.5);
      const b = Math.max(0, (p - 0.5) / 0.5);
      t1a.current.style.strokeDashoffset = String(1 - a);
      t1b.current.style.strokeDashoffset = String(1 - a);
      t2a.current.style.strokeDashoffset = String(1 - b);
      t2b.current.style.strokeDashoffset = String(1 - b);
      ring.current.style.setProperty("--a", (p * 360).toFixed(1) + "deg");
      if (counter.current) {
        counter.current.textContent = Math.round(p * 100)
          .toString()
          .padStart(2, "0");
      }
    };

    /* size of the round opening */
    const setHole = (r) => {
      bg.current.style.setProperty("--r", r.toFixed(1) + "px");
      iris.current.style.width = r * 2 + "px";
      iris.current.style.height = r * 2 + "px";
    };

    draw(0);
    setHole(0);

    const ctx = gsap.context(() => {
      /* gentle idle float */
      gsap.to(float.current, {
        y: -8,
        rotation: 1.5,
        duration: 2.4,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
      });

      const tl = gsap.timeline();

      tl.from(btn.current, {
        scale: 0.55,
        rotation: -140,
        opacity: 0,
        duration: 1.3,
        ease: "back.out(1.4)",
      })
        .from(
          ".pre__ring-wrap .pre__ring",
          { opacity: 0, duration: 0.9, ease: "power2.out" },
          "-=0.9"
        )
        .from(
          ".pre__logo-top, .pre__info, .pre__foot",
          { opacity: 0, y: 18, stagger: 0.12, duration: 0.8, ease: "power3.out" },
          "-=0.8"
        )
        /* sewing */
        .to(
          state,
          {
            p: 1,
            duration: 3.4,
            ease: "power1.inOut",
            onUpdate: () => draw(state.p),
          },
          "+=0.1"
        )
        /* tied off */
        .to(btn.current, { scale: 1.07, duration: 0.25, ease: "power2.out" })
        .to(btn.current, { scale: 1, duration: 0.5, ease: "elastic.out(1, 0.5)" })
        /* content leaves, screen opens like a button hole */
        .to(
          stage.current,
          { scale: 1.18, opacity: 0, duration: 0.7, ease: "power2.in" },
          "+=0.3"
        )
        .set(iris.current, { opacity: 1 }, "<0.1")
        .to(
          state,
          {
            r: () => Math.hypot(window.innerWidth, window.innerHeight) / 2 + 80,
            duration: 1.4,
            ease: "power3.inOut",
            onUpdate: () => setHole(state.r),
          },
          "<"
        )
        .to(iris.current, { opacity: 0, duration: 0.4 }, "-=0.45")
        .add(() => {
          done.current?.();
        }, "-=1.0")
        .set(root.current, { display: "none" })
        .add(() => {
          document.body.style.overflow = "";
        });

      if (reduce) tl.timeScale(3);
    }, root);

    return () => {
      ctx.revert();
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <div className="pre" ref={root} role="status" aria-label="Loading">
      <div className="pre__bg" ref={bg} aria-hidden="true">
        <span className="pre__ripple" />
        <span className="pre__ripple" />
        <span className="pre__ripple" />
      </div>

      <div className="pre__iris" ref={iris} aria-hidden="true" />

      <div className="pre__stage" ref={stage}>
        <div className="pre__logo-top">
          <img src="/logo.png" alt="MAGRAA Fashion Accessories" />
        </div>

        <div className="pre__center">
          <div className="pre__ring-wrap">
            {/* running stitch ring: faint track + gold progress */}
            <svg className="pre__ring pre__ring--track" viewBox="0 0 200 200" aria-hidden="true">
              <circle cx="100" cy="100" r="94" />
            </svg>
            <svg
              className="pre__ring pre__ring--prog"
              ref={ring}
              viewBox="0 0 200 200"
              aria-hidden="true"
            >
              <circle cx="100" cy="100" r="94" />
            </svg>

            <div className="pre__float" ref={float}>
              <div className="pre__button" ref={btn}>
                <span className="pre__hole pre__hole--1" />
                <span className="pre__hole pre__hole--2" />
                <span className="pre__hole pre__hole--3" />
                <span className="pre__hole pre__hole--4" />

                {/* X stitch through the four holes */}
                <svg className="pre__thread" viewBox="0 0 100 100" aria-hidden="true">
                  <path ref={t1a} pathLength="1" d="M36.1 33.9 L66.1 63.9" />
                  <path ref={t1b} pathLength="1" d="M33.9 36.1 L63.9 66.1" />
                  <path ref={t2a} pathLength="1" d="M66.1 36.1 L36.1 66.1" />
                  <path ref={t2b} pathLength="1" d="M63.9 33.9 L33.9 63.9" />
                </svg>
              </div>
            </div>
          </div>

          <div className="pre__info">
            <div className="pre__count">
              <span ref={counter}>00</span>
              <small>%</small>
            </div>
            <p>Magraa Fashions Private Limited</p>
          </div>
        </div>

        <p className="pre__foot">Magraa © 2026</p>
      </div>
    </div>
  );
}
