import { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Quality.css";

gsap.registerPlugin(ScrollTrigger);

// Mobile address-bar show/hide must NOT recalculate pins (causes jumps / overlap).
ScrollTrigger.config({ ignoreMobileResize: true });

/*
  Har card ka `link` App.jsx ke PRODUCT_ROUTES ke ek existing path par jaata hai
  (/products/<path>). Link badalna ho to sirf yahan `link` change karo.
  Image paths mein shuru ka "/" zaroori hai, taaki inner routes par images na toot'en.
*/
const products = [
  {
    number: "01",
    slug: "footwear-fittings",
    link: "/products/footwear-buckles",
    title: "Footwear Fittings",
    category: "Footwear",
    description:
      "Eyelets, lace hooks, buckles and ornaments built to last, adding durable detail and a refined finish to every pair.",
    image: "/images/product/footwear-fitting.webp",
  },
  {
    number: "02",
    slug: "leather-goods-fittings",
    link: "/products/adjuster-buckle",
    title: "Leather Goods Fittings",
    category: "Leather",
    description:
      "D-rings, hooks, loops and clasps for bags, wallets and belts, giving leather pieces structure, strength and polish.",
    image: "/images/product/leather-good-fitting.webp",
  },
  {
    number: "03",
    slug: "belt-buckles",
    link: "/products/belt-buckles",
    title: "Belt Buckles",
    category: "Belt Buckles",
    description:
      "Distinctive buckles in zinc and brass with rich electroplated finishes, combining strong build with contemporary style.",
    image: "/images/product/belt-bukles.webp",
  },
  {
    number: "04",
    slug: "metal-fittings",
    link: "/products/adjuster-buckle-metal-fittings",
    title: "Metal Fittings",
    category: "Metal Fittings",
    description:
      "Precision-cast metal trims and fasteners in zinc and brass, finished to match the colour and character of your garment.",
    image: "/images/product/metal-fitting.webp",
  },
  {
    number: "05",
    slug: "logo-plates-and-badges",
    link: "/products/badges-enamel-plates",
    title: "Logo Plates and Badges",
    category: "Logo Plates",
    description:
      "Custom logo plates, badges and tags that carry your brand identity into every leather and footwear product.",
    image: "/images/product/logo-plate-wedge.webp",
  },
  {
    number: "06",
    slug: "rivets-and-studs",
    link: "/products/rivets-and-studs",
    title: "Rivets and Studs",
    category: "Rivets and Studs",
    description:
      "Strong rivets and decorative studs that reinforce construction and add a sharp, premium edge to every design.",
    image: "/images/product/rivet-studs.webp",
  },
  {
    number: "07",
    slug: "zipper-pullers",
    link: "/products/plain-design-pullers-metal",
    title: "Zipper Pullers",
    category: "Zipper Pullers",
    description:
      "Elegant zipper pullers with a smooth, comfortable grip and a flawless finish, made to match your zip and style.",
    image: "/images/product/zipper-puller.webp",
  },
  {
    number: "08",
    slug: "buttons",
    link: "/products/metal-buttons",
    title: "Buttons",
    category: "Buttons",
    description:
      "Metal and polymer buttons in plated, solid-colour and imitation-wood finishes that bring personality to every garment.",
    image: "/images/product/button.webp",
  },
];
const pad = (v) => String(v).padStart(2, "0");

export default function Quality() {
  const sectionRef = useRef(null);
  const pinRef = useRef(null);
  const headRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const fillRef = useRef(null);
  const counterRef = useRef(null);
  const watermarkRef = useRef(null);

  useLayoutEffect(() => {
    const root = sectionRef.current;
    const q = gsap.utils.selector(root);
    const n = products.length;
    let cancelled = false;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      /* ==========================================
         ALL SCREENS: pinned horizontal scroll
         (same flow on desktop + mobile)
      ========================================== */
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // switch layout to "pinned, exactly one screen tall" BEFORE measuring
        root.classList.add("is-horizontal");

        const viewport = viewportRef.current;
        const track = trackRef.current;
        const fill = fillRef.current;
        const cards = q(".pd-card");
        const ambients = q(".pd-ambient");

        gsap.set(fill, { scaleX: 0, transformOrigin: "left center" });

        const getDist = () =>
          Math.max(0, track.scrollWidth - viewport.clientWidth);

        const tween = gsap.to(track, {
          x: () => -getDist(),
          ease: "none",
        });

        let last = -1;

        const update = (progress) => {
          gsap.set(fill, { scaleX: progress });

          if (watermarkRef.current)
            gsap.set(watermarkRef.current, { xPercent: -progress * 28 });

          const idx = Math.min(n - 1, Math.round(progress * (n - 1)));
          if (idx === last) return;
          last = idx;

          cards.forEach((c, i) => c.classList.toggle("is-active", i === idx));
          ambients.forEach((a, i) => a.classList.toggle("is-on", i === idx));
          if (counterRef.current) counterRef.current.textContent = pad(idx + 1);
        };

        ScrollTrigger.create({
          trigger: pinRef.current,
          start: "top top",
          end: () => "+=" + getDist(),
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          scrub: 0.8,
          animation: tween,
          invalidateOnRefresh: true,
          snap: {
            snapTo: 1 / (n - 1),
            duration: { min: 0.2, max: 0.6 },
            delay: 0.08,
            ease: "power2.inOut",
            inertia: false,
          },
          onUpdate: (self) => update(self.progress),
        });

        update(0);

        /* card reveal as each one enters (cards stay visible if this never fires) */
        cards.forEach((card, i) => {
          if (i === 0) return; // first card is already on screen
          const inner = card.querySelector(".pd-card-in");
          gsap.from(inner, {
            opacity: 0,
            y: 40,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              containerAnimation: tween,
              start: "left 100%",
              toggleActions: "play none none none",
            },
          });
        });

        return () => {
          root.classList.remove("is-horizontal");
          cards.forEach((c) => c.classList.remove("is-active"));
          gsap.set(track, { clearProps: "transform" });
        };
      });

      /* ==========================================
         HEADING entrance
      ========================================== */
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const head = headRef.current;
        gsap
          .timeline({
            scrollTrigger: { trigger: head, start: "top 90%", once: true },
          })
          .from(head.querySelector(".pd-mask h2"), {
            yPercent: 108,
            duration: 1.1,
            ease: "power4.out",
          })
          .from(
            head.querySelectorAll(".pd-kicker, .pd-lead"),
            { opacity: 0, y: 20, stagger: 0.12, duration: 0.8, ease: "power3.out" },
            "-=0.8"
          );
      });
    }, sectionRef);

    /* Re-measure once fonts / images are ready */
    const refresh = () => !cancelled && ScrollTrigger.refresh();
    if (document.readyState === "complete") requestAnimationFrame(refresh);
    else window.addEventListener("load", refresh);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(refresh);

    return () => {
      cancelled = true;
      window.removeEventListener("load", refresh);
      ctx.revert();
    };
  }, []);

  return (
    <section className="pd-section" id="products" ref={sectionRef}>
      <div className="pd-pin" ref={pinRef}>
        <div className="pd-bg" aria-hidden="true">
          {products.map((p, i) => (
            <div
              key={p.number}
              className={"pd-ambient" + (i === 0 ? " is-on" : "")}
              style={{ backgroundImage: `url(${p.image})` }}
            />
          ))}
          <div className="pd-bg-veil"></div>
          <span className="pd-watermark" ref={watermarkRef}>
            Collection
          </span>
        </div>

        <header className="pd-head" ref={headRef}>
          <div className="pd-head-copy">
            <p className="pd-kicker">Our collection</p>
            <div className="pd-mask">
              <h2>
                Our Featured <em>Products</em>
              </h2>
            </div>
          </div>

          <p className="pd-lead">
            Eight signature ranges across garments, leather goods and footwear,
            made with precision and finished with character.
          </p>
        </header>

        <div className="pd-viewport" ref={viewportRef}>
          <div className="pd-track" ref={trackRef}>
            {products.map((p, i) => (
              <article
                className={"pd-card" + (i === 0 ? " is-active" : "")}
                key={p.number}
              >
                <div className="pd-card-in">
                  <span className="pd-zoom">
                    <img
                      src={p.image}
                      alt={p.title}
                      loading="eager"
                      decoding="async"
                      referrerPolicy="no-referrer"
                    />
                  </span>

                  <div className="pd-shade"></div>

                  <span className="pd-num">{p.number}</span>
                  <span className="pd-cat">{p.category}</span>

                  <div className="pd-copy">
                    <h3>{p.title}</h3>
                    <div className="pd-more">
                      <p>{p.description}</p>
                    </div>
                    <Link className="pd-link" to={p.link}>
                      <span>View More</span>
                      <i aria-hidden="true"></i>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="pd-footer">
          <span className="pd-hint">Scroll to explore</span>

          <div className="pd-progress" aria-hidden="true">
            <div className="pd-progress-fill" ref={fillRef}></div>
          </div>

          <div className="pd-counter" aria-hidden="true">
            <span className="pd-count-now" ref={counterRef}>
              01
            </span>
            <span className="pd-count-total">/ {pad(products.length)}</span>
          </div>

          <Link className="pd-all" to="/products/footwear-buckles">
            View all products
          </Link>
        </div>
      </div>
    </section>
  );
}
