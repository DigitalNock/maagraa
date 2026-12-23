import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import "./Preloader.css";

/*
  MAGRAA PRODUCT PRELOADER — "Product Showcase Medallion"
  Light studio look. Magraa ke asli product categories ek ke baad ek
  line-art se draw hoke chrome / brass metal ban jaate hain.

  1. Pehle logo aata hai (blur → sharp).
  2. Phir ek gol medallion banta hai: ring draw hoti hai, 6 dots aate hain.
  3. Loading ke saath ring bharti hai aur 6 products baari-baari aate hain:
     Belt Buckle → D Ring → Button → Rivet → Zip Puller → Key Holder.
     Har product pehle outline se draw hota hai, phir metal se bhar jaata hai.
  4. 100% par product ki jagah blue ✓ seal banta hai, shine + ripples, "Welcome".
  5. Silver / cyan / navy layers sweep hoke page khol deti hain.

  Zaroori: public folder me /logo.png
*/

const NAMES = ["Belt Buckles", "D Rings", "Metal Buttons", "Rivets & Studs", "Zip Pullers", "Key Holders"];

// ring par 6 dots (har product ke liye ek)
const RING_R = 88;
const DOTS = NAMES.map((_, i) => {
  const a = ((-90 + i * 60) * Math.PI) / 180;
  return [RING_R * Math.cos(a), RING_R * Math.sin(a)];
});

