import { useState } from "react";
import { ArrowRight } from "lucide-react";
import "./Hero.css";

/* slide background colours now follow the MAGRAA logo: deep blue, royal navy, graphite black */

const SLIDES = [
  {
    name: "Garment Accessories",
    color: "#071a30",
    image: "/garment.jpg",
    title: "Elevating fashion through exceptional details.",
    text:
      "Discover premium buttons, jeans buttons, zipper pullers, stoppers, blazer pins and decorative garment accessories crafted for modern fashion.",
  },
  {
    name: "Leather Accessories",
    color: "#0a2542",
    image:
      "https://a.1stdibscdn.com/dolce-gabbana-dark-brown-leather-d-ring-flap-hobo-for-sale-picture-8/v_13101/1562080731751/luxury_women_dolcegabbana_used_handbags_p195417_008_master.jpg?width=768",
    title: "Precision hardware. Timeless sophistication.",
    text:
      "Explore stylish buckles, metal fittings, hooks, rings and functional accessories designed to enhance leather goods and premium fashion creations.",
  },
  {
    name: "Footwear Accessories",
    color: "#0c1118",
    image: "/shooes.jpg",
    title: "The perfect finishing touch to every creation.",
    text:
      "Quality eyelets, buckles, decorative fittings and footwear accessories that combine durability, functionality and contemporary design.",
  },
];

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const slide = SLIDES[index];
  const next = () => setIndex((i) => (i + 1) % SLIDES.length);

  return (
    <section id="home" className="hero" style={{ backgroundColor: slide.color }}>
      <div className="hero__copy" key={index}>
        <h1>{slide.title}</h1>
        <p>{slide.text}</p>
        <a href="#contact" className="hero__btn">
          Contact Us <ArrowRight size={18} aria-hidden="true" />
        </a>
      </div>

      <div className="hero__visual">
        {SLIDES.map((s, i) => (
          <img
            key={s.name}
            src={s.image}
            alt={s.name}
            aria-hidden={i !== index}
            className={i === index ? "is-active" : ""}
          />
        ))}
      </div>

      <div
        className={`hero__tabs${paused ? " is-paused" : ""}`}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        {SLIDES.map((s, i) => (
          <button
            type="button"
            key={s.name}
            onClick={() => setIndex(i)}
            aria-pressed={i === index}
          >
            {s.name}
            {/* progress line khatam hote hi agli slide */}
            <span className="hero__bar" aria-hidden="true">
              {i === index && <span onAnimationEnd={next} />}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
