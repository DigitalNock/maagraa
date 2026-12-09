import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Quality.css";

gsap.registerPlugin(ScrollTrigger);

/* Images: replace with your own photos from /public/products/ for the final build. */
const products = [
  {
    number: "01",
    title: "Designer Buttons",
    category: "Garment",
    description:
      "Beautifully finished buttons that bring personality, elegance and individuality to every garment.",
    image:
      "https://i.etsystatic.com/38265407/r/il/399f22/6807414431/il_800x800.6807414431_1sc1.jpg",
  },
  {
    number: "02",
    title: "Zippers & Fasteners",
    category: "Garment",
    description:
      "Smooth, durable zippers and fasteners engineered for strength and a flawless finish.",
    image:
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1000&q=80",
  },
  {
    number: "03",
    title: "Labels & Trims",
    category: "Garment",
    description:
      "Decorative labels and trims that carry your brand identity into every detail.",
    image:
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1000&q=80",
  },
  {
    number: "04",
    title: "Belt Buckles",
    category: "Leather",
    description:
      "Distinctive metal buckles with sophisticated finishes, combining strength and contemporary style.",
    image: "https://www.saimpex.co.in/assets/buckles-new-CPmF9g3a.png",
  },
  {
    number: "05",
    title: "D-Rings & Hooks",
    category: "Leather",
    description:
      "Precision-made D-rings, hooks and loops that give leather creations structure and polish.",
    image:
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1000&q=80",
  },
  {
    number: "06",
    title: "Studs & Metal Fittings",
    category: "Leather",
    description:
      "Premium hardware, decorative fittings and studs crafted to elevate every leather piece.",
    image:
      "https://karmineleathercraft.com/cdn/shop/collections/JK1_5265_1.jpg?v=1623963709&width=1400",
  },
  {
    number: "07",
    title: "Eyelets & Lace Hooks",
    category: "Footwear",
    description:
      "Engineered eyelets, lace hooks and rivets designed for durability and refined detailing.",
    image:
      "https://s.alicdn.com/@sc04/kf/Hf2003aae5a9744a3bd55f0dbf57b49c5p/Boot-Eyelets-Lace-Hook-Shoe-Hardware-Accessories-Rivets-Loop-D-Ring-with-Metal-Accessories-Bootlace-Speed-Shoe-Hook-for-Hiking.jpg",
  },
  {
    number: "08",
    title: "Shoe Ornaments",
    category: "Footwear",
    description:
      "Stylish ornaments and buckles that give every pair its own character and finish.",
    image:
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=1000&q=80",
  },
];

const pad = (v) => String(v).padStart(2, "0");

export default function Quality() {
  const sectionRef = useRef(null);
  const pinRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const fillRef = useRef(null);
  const counterRef = useRef(null);
  const watermarkRef = useRef(null);

  useLayoutEffect(() => {
    const root = sectionRef.current;
    const q = gsap.utils.selector(root);
    const n = products.length;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      /* ==========================================
         DESKTOP: pinned horizontal scroll
         each card lands on the left, then the next
      ========================================== */
      mm.add(
        "(min-width: 861px) and (prefers-reduced-motion: no-preference)",
        () => {
          root.classList.add("is-horizontal");

          const viewport = viewportRef.current;
          const track = trackRef.current;
          const fill = fillRef.current;
          const cards = q(".pd-card");
          const ambients = q(".pd-ambient");

          gsap.set(fill, { scaleX: 0, transformOrigin: "left center" });

          const getDist = () =>
            Math.max(0, track.scrollWidth - viewport.clientWidth);

          const tween = gsap.to(track, { x: () => -getDist(), ease: "none" });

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
            scrub: 1,
            animation: tween,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            snap: {
              snapTo: 1 / (n - 1),
              duration: { min: 0.25, max: 0.7 },
              delay: 0.06,
              ease: "power2.inOut",
            },
            onUpdate: (self) => update(self.progress),
          });

          update(0);

          /* card reveal as each one enters */
          cards.forEach((card) => {
            const inner = card.querySelector(".pd-card-in");
            gsap.from(inner, {
              clipPath: "inset(100% 0% 0% 0%)",
              duration: 1.1,
              ease: "power4.inOut",
              scrollTrigger: {
                trigger: card,
                containerAnimation: tween,
                start: "left 98%",
                toggleActions: "play none none reverse",
              },
            });
          });

          return () => {
            root.classList.remove("is-horizontal");
            cards.forEach((c) => c.classList.remove("is-active"));
          };
        }
      );

      /* ==========================================
         MOBILE: native swipe + reveal
      ========================================== */
      mm.add(
        "(max-width: 860px) and (prefers-reduced-motion: no-preference)",
        () => {
          gsap.from(q(".pd-card"), {
            y: 36,
            opacity: 0,
            stagger: 0.1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: { trigger: viewportRef.current, start: "top 88%" },
          });
        }
      );

      /* ==========================================
         HEADING: one orchestrated entrance
      ========================================== */
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({
            scrollTrigger: { trigger: ".pd-head", start: "top 88%" },
          })
          .from(".pd-mask h2", {
            yPercent: 108,
            duration: 1.2,
            ease: "power4.out",
          })
          .from(
            ".pd-kicker, .pd-lead",
            { opacity: 0, y: 20, stagger: 0.12, duration: 0.8, ease: "power3.out" },
            "-=0.8"
          );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="pd-section" id="products" ref={sectionRef}>
      <div className="pd-pin" ref={pinRef}>
        {/* ambient background: blurred image of the active product */}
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

        <header className="pd-head">
          <div className="pd-head-copy">
            <p className="pd-kicker">Our collection</p>
            <div className="pd-mask">
              <h2>
                Designed to define <em>every detail.</em>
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
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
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
                    <a className="pd-link" href="#contact">
                      <span>Enquire now</span>
                      <i aria-hidden="true"></i>
                    </a>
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

          <a className="pd-all" href="/products">
            View all products
          </a>
        </div>
      </div>
    </section>
  );
}
