import React, { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  ChevronRight,
  Eye,
  Wrench,
  Layers,
  Droplets,
  Palette,
  Factory,
  ShieldCheck,
  MapPin,
  BadgeCheck,
  Lightbulb,
  Tag,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./about.css";

gsap.registerPlugin(ScrollTrigger);

/* ---------- banner background image ----------
   Image /public/images/banner.webp mein rakhi hai */
const BANNER_BG_IMAGE = "/images/banner.webp";

/* ---------- section 2: about us (docx) ---------- */
const STATS = [
  { num: 35, suffix: "+", label: "Years of manufacturing expertise" },
  { num: 5000, suffix: "+", label: "Products in our catalogue" },
  { num: 60, suffix: "", label: "Bath automated electroplating unit" },
  { num: 33, suffix: "+", label: "Standard metal finishes" },
];

/* ---------- section 3: vision (docx) ---------- */
const VISION = {
  kicker: "Our Vision",
  title: "Redefining Fashion Hardware",
  text: "We strive to be one of the leading global brands in fashion fittings—renowned for uncompromising quality and our ability to turn creative concepts into reality, aligned with current fashion trends at the most competitive prices.",
};

const PILLARS = [
  { icon: BadgeCheck, label: "Uncompromising quality" },
  { icon: Lightbulb, label: "Creative concepts into reality" },
  { icon: Tag, label: "Most competitive prices" },
];

/* ---------- section 4: infrastructure & in-house capabilities (docx) ---------- */
const INFRA = [
  {
    icon: Wrench,
    title: "In-House Design Team & Dedicated Tool Room",
    text: "From initial concept to precision mold and die development, we engineer bespoke hardware tailored to your exact brand specifications.",
    wide: true,
    dark: true,
  },
  {
    icon: Layers,
    title: "Dedicated Plastic Department",
    text: "Equipped for high-precision molding of lightweight, structural, and heavy-duty polymer components.",
  },
  {
    icon: Droplets,
    title: "Fully Automated 60-Bath Electroplating Unit",
    text: "Delivering unmatched finish consistency, superior durability, and high-volume scalability.",
  },
  {
    icon: Palette,
    title: "Custom Finishing & Detailing",
    text: "Choose from 33+ standard metal finishes or partner with our team to custom-develop exclusive shades tailored to your collection. Our dedicated laser engraving, painting, and enamel sections add intricate branding and luxury detailing to every piece.",
    wide: true,
  },
  {
    icon: Factory,
    title: "Scalable Production: Small Batches to Bulk Orders",
    text: "Our agile manufacturing setup is built to accommodate everything from small-batch boutique runs to large-scale mass production, adapting seamlessly to your brand's volume needs.",
    wide: true,
    dark: true,
  },
  {
    icon: ShieldCheck,
    title: "Global Standards",
    text: "All our products are manufactured in compliance with REACH standards and undergo strict testing to pass rigorous export-quality benchmarks.",
  },
];

/* ---------- section 5: product eco-system (docx) ---------- */
const PRODUCTS = [
  "Branding badges",
  "Adjustable belt buckles",
  "Belt buckles",
  "Footwear fittings",
  "Plastic fittings",
  "Dog hooks",
  "Blazer pins & Trims",
  "Isofix buttons",
  "Metal / Plastic buttons",
  "Toggles",
  "Belt keepers & lace holder/studs",
  "Zip pullers",
  "Key chains",
];

const fmt = (n) => Math.round(n).toLocaleString("en-US");

export default function About() {
  const pageRef = useRef(null);

  useLayoutEffect(() => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduce) return undefined;

    const ctx = gsap.context(() => {
      /* ---------- banner ---------- */
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".ab-title", { y: 46, opacity: 0, duration: 1 })
        .from(".ab-divider", { scaleX: 0, opacity: 0, duration: 0.7 }, "-=0.55")
        .from(".ab-lead", { y: 22, opacity: 0, duration: 0.8 }, "-=0.4")
        .from(".ab-crumb", { y: 18, opacity: 0, duration: 0.7 }, "-=0.5");

      gsap.from(".ab-banner-bg img", {
        opacity: 0,
        duration: 1.6,
        ease: "power2.out",
      });

      /* ---------- about intro ---------- */
      gsap.from(".ab-intro-copy > *", {
        y: 40,
        opacity: 0,
        duration: 0.9,
        stagger: 0.13,
        ease: "power3.out",
        scrollTrigger: { trigger: ".ab-intro-top", start: "top 80%" },
      });

      gsap.from(".ab-intro-visual", {
        scale: 0.85,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: { trigger: ".ab-intro-top", start: "top 80%" },
      });

      gsap.from(".ab-chip", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        delay: 0.5,
        ease: "back.out(1.6)",
        scrollTrigger: { trigger: ".ab-intro-top", start: "top 80%" },
      });

      /* count-up numbers */
      gsap.utils.toArray(".ab-count").forEach((el) => {
        const end = Number(el.dataset.end);
        const suffix = el.dataset.suffix || "";
        const obj = { v: 0 };
        el.textContent = `0${suffix}`;
        gsap.to(obj, {
          v: end,
          duration: 2,
          ease: "power2.out",
          onUpdate: () => {
            el.textContent = `${fmt(obj.v)}${suffix}`;
          },
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      });

      /* ---------- vision ---------- */
      gsap.from(".ab-vision-inner > *", {
        y: 36,
        opacity: 0,
        duration: 0.9,
        stagger: 0.14,
        ease: "power3.out",
        scrollTrigger: { trigger: ".ab-vision", start: "top 70%" },
      });

      gsap.from(".ab-pillar", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: ".ab-pillars", start: "top 92%" },
      });

      /* ---------- infrastructure ---------- */
      gsap.from(".ab-infra-head > *", {
        y: 30,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: ".ab-infra-head", start: "top 88%" },
      });

      gsap.from(".ab-infra-card", {
        y: 60,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: ".ab-infra-grid", start: "top 85%" },
      });

      /* ---------- product eco-system ---------- */
      gsap.from(".ab-eco-side > *", {
        x: -50,
        opacity: 0,
        duration: 0.9,
        stagger: 0.14,
        ease: "power3.out",
        scrollTrigger: { trigger: ".ab-eco-inner", start: "top 80%" },
      });

      gsap.from(".ab-eco-item", {
        y: 30,
        opacity: 0,
        duration: 0.7,
        stagger: 0.06,
        ease: "power3.out",
        scrollTrigger: { trigger: ".ab-eco-list", start: "top 90%" },
      });
    }, pageRef);

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);

    return () => {
      window.removeEventListener("load", refresh);
      ctx.revert();
    };
  }, []);

  return (
    <main className="ab-page" ref={pageRef}>
      {/* ============ 1. INNER BANNER ============ */}
      <section className="ab-banner">
        <div className="ab-banner-bg" aria-hidden="true">
          <img src={BANNER_BG_IMAGE} alt="" />
        </div>

        <div className="ab-banner-inner">
          <h1 className="ab-title">About Us</h1>

          <div className="ab-divider" aria-hidden="true">
            <i />
            <b />
            <i />
          </div>

          <nav className="ab-crumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight size={15} />
            <span aria-current="page">About Us</span>
          </nav>
        </div>
      </section>

      {/* ============ 2. ABOUT US ============ */}
      <section className="ab-intro">
        <div className="ab-intro-top">
          <div className="ab-intro-copy">
            <span className="ab-kicker">About Us</span>
            <h2>Magraa Fashions Pvt. Ltd.</h2>
            <p>
              Magraa Fashions bridges fashion-forward aesthetics with
              industrial-grade functionality. Backed by nearly 35+ years of
              manufacturing expertise, we engineer an extensive catalogue of
              5,000+ products. Operating out of an expanded, state-of-the-art
              manufacturing facility in Electronic City, Bengaluru — one of
              India&apos;s leading industrial hubs—we transform raw materials
              into durable, stylish components that elevate Fashion products
              across global markets. Our solutions are precision-built to meet
              the demanding standards of modern apparel, footwear, garment,
              luggage, active gear, and travel components.
            </p>
          </div>

          <div className="ab-intro-visual" aria-hidden="false">
            <span className="ab-ring ab-ring-1" aria-hidden="true" />
            <span className="ab-ring ab-ring-2" aria-hidden="true" />
            <span className="ab-ring ab-ring-3" aria-hidden="true" />

            <div className="ab-core">
              <strong
                className="ab-count"
                data-end={STATS[0].num}
                data-suffix={STATS[0].suffix}
              >
                {fmt(STATS[0].num)}
                {STATS[0].suffix}
              </strong>
              <span>{STATS[0].label}</span>
            </div>

            {STATS.slice(1).map((s, i) => (
              <div className={`ab-chip ab-chip-${i + 1}`} key={s.label}>
                <strong
                  className="ab-count"
                  data-end={s.num}
                  data-suffix={s.suffix}
                >
                  {fmt(s.num)}
                  {s.suffix}
                </strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ 3. OUR VISION ============ */}
      <section className="ab-vision">
        <div className="ab-vision-inner">
          <span className="ab-arch-badge">
            <Eye size={30} strokeWidth={1.5} />
          </span>
          <span className="ab-kicker">{VISION.kicker}</span>
          <h2>{VISION.title}</h2>
          <p>{VISION.text}</p>

          <ul className="ab-pillars">
            {PILLARS.map(({ icon: Icon, label }) => (
              <li className="ab-pillar" key={label}>
                <Icon size={20} strokeWidth={1.6} />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ============ 4. INFRASTRUCTURE & IN-HOUSE CAPABILITIES ============ */}
      <section className="ab-infra">
        <div className="ab-infra-inner">
          <div className="ab-infra-head">
            <span className="ab-kicker">Capabilities</span>
            <h2>
              Our Infrastructure <span>&amp; In-House Capabilities</span>
            </h2>
          </div>

          <div className="ab-infra-grid">
            {INFRA.map(({ icon: Icon, title, text, wide, dark }, i) => (
              <article
                className={`ab-infra-card${wide ? " is-wide" : ""}${dark ? " is-dark" : ""}`}
                key={title}
              >
                <div className="ab-infra-top">
                  <span className="ab-infra-icon">
                    <Icon size={26} strokeWidth={1.5} />
                  </span>
                  <span className="ab-infra-num">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============ 5. OUR PRODUCT ECO-SYSTEM ============ */}
      <section className="ab-eco">
        <div className="ab-eco-inner">
          <div className="ab-eco-side">
            <span className="ab-kicker">Products</span>
            <h2>Our Product Eco-System</h2>

            <div className="ab-eco-actions">
              <Link to="/products" className="ab-btn ab-btn-solid">
                <span>View products</span>
                <ArrowUpRight size={18} />
              </Link>
              <Link to="/contact" className="ab-btn ab-btn-ghost">
                <span>Contact us</span>
                <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>

          <ul className="ab-eco-list">
            {PRODUCTS.map((name, i) => (
              <li className="ab-eco-item" key={name}>
                <span className="ab-eco-no">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="ab-eco-name">{name}</span>
                <ArrowUpRight size={18} className="ab-eco-arrow" />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