export default function Preloader({ onComplete }) {
  const root = useRef(null);
  const stage = useRef(null);
  const prog = useRef(null);
  const medal = useRef(null);
  const shine = useRef(null);
  const pct = useRef(null);
  const name = useRef(null);
  const layerA = useRef(null);
  const layerB = useRef(null);
  const layerC = useRef(null);
  const done = useRef(onComplete);

  done.current = onComplete;

  useLayoutEffect(() => {
    document.body.style.overflow = "hidden";

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const state = { p: 0 };
    let cur = -1;
    let ins = [];
    let outs = [];
    let dotsOn = [];

    const draw = (p) => {
      prog.current.style.strokeDashoffset = (1 - p).toFixed(4);
      pct.current.textContent = `${Math.round(p * 100)}%`;

      const idx = Math.min(NAMES.length - 1, Math.floor(p * NAMES.length));
      if (idx !== cur && ins[idx]) {
        if (cur >= 0) {
          ins[cur].pause();
          outs[cur].restart();
        }
        cur = idx;
        ins[idx].restart();
        dotsOn[idx].play();
      }
    };

    draw(0);

    const ctx = gsap.context(() => {
      const layers = [layerA.current, layerB.current, layerC.current];
      const items = gsap.utils.toArray(".pre__item");
      const dots = gsap.utils.toArray(".pre__dot");

      /* ---- starting states ---- */
      gsap.set(layers, { yPercent: 100 });
      gsap.set(".pre__scene, .pre__meter", { autoAlpha: 0 });
      gsap.set(shine.current, { x: -130, opacity: 0 });
      dots.forEach((d, i) => gsap.set(d, { x: DOTS[i][0], y: DOTS[i][1] }));

      /* ---- har product: outline draw → metal fill ---- */
      ins = items.map((item, i) => {
        const shapes = item.querySelectorAll(".pre__shape");
        return gsap
          .timeline({ paused: true })
          .add(() => {
            name.current.textContent = NAMES[i];
          }, 0)
          .set(item, { autoAlpha: 1 }, 0)
          .fromTo(item, { scale: 0.82 }, { scale: 1, duration: 0.5, ease: "back.out(2)" }, 0)
          .fromTo(
            shapes,
            { strokeDashoffset: 1 },
            { strokeDashoffset: 0, duration: 0.5, ease: "power2.out", stagger: 0.05 },
            0
          )
          .fromTo(
            shapes,
            { fillOpacity: 0 },
            { fillOpacity: 1, duration: 0.35, ease: "power1.out", stagger: 0.05 },
            0.3
          )
          .fromTo(name.current, { y: 8, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3 }, 0);
      });

      outs = items.map((item) =>
        gsap
          .timeline({ paused: true })
          .to(item, { autoAlpha: 0, scale: 0.85, duration: 0.22, ease: "power1.in" })
      );

      dotsOn = dots.map((d) =>
        gsap
          .timeline({ paused: true })
          .to(d, { fill: "#1a6bff", scale: 1.5, duration: 0.3, ease: "back.out(3)" })
      );

      const tl = gsap.timeline();

      /* 1 — logo pehle */
      tl.from(".pre__logo", {
        opacity: 0,
        scale: 0.84,
        y: 22,
        filter: "blur(14px)",
        duration: 1.3,
        ease: "power3.out",
      })
        .from(".pre__glow", { opacity: 0, scale: 0.7, duration: 1.6, ease: "power2.out" }, "<")
        .from(
          ".pre__top > *, .pre__bottom > *",
          { opacity: 0, y: 10, stagger: 0.08, duration: 0.7, ease: "power3.out" },
          "-=0.8"
        )

        /* 2 — medallion banta hai */
        .set(".pre__scene, .pre__meter", { autoAlpha: 1 }, "+=0.2")
        .from(".pre__disc", { scale: 0.6, opacity: 0, duration: 0.8, ease: "back.out(1.6)" })
        .fromTo(
          ".pre__ringbg",
          { strokeDashoffset: 1 },
          { strokeDashoffset: 0, duration: 0.9, ease: "power2.inOut" },
          "<0.1"
        )
        .from(".pre__dot", { scale: 0, opacity: 0, duration: 0.4, stagger: 0.07, ease: "back.out(3)" }, "-=0.4")
        .from(".pre__meter", { opacity: 0, y: 10, duration: 0.5, ease: "power2.out" }, "-=0.4")

        /* 3 — ring bharti hai, products aate hain */
        .to(state, {
          p: 1,
          duration: 5.4,
          ease: "none",
          onUpdate: () => draw(state.p),
        })

        /* 4 — ✓ seal, shine, ripples, Welcome */
        .add(() => {
          if (cur >= 0) {
            ins[cur].pause();
            outs[cur].restart();
          }
          pct.current.textContent = "100%";
          name.current.textContent = "Welcome";
        })
        .fromTo(name.current, { y: 8, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3 }, "<")
        .fromTo(
          ".pre__check",
          { strokeDashoffset: 1 },
          { strokeDashoffset: 0, duration: 0.5, ease: "power2.out" },
          "<0.15"
        )
        .to(medal.current, { scale: 1.06, duration: 0.12, ease: "power2.out" })
        .to(medal.current, { scale: 1, duration: 0.9, ease: "elastic.out(1, 0.4)" })
        .fromTo(
          shine.current,
          { x: -130, opacity: 1 },
          { x: 130, duration: 0.8, ease: "power2.inOut" },
          "<"
        )
        .set(shine.current, { opacity: 0 })
        .fromTo(
          ".pre__rpl",
          { scale: 1, opacity: 0.8 },
          { scale: 1.7, opacity: 0, duration: 1.1, stagger: 0.18, ease: "power2.out" },
          "<-0.8"
        )
        .to(".pre__glow", { scale: 1.2, opacity: 1, duration: 0.8, ease: "power2.out" }, "<")
        .to(".pre__logo", { scale: 1.05, duration: 0.9, ease: "power2.out" }, "<")

        .to(
          ".pre__scene, .pre__meter, .pre__top, .pre__bottom",
          { opacity: 0, y: -10, duration: 0.6, ease: "power2.in" },
          "+=0.5"
        )

        /* 5 — sweep */
        .to(
          layers,
          { yPercent: 0, duration: 1.05, ease: "power3.inOut", stagger: 0.12 },
          "+=0.1"
        )
        .set(stage.current, { display: "none" })
        .add(() => {
          done.current?.();
        })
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

  /* chhota helper: har shape pathLength=1 ke saath, taaki draw easy ho */
  const S = { className: "pre__shape", pathLength: "1" };

  return (
    <div className="pre" ref={root} role="status" aria-label="Loading">
      <div className="pre__stage" ref={stage}>
        <span className="pre__glow" aria-hidden="true" />

        <header className="pre__top">
          <span>Accessories with Passion</span>
          <span>Bengaluru, India</span>
        </header>

        <main className="pre__main">
          <img className="pre__logo" src="/preloader.png" alt="MAGRAA Fashion Accessories" />

          <svg className="pre__scene" viewBox="-110 -110 220 220" aria-hidden="true">
            <defs>
              <linearGradient id="preChrome" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#ffffff" />
                <stop offset="0.35" stopColor="#b9c4d3" />
                <stop offset="0.6" stopColor="#f1f5fa" />
                <stop offset="1" stopColor="#7c8ba1" />
              </linearGradient>
              <linearGradient id="preBrass" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#fff3c4" />
                <stop offset="0.35" stopColor="#d9a441" />
                <stop offset="0.6" stopColor="#f6dc8a" />
                <stop offset="1" stopColor="#9a6a1c" />
              </linearGradient>
              <radialGradient id="preDisc" cx="0.5" cy="0.35" r="0.75">
                <stop offset="0" stopColor="#ffffff" />
                <stop offset="1" stopColor="#e1e8f2" />
              </radialGradient>
              <clipPath id="preDiscClip">
                <circle r="76" />
              </clipPath>
            </defs>

            <g ref={medal}>
              <circle className="pre__disc" r="76" fill="url(#preDisc)" />
              <circle r="70" fill="none" stroke="rgba(11,27,58,.07)" strokeWidth="1" />

              {/* ring: track + progress (12 baje se shuru) */}
              <circle
                className="pre__ringbg"
                r={RING_R}
                pathLength="1"
                transform="rotate(-90)"
              />
              <circle
                className="pre__prog"
                ref={prog}
                r={RING_R}
                pathLength="1"
                transform="rotate(-90)"
              />

              {DOTS.map((_, i) => (
                <circle className="pre__dot" key={i} r="4" />
              ))}

              {/* ---- 1. Belt buckle ---- */}
              <g className="pre__item">
                <path
                  {...S}
                  fillRule="evenodd"
                  fill="url(#preChrome)"
                  d="M-26 -32H26a8 8 0 0 1 8 8V24a8 8 0 0 1-8 8H-26a8 8 0 0 1-8-8V-24a8 8 0 0 1 8-8Z M-20 -22H20a4 4 0 0 1 4 4V18a4 4 0 0 1-4 4H-20a4 4 0 0 1-4-4V-18a4 4 0 0 1 4-4Z"
                />
                <rect {...S} x="-27" y="-3" width="43" height="6" rx="3" fill="url(#preBrass)" />
              </g>

              {/* ---- 2. D ring ---- */}
              <g className="pre__item">
                <path
                  {...S}
                  fillRule="evenodd"
                  fill="url(#preBrass)"
                  d="M-26 -32H0A32 32 0 0 1 0 32H-26Z M-14 -20H0A20 20 0 0 1 0 20H-14Z"
                />
              </g>

              {/* ---- 3. Metal button ---- */}
              <g className="pre__item">
                <circle {...S} r="32" fill="url(#preChrome)" />
                <circle {...S} r="22" fill="none" />
                <circle {...S} cx="-7" cy="-7" r="3.5" fill="#0b1b3a" />
                <circle {...S} cx="7" cy="-7" r="3.5" fill="#0b1b3a" />
                <circle {...S} cx="-7" cy="7" r="3.5" fill="#0b1b3a" />
                <circle {...S} cx="7" cy="7" r="3.5" fill="#0b1b3a" />
              </g>

              {/* ---- 4. Rivet / stud ---- */}
              <g className="pre__item">
                <rect {...S} x="-7" y="15" width="14" height="14" rx="3" fill="url(#preBrass)" />
                <rect {...S} x="-34" y="6" width="68" height="9" rx="4.5" fill="url(#preBrass)" />
                <path {...S} d="M-26 6A26 26 0 0 1 26 6Z" fill="url(#preBrass)" />
              </g>

              {/* ---- 5. Zip puller ---- */}
              <g className="pre__item">
                <rect {...S} x="-5" y="-17" width="10" height="8" rx="2" fill="url(#preChrome)" />
                <rect {...S} x="-14" y="-38" width="28" height="22" rx="6" fill="url(#preChrome)" />
                <path
                  {...S}
                  fillRule="evenodd"
                  fill="url(#preChrome)"
                  d="M-16 4a12 12 0 0 1 12-12H4a12 12 0 0 1 12 12V26a12 12 0 0 1-12 12H-4a12 12 0 0 1-12-12Z M-6 20a6 6 0 1 0 12 0a6 6 0 1 0-12 0Z"
                />
              </g>

              {/* ---- 6. Key holder ---- */}
              <g className="pre__item">
                <rect {...S} x="-13" y="-38" width="26" height="22" rx="7" fill="url(#preBrass)" />
                <circle {...S} cx="0" cy="-27" r="4" fill="#0b1b3a" />
                <path
                  {...S}
                  fillRule="evenodd"
                  fill="url(#preBrass)"
                  d="M-26 12a26 26 0 1 0 52 0a26 26 0 1 0-52 0Z M-18 12a18 18 0 1 0 36 0a18 18 0 1 0-36 0Z"
                />
              </g>

              {/* ---- 100% seal ---- */}
              <path className="pre__check" pathLength="1" d="M-26 2L-8 20L28 -18" />

              {/* shine (sirf disc ke andar) */}
              <g clipPath="url(#preDiscClip)">
                <polygon ref={shine} className="pre__shine" points="-16,-90 10,-90 30,90 4,90" />
              </g>
            </g>

            <circle className="pre__rpl" r={RING_R} />
            <circle className="pre__rpl" r={RING_R} />
          </svg>

          <div className="pre__meter">
            <span className="pre__pct" ref={pct} />
            <span className="pre__name" ref={name} />
          </div>
        </main>

        <footer className="pre__bottom">
          <p className="pre__copy">
            Magraa Fashions Pvt. Ltd.
            <em>© 2026</em>
          </p>
        </footer>
      </div>

      <div className="pre__layer pre__layer--a" ref={layerA} aria-hidden="true" />
      <div className="pre__layer pre__layer--b" ref={layerB} aria-hidden="true" />
      <div className="pre__layer pre__layer--c" ref={layerC} aria-hidden="true" />
    </div>
  );
}
