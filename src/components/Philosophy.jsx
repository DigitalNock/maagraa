import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Philosophy.css";

gsap.registerPlugin(ScrollTrigger);

const philosophyData = [
  {
    number: "01",
    title: "Design Excellence",
    description:
      "Thoughtfully designed fashion accessories that add character and distinction.",
    image: "/images/philosophy/design.jpg",
  },
  {
    number: "02",
    title: "Material Innovation",
    description:
      "Premium materials selected for lasting style, strength and durability.",
    image: "/images/philosophy/material.jpg",
  },
  {
    number: "03",
    title: "Precision Craftsmanship",
    description:
      "Uncompromising attention to quality and precision in every detail.",
    image: "/images/philosophy/craftsmanship.jpg",
  },
  {
    number: "04",
    title: "Global Vision",
    description:
      "Fashion-forward accessories for garments, leather goods and footwear.",
    image: "/images/philosophy/global.jpg",
  },
];

export default function Philosophy() {
  const sectionRef = useRef(null);
  const [active, setActive] = useState(0);

  useLayoutEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    // gsap.context scope = sectionRef, isliye andar ke class selectors
    // sirf is section ke elements ko hi target karenge.
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current, // ".phil-section" string ki jagah ref
          start: "top 70%",
          once: true,
        },
      });

      tl.from(".phil-heading-item", {
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.12,
        ease: "power3.out",
      })
        .from(
          ".phil-stitch-line",
          { scaleX: 0, duration: 1.2, ease: "power2.inOut" },
          "<0.2"
        )
        .from(
          ".phil-panel",
          {
            clipPath: "inset(100% 0% 0% 0%)",
            duration: 1.2,
            stagger: 0.14,
            ease: "power4.inOut",
          },
          "-=0.8"
        )
        .from(
          ".phil-panel img",
          { scale: 1.35, duration: 1.8, stagger: 0.14, ease: "power2.out" },
          "<"
        );
    }, sectionRef);

    // Route change ke baad layout settle hone par positions dobara calculate
    const t = setTimeout(() => ScrollTrigger.refresh(), 300);

    return () => {
      clearTimeout(t);
      ctx.revert();
    };
  }, []);

  return (
    <section className="phil-section" ref={sectionRef}>
      <div className="phil-container">
        {/* Heading */}
        <header className="phil-heading">
          <p className="phil-eyebrow phil-heading-item">The Magraa approach</p>

          <h2 className="phil-title-main phil-heading-item">
            Where Every Detail Defines Excellence.
          </h2>

          <div className="phil-side phil-heading-item">
            <p>
              We believe every detail matters. From thoughtful design to
              precision craftsmanship, we create fashion accessories that bring
              character, quality and distinction to every creation.
            </p>
            <ul className="phil-keywords">
              <li>Design</li>
              <li>Innovation</li>
              <li>Quality</li>
              <li>Craftsmanship</li>
            </ul>
          </div>
        </header>

        {/* Stitch line */}
        <div className="phil-stitch" aria-hidden="true">
          <div className="phil-stitch-line"></div>
        </div>

        {/* Expanding panels */}
        <div className="phil-grid" role="list">
          {philosophyData.map((item, i) => (
            <article
              key={item.number}
              role="listitem"
              tabIndex={0}
              className={`phil-panel ${active === i ? "is-active" : ""}`}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
              aria-label={item.title}
            >
              <img src={item.image} alt={item.title} loading="lazy" />
              <div className="phil-shade"></div>

              <span className="phil-num">{item.number}</span>

              {/* Collapsed state: vertical label */}
              <span className="phil-rail">{item.title}</span>

              {/* Expanded state */}
              <div className="phil-body">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>

        {/* Footer */}
        <footer className="phil-footer">
          <span>Magraa — the art of details</span>
          <span>Crafted for creativity</span>
        </footer>
      </div>
    </section>
  );
}
