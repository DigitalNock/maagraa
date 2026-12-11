import { useLayoutEffect, useMemo, useRef } from "react";
import gsap from "gsap";
import "./Preloader.css";

/*
  MAGRAA LIQUID ORB PRELOADER
  A chrome-rim glass orb (like the ring in the logo) fills with glossy blue
  liquid as the site loads. At 100% it dissolves into the real logo, then
  three curved layers (silver, cyan, deep blue) sweep over the screen and lift
  away like a wave.
  Needs /logo.png in the public folder.
*/
const BUBBLES = 9;

/* one long sine wave, 3 periods wide so it can slide seamlessly */
const wave = (amp, period, width) => {
  let d = "M 0 0";
  for (let x = 0; x <= width; x += 8) {
    d += ` L ${x} ${(amp * Math.sin((x / period) * Math.PI * 2)).toFixed(2)}`;
  }
  return d + ` L ${width} 700 L 0 700 Z`;
};
const WAVE_FRONT = wave(11, 400, 1200);
const WAVE_BACK = wave(8, 400, 1200);

const WORD = "MAGRAA".split("");

export default function Preloader({ onComplete }) {
  const root = useRef(null);
  const stage = useRef(null);
  const level = useRef(null);
  const waveF = useRef(null);
  const waveB = useRef(null);
  const counter = useRef(null);
  const layerA = useRef(null);
  const layerB = useRef(null);
  const layerC = useRef(null);
  const done = useRef(onComplete);

  done.current = onComplete;

  const bubbles = useMemo(
    () =>
      Array.from({ length: BUBBLES }).map(() => ({
        cx: 50 + Math.random() * 300,
        cy: 90 + Math.random() * 230,
        r: 2 + Math.random() * 5,
        delay: Math.random() * 3,
        dur: 2.2 + Math.random() * 2.4,
      })),
    []
  );

  useLayoutEffect(() => {
    document.body.style.overflow = "hidden";

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const state = { p: 0 };

    const draw = (p) => {
      level.current.setAttribute("transform", `translate(0 ${(430 - p * 460).toFixed(1)})`);
      counter.current.textContent = Math.round(p * 100)
        .toString()
        .padStart(2, "0");
    };

    draw(0);

    const ctx = gsap.context(() => {
      const layers = [layerA.current, layerB.current, layerC.current];
      gsap.set(layers, { yPercent: 100 });

      /* ambient motion */
      gsap.fromTo(
        waveF.current,
        { x: 0 },
        { x: -400, duration: 3.2, repeat: -1, ease: "none" }
      );
      gsap.fromTo(
        waveB.current,
        { x: -400 },
        { x: 0, duration: 4.6, repeat: -1, ease: "none" }
      );

      const tl = gsap.timeline();

      /* intro */
      tl.from(".pre__glow", { opacity: 0, scale: 0.8, duration: 1.4, ease: "power2.out" })
        .from(
          ".pre__rim",
          { scale: 0.55, opacity: 0, rotation: -90, duration: 1.4, ease: "back.out(1.4)" },
          "-=1"
        )
        .from(
          ".pre__orbit",
          { opacity: 0, scale: 0.85, duration: 1.2, ease: "power2.out" },
          "<0.2"
        )
        .from(
          ".pre__shadow",
          { opacity: 0, scaleX: 0.4, duration: 1.1, ease: "power2.out" },
          "<"
        )
        .from(
          ".pre__ch i",
          { yPercent: 115, duration: 0.9, stagger: 0.07, ease: "power4.out" },
          "-=0.8"
        )
        .from(
          ".pre__sub, .pre__top > *, .pre__count, .pre__copy",
          { opacity: 0, y: 14, stagger: 0.08, duration: 0.8, ease: "power3.out" },
          "-=0.8"
        )
        /* filling */
        .to(
          state,
          {
            p: 1,
            duration: 3.8,
            ease: "power1.inOut",
            onUpdate: () => draw(state.p),
          },
          "+=0.05"
        )
        /* full: pulse + ripples */
        .to(".pre__rim", { scale: 1.06, duration: 0.3, ease: "power2.out" })
        .to(".pre__rim", { scale: 1, duration: 0.8, ease: "elastic.out(1, 0.45)" })
        .fromTo(
          ".pre__ripple",
          { scale: 1, opacity: 0.8 },
          { scale: 2.3, opacity: 0, duration: 1.2, stagger: 0.18, ease: "power2.out" },
          "<-1"
        )
        /* orb dissolves into the real logo */
        .to(
          ".pre__main, .pre__count, .pre__copy, .pre__top",
          { opacity: 0, scale: 0.94, duration: 0.7, ease: "power2.in" },
          "+=0.15"
        )
        .fromTo(
          ".pre__reveal",
          { opacity: 0, scale: 0.92 },
          { opacity: 1, scale: 1, duration: 1, ease: "power3.out" },
          "-=0.25"
        )
        /* wave sweeps over the screen */
        .to(
          layers,
          { yPercent: 0, duration: 1.05, ease: "power3.inOut", stagger: 0.12 },
          "+=0.7"
        )
        .set(stage.current, { display: "none" })
        .add(() => {
          done.current?.();
        })
        /* ...and lifts away to show the site */
        .to(
          [layerC.current, layerB.current, layerA.current],
          { yPercent: -100, duration: 1.15, ease: "power3.inOut", stagger: 0.12 },
          "+=0.15"
        )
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
      <div className="pre__stage" ref={stage}>
        <span className="pre__glow" aria-hidden="true" />

        <header className="pre__top">
          <span>Accessories with Passion</span>
          <span>Bengaluru, India</span>
        </header>

        <div className="pre__main">
          <div className="pre__orb">
            <span className="pre__orbit" aria-hidden="true" />
            <span className="pre__ripple" aria-hidden="true" />
            <span className="pre__ripple" aria-hidden="true" />
            <span className="pre__shadow" aria-hidden="true" />

            <div className="pre__rim">
              <div className="pre__glass">
                <svg className="pre__liquid" viewBox="0 0 400 400" aria-hidden="true">
                  <defs>
                    <linearGradient id="preLiqFront" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" stopColor="#35bfff" />
                      <stop offset="0.45" stopColor="#0a84d8" />
                      <stop offset="1" stopColor="#0b4fa0" />
                    </linearGradient>
                    <linearGradient id="preLiqBack" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" stopColor="#8fdcff" />
                      <stop offset="1" stopColor="#27b4ff" />
                    </linearGradient>
                  </defs>

                  <g ref={level}>
                    <path ref={waveB} d={WAVE_BACK} fill="url(#preLiqBack)" opacity="0.65" />
                    <path ref={waveF} d={WAVE_FRONT} fill="url(#preLiqFront)" />
                    {bubbles.map((b, i) => (
                      <circle
                        key={i}
                        className="pre__bub"
                        cx={b.cx}
                        cy={b.cy}
                        r={b.r}
                        style={{ animationDelay: b.delay + "s", animationDuration: b.dur + "s" }}
                      />
                    ))}
                  </g>
                </svg>
                <span className="pre__gloss" aria-hidden="true" />
              </div>
            </div>
          </div>

          <h1 className="pre__word" aria-label="MAGRAA">
            {WORD.map((c, i) => (
              <span className="pre__ch" key={i} aria-hidden="true">
                <i>{c}</i>
              </span>
            ))}
          </h1>
          <p className="pre__sub">Accessories with Passion</p>
        </div>

        <img className="pre__reveal" src="/logo.png" alt="MAGRAA Fashion Accessories" />

        <footer className="pre__bottom">
          <div className="pre__count">
            <span ref={counter}>00</span>
            <small>%</small>
          </div>
          <p className="pre__copy">
            Magraa Fashions Pvt. Ltd.
            <em>© 2026</em>
          </p>
        </footer>
      </div>

      {/* sweep layers */}
      <div className="pre__layer pre__layer--a" ref={layerA} aria-hidden="true" />
      <div className="pre__layer pre__layer--b" ref={layerB} aria-hidden="true" />
      <div className="pre__layer pre__layer--c" ref={layerC} aria-hidden="true" />
    </div>
  );
}