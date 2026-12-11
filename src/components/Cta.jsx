import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Cta.css";

gsap.registerPlugin(ScrollTrigger);

const defaultVisual = {
  main: {
    src: "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=1000&q=80",
    alt: "Fashion collection and accessories",
  },
  small: {
    src: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=600&q=80",
    alt: "Garments and craftsmanship details",
  },
  categories: ["Garments", "Leather Goods", "Footwear"],
};

const defaultShowcase = [
  {
    label: "Garment Accessories",
    alt: "Garment accessories and fabric details",
    src: "/garment-accessories.webp",
  },
  {
    label: "Leather Goods",
    alt: "Premium leather goods",
    src: "/leather-goods.webp",
  },
  {
    label: "Footwear",
    alt: "Footwear collection",
    src: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=80",
  },
  {
    label: "Fashion Details",
    alt: "Fashion details and craftsmanship",
    src: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80",
  },
];

const headingLines = [
  "MAGRAA – Crafting",
  "Excellence in Fashion",
  "Accessories for Garments,",
  "Leather Goods & Footwear.",
];

/**
 * Props (all optional):
 *  id        section id (default "cta")
 *  visual    { main, small, categories }
 *  showcase  [{ label, alt, src }]
 *  ctaHref   button link (default "#footer-contact")
 */
export default function CTASection({
  id = "cta",
  visual = defaultVisual,
  showcase = defaultShowcase,
  ctaHref = "#footer-contact",
}) {
  const rootRef = useRef(null);

  useLayoutEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return undefined; // animation skip: sab kuch seedha final state me dikhega

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      });

      tl.from(".cta-eyebrow", {
        y: 25,
        opacity: 0,
        duration: 0.7,
      })
        .from(
          ".cta-heading-line",
          {
            yPercent: 110,
            duration: 1,
            stagger: 0.15,
            ease: "power4.out",
          },
          "-=0.3"
        )
        .from(
          ".cta-visual-main",
          {
            clipPath: "inset(100% 0% 0% 0%)",
            duration: 1.2,
            ease: "power4.inOut",
          },
          "-=0.8"
        )
        .from(
          ".cta-visual-main img",
          { scale: 1.3, duration: 1.6, ease: "power3.out" },
          "<"
        )
        .from(
          ".cta-visual-small",
          {
            scale: 0,
            opacity: 0,
            duration: 0.8,
            ease: "back.out(1.7)",
          },
          "-=0.9"
        )
        .from(
          ".cta-visual-chip",
          {
            y: 30,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
          },
          "-=0.5"
        );

      // glass card halka sa tairta rahe
      gsap.to(".cta-chip-inner", {
        y: -10,
        duration: 2.6,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="cta" id={id} ref={rootRef}>
      {/* CTA SECTION */}
      <div className="cta-section">
        <div className="cta-left">
          <span className="cta-eyebrow">
            <i></i>
            LET'S CREATE SOMETHING TOGETHER
          </span>

          <h2 className="cta-heading">
            {headingLines.map((line) => (
              <span className="cta-mask" key={line}>
                <span className="cta-heading-line">{line}</span>
              </span>
            ))}
          </h2>

          <p className="cta-text">
            From concept to creation, let's bring your next fashion accessory
            collection to life.
          </p>

          <a href={ctaHref} className="cta-button">
            <span>START A PROJECT</span>
            <span className="cta-button-arrow">↗</span>
          </a>
        </div>

        <div className="cta-visual">
          <div className="cta-visual-main">
            <img src={visual.main.src} alt={visual.main.alt} loading="lazy" />
          </div>

          <div className="cta-visual-small">
            <img src={visual.small.src} alt={visual.small.alt} loading="lazy" />
          </div>

          <div className="cta-visual-chip">
            <div className="cta-chip-inner">
              <span className="cta-chip-label">Fashion Accessories</span>
              <ul>
                {visual.categories.map((c, i) => (
                  <li key={c}>
                    <i>0{i + 1}</i>
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* SHOWCASE STRIP */}
      <div className="cta-showcase">
        {showcase.map((item, i) => (
          <figure className="cta-showcase-item" key={item.label}>
            <img src={item.src} alt={item.alt} loading="lazy" />
            <figcaption>
              <span>0{i + 1}</span>
              {item.label}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
