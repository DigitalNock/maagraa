import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./facilitie.css";

gsap.registerPlugin(ScrollTrigger);

// same order as the company flyer
const steps = [
  {
    label: "Dedicated tool room",
    icon: "M14 6a4 4 0 0 0 5 5l-9 9-4-4 9-9a4 4 0 0 0-1-1z",
  },
  {
    count: 15000,
    text: "15,000",
    unit: "pieces",
    label: "per day",
    icon: "M12 3l9 5v8l-9 5-9-5V8zM3 8l9 5 9-5M12 13v8",
  },
  { label: "In-house design team", icon: "M4 20l1-5L16 4l4 4L9 19zM14 6l4 4" },
  {
    count: 29000,
    text: "29000",
    unit: "sq ft",
    label: "manufacturing facility",
    icon: "M3 21V10l6 4v-4l6 4V4h6v17z",
  },
  {
    label: "Fully automated electroplating plant",
    icon: "M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z",
  },
];

export default function Facilitie() {
  const sectionRef = useRef(null);
  const [active, setActive] = useState(null);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia(sectionRef);

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          once: true,
        },
      });

      tl.from(".boxes__item", {
        y: 50,
        autoAlpha: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: "power3.out",
      });

      gsap.utils.toArray("[data-count]").forEach((num) => {
        const counter = { value: 0 };
        const comma = num.textContent.includes(",");
        tl.to(
          counter,
          {
            value: Number(num.dataset.count),
            duration: 1.5,
            ease: "power2.out",
            onUpdate: () => {
              const n = Math.round(counter.value);
              num.textContent = comma ? n.toLocaleString("en-US") : String(n);
            },
          },
          0.3,
        );
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="boxes"
      id="facilities"
      aria-labelledby="facilities-title"
    >
      <h2 id="facilities-title" className="boxes__title">
        Our Facilities
      </h2>

      <ul className="boxes__grid">
        {steps.map((step, i) => (
          <li
            key={step.label}
            className={`boxes__item${active === i ? " is-active" : ""}`}
            onMouseEnter={() => setActive(i)}
            onMouseLeave={() => setActive(null)}
          >
            <span className="boxes__icon">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d={step.icon} />
              </svg>
            </span>

            {step.count && (
              <p className="boxes__figure">
                <span className="boxes__number" data-count={step.count}>
                  {step.text}
                </span>
                <span className="boxes__unit">{step.unit}</span>
              </p>
            )}
            <h3 className="boxes__label">{step.label}</h3>
          </li>
        ))}
      </ul>
    </section>
  );
}
