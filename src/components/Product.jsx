import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Link } from "react-router-dom";
import "./Product.css";

gsap.registerPlugin(ScrollTrigger);


const products = [
  {
    number: "01",
    title: "Leather Accessories",
    description:
      "Premium leather hardware, decorative fittings, hooks and metal components crafted to elevate every leather creation.",
    image:
      "https://karmineleathercraft.com/cdn/shop/collections/JK1_5265_1.jpg?v=1623963709&width=3000",
    category: "Leather Collection",
    link: "/products/d-rings",
  },
  {
    number: "02",
    title: "Footwear Fittings",
    description:
      "Precision-engineered eyelets, lace hooks, rivets and footwear components designed for durability and refined detailing.",
    image:
      "https://s.alicdn.com/@sc04/kf/Hf2003aae5a9744a3bd55f0dbf57b49c5p/Boot-Eyelets-Lace-Hook-Shoe-Hardware-Accessories-Rivets-Loop-D-Ring-with-Metal-Accessories-Bootlace-Speed-Shoe-Hook-for-Hiking.jpg",
    category: "Footwear Collection",
    link: "/products/footwear-buckles",
  },
  {
    number: "03",
    title: "Belt Buckles",
    description:
      "Distinctive metal buckles with sophisticated finishes, combining functionality, strength and contemporary fashion.",
    image: "https://www.saimpex.co.in/assets/buckles-new-CPmF9g3a.png",
    category: "Buckle Collection",
    link: "/products/belt-buckles",
  },
  {
    number: "04",
    title: "Buttons",
    description:
      "Beautifully finished designer buttons that bring personality, elegance and individuality to every garment.",
    image:
      "https://i.etsystatic.com/38265407/r/il/399f22/6807414431/il_800x800.6807414431_1sc1.jpg",
    category: "Button Collection",
    link: "/products/metal-buttons",
  },
];

const STEP = 2; // timeline units per product (1 hold + 1 transition)

export default function Product() {
  const sectionRef = useRef(null);
  const tlRef = useRef(null);

  useLayoutEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = sectionRef.current;
    const q = gsap.utils.selector(root);
    const n = products.length;
    const total = (n - 1) * STEP + 1;

    const ctx = gsap.context(() => {
      const arches = q(".product-img");
      const imgs = q(".product-img img");
      const details = q(".product-detail");
      const items = q(".product-item");
      const strip = q(".product-count-strip");
      const badge = q(".product-badge-ring");
      const fill = q(".product-progress-fill");

      // Initial states
      gsap.set(details, { autoAlpha: 0, y: 30 });
      gsap.set(details[0], { autoAlpha: 1, y: 0 });
      gsap.set(arches.slice(1), { clipPath: "inset(100% 0% 0% 0%)" });
      gsap.set(imgs.slice(1), { scale: 1.3 });
      gsap.set(fill, { scaleX: 0, transformOrigin: "left center" });

      let last = 0;

      const tl = gsap.timeline({
        defaults: { ease: "power2.inOut" },
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: `+=${n * 90}%`,
          scrub: reduce ? true : 1,
          pin: true,
          anticipatePin: 1,
          onUpdate: () => {
            const t = tl.time();
            const idx = Math.min(
              n - 1,
              Math.max(0, Math.floor((t - 1.5) / STEP) + 1)
            );
            if (idx !== last) {
              last = idx;
              items.forEach((el, k) =>
                el.classList.toggle("is-active", k === idx)
              );
            }
          },
        },
      });

      for (let i = 1; i < n; i++) {
        const p = (i - 1) * STEP + 1;

        // Image i unveils from the bottom like a curtain, previous one drifts
        tl.to(arches[i], { clipPath: "inset(0% 0% 0% 0%)", duration: 1 }, p);
        tl.to(imgs[i], { scale: 1, duration: 1 }, p);
        tl.to(imgs[i - 1], { scale: 1.12, duration: 1 }, p);

        // Copy swaps
        tl.to(details[i - 1], { autoAlpha: 0, y: -30, duration: 0.5 }, p);
        tl.to(details[i], { autoAlpha: 1, y: 0, duration: 0.5 }, p + 0.5);

        // Rolling counter
        tl.to(strip, { yPercent: -(100 / n) * i, duration: 1 }, p);
      }

      // Hold on last product
      tl.to({}, { duration: 1 }, (n - 1) * STEP);

      // Progress thread
      tl.to(fill, { scaleX: 1, duration: total, ease: "none" }, 0);

      // Badge turns with scroll
      if (!reduce) {
        tl.to(badge, { rotation: 360, duration: total, ease: "none" }, 0);
      }

      tlRef.current = tl;
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Click on the index list jumps to that product
  const goTo = (i) => {
    const st = tlRef.current?.scrollTrigger;
    if (!st) return;
    const total = (products.length - 1) * STEP + 1;
    const y = st.start + (st.end - st.start) * ((i * STEP) / total);
    window.scrollTo({ top: y, behavior: "smooth" });
  };

  return (
    <section className="product-section" ref={sectionRef}>
      <div className="product-inner">
        {/* Left: heading, index, details */}
        <div className="product-left">
          <h2 className="product-heading">
             MAGRAA — Excellence in Every Element.
          </h2>

          <ul className="product-list">
            {products.map((p, i) => (
              <li key={p.number}>
                <button
                  type="button"
                  className={`product-item ${i === 0 ? "is-active" : ""}`}
                  onClick={() => goTo(i)}
                >
                  <span className="product-item-num">{p.number}</span>
                  <span className="product-item-title">{p.title}</span>
                </button>
              </li>
            ))}
          </ul>

          <div className="product-details">
            {products.map((p) => (
              <article className="product-detail" key={p.number}>
                <span className="product-tag">{p.category}</span>
                <p>{p.description}</p>
<Link className="product-link" to={p.link}>
  Explore collection
</Link>              </article>
            ))}
          </div>
        </div>

        {/* Right: arched image stack */}
        <div className="product-visual">
          <div className="product-arch">
            <div className="product-arch-frame" aria-hidden="true"></div>

            <div className="product-arch-clip">
              {products.map((p) => (
                <div className="product-img" key={p.number}>
                  <img src={p.image} alt={p.title} />
                </div>
              ))}
              <div className="product-arch-shade"></div>

              <div className="product-count" aria-hidden="true">
                <div className="product-count-window">
                  <div className="product-count-strip">
                    {products.map((p) => (
                      <span key={p.number}>{p.number}</span>
                    ))}
                  </div>
                </div>
                <em>/ 0{products.length}</em>
              </div>
            </div>

            <div className="product-badge" aria-hidden="true">
              <svg className="product-badge-ring" viewBox="0 0 200 200">
                <defs>
                  <path
                    id="product-badge-path"
                    d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0"
                  />
                </defs>
                <text>
                  <textPath
                    href="#product-badge-path"
                    textLength="485"
                    lengthAdjust="spacing"
                  >
                    Crafted with precision • Magraa • Crafted with precision •
                    Magraa •
                  </textPath>
                </text>
              </svg>
<span className="product-badge-m">
  <img src="/favicon.webp" alt="" aria-hidden="true" />
</span>            </div>
          </div>
        </div>

        {/* Footer thread */}
        <div className="product-footer">
          <div className="product-progress">
            <div className="product-progress-fill"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
