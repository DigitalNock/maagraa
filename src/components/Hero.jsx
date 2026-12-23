import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import "./Hero.css";

/* slide background colours follow the MAGRAA logo: deep blue, royal navy, graphite black
   `link` = us category ka inner product page. Router mein jo slug hai wahi yahan rakhein. */

const SLIDES = [
  {
    name: "Garment Accessories",
    color: "#071a30",
    image: "/garment.jpg",
    link: "/products/single-two-hole-stoppers",
    cta: "Explore garment accessories",
    title: "Where every detail defines your style.",
    text:
      "Discover an exclusive collection of premium buttons, jeans buttons, zipper pullers, stoppers, blazer pins and decorative trims, crafted to elevate modern fashion with elegance and precision.",
  },
  {
    name: "Leather Accessories",
    color: "#0a2542",
    image:
      "https://a.1stdibscdn.com/dolce-gabbana-dark-brown-leather-d-ring-flap-hobo-for-sale-picture-8/v_13101/1562080731751/luxury_women_dolcegabbana_used_handbags_p195417_008_master.jpg?width=768",
    link: "/products/belt-buckles",
    cta: "Explore leather accessories",
    title: "Crafting luxury through every detail.",
    text:
      "Explore premium leather fittings, belt buckles, metal hooks, rings and functional hardware designed to bring durability, sophistication and timeless appeal to leather creations.",
  },
  {
    name: "Footwear Accessories",
    color: "#0c1118",
    image: "/shooes.jpg",
    link: "/products/footwear-buckles",
    cta: "Explore footwear accessories",
    title: "Designed to make every step exceptional.",
    text:
      "Discover premium eyelets, footwear buckles, decorative metal fittings and functional components that combine lasting strength, refined aesthetics and superior craftsmanship.",
  },
];
const SLIDE_TIME = 4000; // ek banner kitni der (ms)
const RESUME_AFTER = 3000; // user ke chhune ke baad auto scroll kab wapas chale (ms)

const clamp = (n) => Math.min(1, Math.max(0, n));

export default function Hero() {
  const [index, setIndex] = useState(0);
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const barRefs = useRef([]);
  const slide = SLIDES[index];

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const section = sectionRef.current;
      const stage = stageRef.current;
      const distance = section.offsetHeight - stage.offsetHeight;
      const progress = clamp(-section.getBoundingClientRect().top / distance);
      const raw = progress * SLIDES.length;

      setIndex(Math.min(SLIDES.length - 1, Math.floor(raw)));

      // har tab ki progress line scroll ke saath bharti hai
      barRefs.current.forEach((bar, i) => {
        if (bar) bar.style.transform = `scaleX(${clamp(raw - i)})`;
      });
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // apne aap scroll: saare banner khatam hote hi About Us khulta hai
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let last = performance.now();
    let pausedUntil = last + 1000; // pehla banner thoda ruk kar
    let y = null;

    // user khud scroll / click kare to kuch der ruk jao
    const pause = () => {
      pausedUntil = performance.now() + RESUME_AFTER;
    };
    const events = ["wheel", "touchstart", "touchmove", "touchend", "pointerdown", "keydown"];
    events.forEach((e) => window.addEventListener(e, pause, { passive: true }));

    const tick = (now) => {
      const dt = Math.min(now - last, 50);
      last = now;

      const section = sectionRef.current;
      const stage = stageRef.current;
      const rect = section.getBoundingClientRect();
      const top = rect.top + window.scrollY;
      const distance = section.offsetHeight - stage.offsetHeight;
      const end = top + distance;

      // user khud hero se aage nikal gaya to auto scroll band
      if (rect.bottom <= 1) return;

      if (now < pausedUntil) {
        y = null;
      } else {
        const speed = distance / (SLIDES.length * SLIDE_TIME);
        y = (y ?? window.scrollY) + speed * dt;

        if (y >= end) {
          // aakhri banner poora hua, ab About Us
          window.scrollTo({ top: top + section.offsetHeight, behavior: "smooth" });
          return;
        }
        window.scrollTo({ top: y, behavior: "instant" });
      }

      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      events.forEach((e) => window.removeEventListener(e, pause));
    };
  }, []);

  // tab click = us banner wali scroll position par jao
  const goTo = (i) => {
    const section = sectionRef.current;
    const distance = section.offsetHeight - stageRef.current.offsetHeight;
    const top = section.getBoundingClientRect().top + window.scrollY;

    window.scrollTo({
      top: top + ((i + 0.1) / SLIDES.length) * distance,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="hero"
      style={{ "--slides": SLIDES.length }}
    >
      <div
        ref={stageRef}
        className="hero__stage"
        style={{ backgroundColor: slide.color }}
      >
        <div className="hero__copy" key={index}>
          <h1>{slide.title}</h1>
          <p>{slide.text}</p>
          <Link to={slide.link} className="hero__btn">
            {slide.cta} <ArrowRight size={18} aria-hidden="true" />
          </Link>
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

        <div className="hero__tabs">
          {SLIDES.map((s, i) => (
            <button
              type="button"
              key={s.name}
              onClick={() => goTo(i)}
              aria-pressed={i === index}
            >
              {s.name}
              <span className="hero__bar" aria-hidden="true">
                <span ref={(el) => (barRefs.current[i] = el)} />
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
