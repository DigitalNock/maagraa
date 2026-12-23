import React, { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { BadgeCheck, ChevronRight, Cog, Layers, ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Quality.css";

gsap.registerPlugin(ScrollTrigger);

/* ---------- banner background image ----------
   Clients / About jaisi hi image: /public/images/banner.webp
   (alag image chahiye to yahan path badal dein) */
const BANNER_BG_IMAGE = "/images/banner.webp";

const COMING = [
  {
    icon: Layers,
    title: "Our materials",
    text: "What goes into every accessory we make.",
  },
  {
    icon: Cog,
    title: "Our process",
    text: "How each piece is made, step by step.",
  },
  {
    icon: BadgeCheck,
    title: "Our checks",
    text: "How we inspect before anything is dispatched.",
  },
];

function Quality() {
  const pageRef = useRef(null);

  useLayoutEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return undefined;

    const ctx = gsap.context(() => {
      /* ---------- banner: centred entrance ---------- */
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(
        ".quality-line > span",
        { yPercent: 115, duration: 1.1, stagger: 0.14, ease: "power4.out" },
        0.1
      )
        .from(".quality-divider", { scaleX: 0, opacity: 0, duration: 0.7 }, 0.7)
        .from(".quality-lead", { y: 22, opacity: 0, duration: 0.8 }, 0.85)
        .from(".quality-crumb", { y: 18, opacity: 0, duration: 0.7 }, 1);

      gsap.from(".quality-banner-bg img", { opacity: 0, duration: 1.6, ease: "power2.out" });

      /* ---------- will be updated soon ---------- */
      const soonTl = gsap.timeline({
        defaults: { ease: "power3.out" },
        scrollTrigger: { trigger: ".quality-soon-card", start: "top 80%" },
      });

      soonTl
        .from(".quality-soon-card", { y: 70, opacity: 0, duration: 1.1 })
        .from(
          ".quality-soon-copy > *",
          { y: 28, opacity: 0, duration: 0.8, stagger: 0.12 },
          "-=0.6"
        )
        .from(
          ".quality-soon-item",
          { x: 40, opacity: 0, duration: 0.8, stagger: 0.14 },
          "-=0.8"
        );
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <main className="quality-page" ref={pageRef}>
      {/* ================= BANNER ================= */}
      <section className="quality-banner">
        <div className="quality-banner-bg" aria-hidden="true">
          <img src={BANNER_BG_IMAGE} alt="" />
        </div>

        <div className="quality-banner-inner">
          <h1 className="quality-title" aria-label="Quality is our signature.">
            <span className="quality-line" aria-hidden="true">
              <span>
                Quality 
              </span>
            </span>
          </h1>

          <div className="quality-divider" aria-hidden="true">
            <i />
            <b />
            <i />
          </div>


          <nav className="quality-crumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight size={15} />
            <span aria-current="page">Quality</span>
          </nav>
        </div>
      </section>

      {/* ================= WILL BE UPDATED SOON ================= */}
      <section className="quality-soon">
        <div className="quality-soon-card">
          <div className="quality-soon-copy">
            <span className="quality-soon-label">
              <span className="quality-dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              Quality page
            </span>

            <h2 className="quality-soon-title">
              Will be <em>updated</em> soon.
            </h2>

            <p className="quality-soon-desc">
              We are putting our quality story together: what we make with, how
              every piece is made and how it is checked. Please visit again
              shortly, or write to us in the meantime.
            </p>

            <div className="quality-soon-actions">
              <Link to="/contact" className="quality-btn quality-btn-solid">
                <span>Contact us</span>
                <ArrowUpRight size={18} />
              </Link>
<Link to="/products/footwear-buckles" className="quality-btn quality-btn-ghost">                <span>View products</span>
                <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>

          <ul className="quality-soon-list">
            {COMING.map(({ icon: Icon, title, text }) => (
              <li className="quality-soon-item" key={title}>
                <span className="quality-soon-icon">
                  <Icon size={22} strokeWidth={1.5} />
                </span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
                <em>Coming soon</em>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}

export default Quality;
