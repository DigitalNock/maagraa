import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Testimonial.css";

gsap.registerPlugin(ScrollTrigger);

const reviews = [
  {
    id: "01",
    name: "Anjaneya",
    location: "Mandya",
    quote:
      "Really impressed by their work, their labor were professional in their work, They have very competitive pricing as well., Well really recommend them to Everyone",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1400&q=90",
    avatar:
      "/testimonial-icon.webp",
  },
  {
    id: "02",
    name: "Shankar",
    location: "Mysore",
    quote:
      "Extremely happy with the metal quality and professional skilled design's. They are through professionals and very quick and efficient.",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1400&q=90",
    avatar:
      "testimonial-icon.webp",
  },
  {
    id: "03",
    name: "Ganesh Moorthi",
    location: "Bangalore, India",
    quote:
      "Work was great fully executed with great design and it was completed on the scheduled time. The best service for all kind of Fashion Accessories. ",
    image:
      "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=1400&q=90",
    avatar:
      "testimonial-icon.webp",
  },
];

const Arrow = ({ dir = "right" }) => (
  <svg
    viewBox="0 0 24 24"
    width="20"
    height="20"
    aria-hidden="true"
    style={dir === "left" ? { transform: "scaleX(-1)" } : undefined}
  >
    <path
      d="M4 12h15M13 6l6 6-6 6"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const prefersReduced = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function Testimonial() {
  const sectionRef = useRef(null);
  const mediaRef = useRef(null);
  const imgRef = useRef(null);
  const contentRef = useRef(null);
  const tagRef = useRef(null);
  const animating = useRef(false);
  const firstRun = useRef(true);

  const [active, setActive] = useState(0);
  const current = reviews[active];
  const total = reviews.length;

  /* ---------- Entrance on scroll ---------- */
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".tg-heading-line", {
          yPercent: 110,
          duration: 1.1,
          stagger: 0.12,
          ease: "power4.out",
          scrollTrigger: { trigger: ".tg-heading", start: "top 80%" },
        });

        gsap.from(".tg-heading-side", {
          y: 30,
          opacity: 0,
          duration: 1,
          delay: 0.3,
          ease: "power3.out",
          scrollTrigger: { trigger: ".tg-heading", start: "top 80%" },
        });

        gsap
          .timeline({
            scrollTrigger: { trigger: ".tg-layout", start: "top 78%" },
          })
          .from(".tg-media", {
            clipPath: "inset(100% 0% 0% 0%)",
            duration: 1.3,
            ease: "power4.inOut",
          })
          .from(".tg-media img", { scale: 1.3, duration: 1.8, ease: "power3.out" }, "<")
          .from(
            ".tg-tag",
            { rotation: -22, duration: 2.4, ease: "elastic.out(1, 0.2)" },
            "-=0.9"
          )
          .from(
            ".tg-text > *",
            { y: 30, opacity: 0, stagger: 0.1, duration: 0.8, ease: "power3.out" },
            "-=2"
          )
          .from(
            ".tg-nav",
            { opacity: 0, y: 20, duration: 0.7, ease: "power3.out" },
            "-=1.2"
          );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  /* ---------- Animate IN after the review changes ---------- */
  useLayoutEffect(() => {
    if (firstRun.current) {
      firstRun.current = false;
      return;
    }
    if (prefersReduced()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        mediaRef.current,
        { clipPath: "inset(100% 0% 0% 0%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: 1.1, ease: "power4.inOut" }
      );
      gsap.fromTo(
        imgRef.current,
        { scale: 1.25 },
        { scale: 1, duration: 1.6, ease: "power3.out" }
      );
      gsap.fromTo(
        contentRef.current.children,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          delay: 0.25,
          ease: "power3.out",
        }
      );
      // the hang tag swings like it was just touched
      gsap.fromTo(
        tagRef.current,
        { rotation: -16 },
        { rotation: 0, duration: 2.4, delay: 0.3, ease: "elastic.out(1, 0.2)" }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [active]);

  /* ---------- Preload the other photos ---------- */
  useEffect(() => {
    reviews.forEach((r) => {
      const img = new Image();
      img.src = r.image;
    });
  }, []);

  /* ---------- Animate OUT, then swap ---------- */
  const goTo = (index) => {
    const next = (index + total) % total;
    if (next === active || animating.current) return;

    if (prefersReduced()) {
      setActive(next);
      return;
    }

    animating.current = true;

    gsap
      .timeline({
        onComplete: () => {
          setActive(next);
          animating.current = false;
        },
      })
      .to(
        contentRef.current.children,
        { y: -20, opacity: 0, stagger: 0.04, duration: 0.4, ease: "power2.in" },
        0
      )
      .to(
        mediaRef.current,
        { clipPath: "inset(0% 0% 100% 0%)", duration: 0.6, ease: "power3.in" },
        0
      );
  };

  return (
    <section className="tg-section" ref={sectionRef}>
      <div className="tg-wrap">
        {/* Heading */}
        <header className="tg-heading">
          <div>
            <p className="tg-kicker">The Magraa experience</p>
            <h2>
              <span className="tg-mask">
                <span className="tg-heading-line">What Our Clients</span>
              </span>
              <span className="tg-mask">
                <span className="tg-heading-line">Says About Us</span>
              </span>
            </h2>
          </div>
          <p className="tg-heading-side">
            The relationships we build and the experiences that define our
            commitment to excellence.
          </p>
        </header>

        {/* Review */}
        <div className="tg-layout">
          <div className="tg-figure">
            <div className="tg-media" ref={mediaRef}>
              <img ref={imgRef} src={current.image} alt="" />
            </div>

            {/* Swing tag, hung from a pin */}
            <div className="tg-tag" ref={tagRef} aria-hidden="true">
              <span className="tg-pin"></span>
              <span className="tg-thread"></span>
              <div className="tg-tag-body">
                <span className="tg-hole"></span>
                <span className="tg-tag-num">{current.id}</span>
                <span className="tg-tag-line"></span>
                <span className="tg-tag-loc">{current.location}</span>
                <span className="tg-tag-brand">Magraa</span>
              </div>
            </div>
          </div>

          <div className="tg-content">
            <p className="tg-label">What our clients say</p>

            <div
              className="tg-text"
              ref={contentRef}
              key={current.id}
              aria-live="polite"
            >
              <span className="tg-mark" aria-hidden="true">
                “
              </span>

              <blockquote>{current.quote}</blockquote>

              <div className="tg-author">
                <img src={current.avatar} alt="" />
                <div>
                  <strong>{current.name}</strong>
                  <span>{current.role}</span>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <div className="tg-nav">
              <div className="tg-steps">
                {reviews.map((r, i) => (
                  <button
                    key={r.id}
                    type="button"
                    className={`tg-step ${active === i ? "is-active" : ""}`}
                    onClick={() => goTo(i)}
                    aria-label={`Show review ${r.id} by ${r.name}`}
                    aria-current={active === i}
                  >
                    <span>{r.id}</span>
                    <i></i>
                  </button>
                ))}
              </div>

              <div className="tg-arrows">
                <button
                  type="button"
                  className="tg-arrow"
                  onClick={() => goTo(active - 1)}
                  aria-label="Previous review"
                >
                  <Arrow dir="left" />
                </button>
                <button
                  type="button"
                  className="tg-arrow"
                  onClick={() => goTo(active + 1)}
                  aria-label="Next review"
                >
                  <Arrow dir="right" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Brand strip */}
        <footer className="tg-footer">
          <span>Craftsmanship</span>
          <i aria-hidden="true"></i>
          <span>Commitment</span>
          <i aria-hidden="true"></i>
          <span>Excellence</span>
        </footer>
      </div>
    </section>
  );
}
