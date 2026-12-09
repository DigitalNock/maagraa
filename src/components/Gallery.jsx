import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Gallery.css";

gsap.registerPlugin(ScrollTrigger);

const galleryItems = [
  {
    id: "01",
    title: "Garment Accessories",
    category: "Garment",
    image: "images/gallery/1.webp",
  },
  {
    id: "02",
    title: "Leather Goods",
    category: "Leather",
    image: "images/gallery/2.webp",
  },
  {
    id: "03",
    title: "Belt Bukles",
    category: "Fashion",
    image: "images/gallery/3.webp",
  },
  {
    id: "04",
    title: "Footwear Fitting",
    category: "Footwear",
    image: "images/gallery/4.webp",
  },
  {
    id: "05",
    title: "Zipp pullers",
    category: "Craftsmanship",
    image: "images/gallery/5.webp",
  },
  {
    id: "06",
    title: "Polymer Buckles",
    category: "Collection",
    image: "images/gallery/6.webp",
  },
];

const Arrow = ({ dir = "right" }) => (
  <svg
    viewBox="0 0 24 24"
    width="22"
    height="22"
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

export default function Gallery() {
  const sectionRef = useRef(null);
  const closeBtnRef = useRef(null);
  const lastTriggerRef = useRef(null);
  const [open, setOpen] = useState(null); // index of item in lightbox, or null
  const total = galleryItems.length;

  /* ---------- Scroll + hover animation ---------- */
  useLayoutEffect(() => {
    const root = sectionRef.current;
    const q = gsap.utils.selector(root);

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Entrances (one clean reveal per photo)
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".gallery-heading-line", {
          yPercent: 110,
          duration: 1.1,
          stagger: 0.12,
          ease: "power4.out",
          scrollTrigger: { trigger: ".gallery-heading", start: "top 80%" },
        });

        gsap.from(".gallery-heading-side", {
          y: 30,
          opacity: 0,
          duration: 1,
          delay: 0.3,
          ease: "power3.out",
          scrollTrigger: { trigger: ".gallery-heading", start: "top 80%" },
        });

        q(".gallery-item").forEach((item) => {
          const media = item.querySelector(".gallery-media");
          const img = item.querySelector(".gallery-media img");
          const cap = item.querySelector(".gallery-caption");

          const trigger = { trigger: item, start: "top 86%" };

          gsap.from(media, {
            clipPath: "inset(100% 0% 0% 0%)",
            duration: 1.3,
            ease: "power4.inOut",
            scrollTrigger: trigger,
          });
          gsap.from(img, {
            scale: 1.35,
            duration: 1.8,
            ease: "power3.out",
            scrollTrigger: trigger,
          });
          gsap.from(cap, {
            y: 18,
            opacity: 0,
            duration: 0.8,
            delay: 0.5,
            ease: "power3.out",
            scrollTrigger: trigger,
          });

          // slow parallax inside the frame
          gsap.fromTo(
            img,
            { yPercent: -7 },
            {
              yPercent: 7,
              ease: "none",
              scrollTrigger: {
                trigger: item,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        });

        gsap.from(".gallery-footer-line", {
          scaleX: 0,
          transformOrigin: "left center",
          duration: 1.6,
          ease: "power3.inOut",
          scrollTrigger: { trigger: ".gallery-footer", start: "top 95%" },
        });
      });

      // Staggered drift: every other photo floats at a different speed
      mm.add(
        "(min-width: 861px) and (prefers-reduced-motion: no-preference)",
        () => {
          q(".gallery-item").forEach((item, i) => {
            gsap.fromTo(
              item,
              { y: i % 2 ? 50 : -20 },
              {
                y: i % 2 ? -50 : 20,
                ease: "none",
                scrollTrigger: {
                  trigger: item,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true,
                },
              }
            );
          });
        }
      );

      // "View" circle that follows the cursor (mouse devices only)
      mm.add("(hover: hover) and (pointer: fine)", () => {
        const cleanups = [];

        q(".gallery-item").forEach((item) => {
          const media = item.querySelector(".gallery-media");
          const view = item.querySelector(".gallery-view");

          gsap.set(view, { xPercent: -50, yPercent: -50, scale: 0, opacity: 0 });

          const xTo = gsap.quickTo(view, "x", { duration: 0.5, ease: "power3" });
          const yTo = gsap.quickTo(view, "y", { duration: 0.5, ease: "power3" });

          const move = (e) => {
            const r = media.getBoundingClientRect();
            xTo(e.clientX - r.left);
            yTo(e.clientY - r.top);
          };
          const enter = (e) => {
            const r = media.getBoundingClientRect();
            gsap.set(view, { x: e.clientX - r.left, y: e.clientY - r.top });
            gsap.to(view, { scale: 1, opacity: 1, duration: 0.45, ease: "power3.out" });
          };
          const leave = () =>
            gsap.to(view, { scale: 0, opacity: 0, duration: 0.3, ease: "power2.in" });

          media.addEventListener("mousemove", move);
          media.addEventListener("mouseenter", enter);
          media.addEventListener("mouseleave", leave);

          cleanups.push(() => {
            media.removeEventListener("mousemove", move);
            media.removeEventListener("mouseenter", enter);
            media.removeEventListener("mouseleave", leave);
          });
        });

        return () => cleanups.forEach((fn) => fn());
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  /* ---------- Lightbox ---------- */
  const close = useCallback(() => {
    setOpen(null);
    lastTriggerRef.current?.focus();
  }, []);

  const step = useCallback(
    (dir) => setOpen((i) => (i === null ? i : (i + dir + total) % total)),
    [total]
  );

  useEffect(() => {
    if (open === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, close, step]);

  const current = open === null ? null : galleryItems[open];

  return (
    <section className="gallery-section" id="gallery" ref={sectionRef}>
      <div className="gallery-wrap">
        {/* Heading */}
        <header className="gallery-heading">
          <div>
            <p className="gallery-kicker">Our Gallery</p>
            <h2>
              <span className="gallery-mask">
                <span className="gallery-heading-line">A World of Craftsmanship </span>
              </span>
              <span className="gallery-mask">
                <span className="gallery-heading-line">and creativity.</span>
              </span>
            </h2>
          </div>

          <p className="gallery-heading-side">
            Exploring materials, craftsmanship and the art of accessories, one
            detail at a time.
          </p>
        </header>

        {/* Mosaic */}
        <div className="gallery-grid">
          {galleryItems.map((item, i) => (
            <figure className={`gallery-item g${i + 1}`} key={item.id}>
              <button
                type="button"
                className="gallery-open"
                aria-label={`View ${item.title}`}
                onClick={(e) => {
                  lastTriggerRef.current = e.currentTarget;
                  setOpen(i);
                }}
              >
                <span className="gallery-media">
                  <span className="gallery-zoom">
                    <img src={item.image} alt={item.title} loading="lazy" />
                  </span>
                  <span className="gallery-view" aria-hidden="true">
                    View
                  </span>
                </span>
              </button>

              <figcaption className="gallery-caption">
                <span className="gallery-caption-num">{item.id}</span>
                <span className="gallery-caption-title">{item.title}</span>
                <span className="gallery-caption-cat">{item.category}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Footer */}
        <footer className="gallery-footer">
          <span>Creativity in every detail</span>
          <span className="gallery-footer-line" aria-hidden="true"></span>
          <span>{String(total).padStart(2, "0")} plates</span>
        </footer>
      </div>

      {/* Lightbox */}
      {current && (
        <div
          className="gallery-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          onClick={close}
        >
          <button
            type="button"
            ref={closeBtnRef}
            className="gallery-lb-btn gallery-lb-close"
            onClick={close}
            aria-label="Close"
          >
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <path
                d="M5 5l14 14M19 5L5 19"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                fill="none"
              />
            </svg>
          </button>

          <button
            type="button"
            className="gallery-lb-btn gallery-lb-prev"
            onClick={(e) => {
              e.stopPropagation();
              step(-1);
            }}
            aria-label="Previous"
          >
            <Arrow dir="left" />
          </button>

          <figure className="gallery-lb-figure" onClick={(e) => e.stopPropagation()}>
            <img key={current.id} src={current.image} alt={current.title} />
            <figcaption>
              <span className="gallery-lb-num">
                {current.id} / {String(total).padStart(2, "0")}
              </span>
              <span className="gallery-lb-title">{current.title}</span>
              <span className="gallery-lb-cat">{current.category}</span>
            </figcaption>
          </figure>

          <button
            type="button"
            className="gallery-lb-btn gallery-lb-next"
            onClick={(e) => {
              e.stopPropagation();
              step(1);
            }}
            aria-label="Next"
          >
            <Arrow dir="right" />
          </button>
        </div>
      )}
    </section>
  );
}
