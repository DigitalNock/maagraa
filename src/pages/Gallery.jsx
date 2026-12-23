import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronRight, Plus, X } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Gallery.css";

gsap.registerPlugin(ScrollTrigger);

/* ---------- fallback images (apni image na mile to yeh dikhengi) ---------- */
const FB = [
  "https://images.unsplash.com/photo-1590736969955-71cc94901144?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80",
];

/* ---------- banner background image ----------
   Image /public/images/banner.webp mein rakhi hai */
const BANNER_BG_IMAGE = "/images/banner.webp";

/* ---------- categories + inner product pages ----------
   name   = tab ka naam
   cover  = category ki image (Quality section wali, /public/images/product/ mein pehle se hai).
            Product ki apni image na mile to yahi dikhti hai.
   folder = /public/images/gallery/<folder>/ ke andar images rakho
   items  = [ [product path, title, image path], ... ]

   product path = wahi jo App.jsx ke PRODUCT_ROUTES mein hai (View product link isi se banta hai).
   image path   = har image ka apna path. Kisi bhi image ka path/extension yahin badal do.
   Image na mile to category cover, phir Unsplash fallback dikhegi. */
const CATEGORIES = [
  {
    name: "Footwear Fittings",
    folder: "footwear-fittings",
    cover: "/images/product/footwear-fitting.webp",
    items: [
      ["footwear-buckles", "Footwear Buckles", "/images/inner-product/footware-fitting/footwear-buckles/1.webp"],
      ["footwear-ornaments", "Footwear Ornaments", "/images/inner-product/footware-fitting/footwear-ornaments/1.webp"],
      ["footwear-logo-branding-plates", "Footwear Logo Branding Plates", "/images/inner-product/footware-fitting/footwear-logo-branding-plates/1.webp"],
      ["footwear-rivets-studs", "Footwear Rivets & Studs", "/images/inner-product/footware-fitting/rivets-&-studs/1.webp"],
      ["lace-holders", "Lace Holders", "/images/inner-product/footware-fitting/lace-holders/1.webp"],
      ["trimms", "Trimms", "/images/inner-product/footware-fitting/trimms/1.webp"],
    ],
  },
  {
    name: "Leather Goods Fittings",
    folder: "leather-goods-fittings",
    cover: "/images/product/leather-good-fitting.webp",
    items: [
      ["adjuster-buckle", "Adjuster Buckle", "/images/inner-product/leather-goods-fittings/adjuster-buckle/1.webp"],
      ["circular-flat-rings", "Circular Flat Rings", "/images/inner-product/leather-goods-fittings/circular-flat-rings/1.webp"],
      ["d-rings", "D Rings", "images/inner-product/leather-goods-fittings/d-rings/1.webp"],
      ["eliptical-ring-er", "Eliptical Ring ER", "/images/inner-product/leather-goods-fittings/eliptical-ring-er/1.webp"],
      ["handle-holders", "Handle Holders", "/images/inner-product/leather-goods-fittings/handle-holder/1.webp"],
      ["rectangular-rings", "Rectangular Rings", "/images/inner-product/leather-goods-fittings/rectangular-rings/1.webp"],
      ["slider-roller-buckles", "Slider & Roller Buckles", "/images/inner-product/leather-goods-fittings/slider-roller-buckles/1.webp"],
      ["h-buckles", "H Buckles", "/images/inner-product/leather-goods-fittings/h-buckles/1.webp"],
      ["leather-trimms", "Leather Trimms", "/images/inner-product/leather-goods-fittings/leather-trimms/1.webp"],
      ["end-tip", "End Tip", "/images/inner-product/leather-goods-fittings/end-tip/1.webp"],
      ["plastic-hook", "Plastic Hook", "/images/inner-product/leather-goods-fittings/plastic-hook/1.webp"],
      ["leather-rivets-studs", "Leather Rivets & Studs", "/images/inner-product/leather-goods-fittings/rivets-studs/1.webp"],
    ],
  },
  {
    name: "Belt Buckles",
    folder: "belt-buckles",
    cover: "/images/product/belt-bukles.webp",
    items: [
      ["belt-buckles", "Belt Buckles", "/images/inner-product/belt-bukles/belt-buckles/1.webp"],
    ],
  },
  {
    name: "Metal Fittings",
    folder: "metal-fittings",
    cover: "/images/product/metal-fitting.webp",
    items: [
      ["adjuster-buckle-metal-fittings", "Adjuster Buckle", "/images/inner-product/metal-fittings/adjuster-buckle-metal-fittings/1.webp"],
      ["circular-flatrings", "Circular Flatrings", "/images/inner-product/metal-fittings/circular-flat-rings/1.webp"],
      ["metal-d-rings", "Metal D Rings", "/images/inner-product/metal-fittings/metal-d-rings/1.webp"],
      ["elliptical-oval-rings", "Elliptical / Oval Rings", "/images/inner-product/metal-fittings/elliptical-oval-rings/1.webp"],
      ["metal-handle-holder", "Metal Handle Holder", "/images/inner-product/metal-fittings/metal-handle-holder/1.webp"],
      ["metal-slider-roller-buckles", "Metal Slider & Roller Buckles", "/images/inner-product/metal-fittings/slider-roller-buckles/1.webp"],
      ["loops", "Loops", "/images/inner-product/metal-fittings/loops/1.webp"],
      ["metal-end-tip", "Metal End Tip", "/images/inner-product/metal-fittings/end-metal/1.webp"],
      ["metal-trims", "Metal Trims", "/images/inner-product/metal-fittings/trims/1.webp"],
    ],
  },
  
  {
    name: "Rivets and Studs",
    folder: "rivets-and-studs",
    cover: "/images/product/rivet-studs.webp",
    items: [["rivets-and-studs", "Rivets and Studs", "/images/inner-product/rivets-studs/1.webp"]],
  },
  {
    name: "Zipper Pullers",
    folder: "zipper-pullers",
    cover: "/images/product/zipper-puller.webp",
    items: [
      ["plain-design-pullers-metal", "Plain / Design Pullers (Metal)", "/images/inner-product/zipp-pullers/plain-design-pullers/1.webp"],
      ["rubber-pullers-plastic", "Rubber Pullers (Plastic)", "/images/inner-product/zipp-pullers/rubber-puller-plastic/1.webp"],
    ],
  },
  {
    name: "Buttons",
    folder: "buttons",
    cover: "/images/product/button.webp",
    items: [
      ["metal-buttons", "Metal Buttons", "/images/inner-product/buttons/metal-buttons/1.webp"],
      ["polymer-buttons", "Polymer Buttons", "/images/inner-product/buttons/polymer-buttons/1.webp"],
      ["logo-engraved-buttons", "Logo / Engraved Buttons", "/images/inner-product/buttons/logo-engraved-buttons/2.webp"],
      ["special-effect-combination-buttons", "Special Effect / Combination Buttons", "/images/inner-product/buttons/special-effect-buttons/1.webp"],
      ["jeans-button", "Jeans Button", "/images/inner-product/buttons/jeans-button/1.webp"],
      ["rubber-button-soft", "Rubber Button (Soft)", "/images/inner-product/buttons/rubber-button/1.webp"],
      ["nylon-electroplated-buttons", "Nylon / Electroplated Buttons", "/images/inner-product/buttons/nylon-electroplated-buttons/1.webp"],
    ],
  },
  {
    name: "Polymer Buckles",
    folder: "polymer-buckles",
    cover: "/images/product/leather-good-fitting.webp",
    items: [
      ["d-rings-polymer", "D Rings (Polymer)", "images/inner-product/polymer-buckles/d-ring-polymer/1.webp"],
      ["buckles-polymer", "Buckles (Polymer)", "/images/inner-product/polymer-buckles/buckles-polymer/2.webp"],
    ],
  },
  {
    name: "Garment Accessories",
    folder: "garment-accessories",
    cover: "/images/product/button.webp",
    items: [
      ["single-two-hole-stoppers", "Single / Two Hole Stoppers", "/images/inner-product/garment-accesseries/single-two-hole-stoppers/1.webp"],
      ["rope-ends-bell-stoppers", "Rope Ends / Bell Stoppers", "/images/inner-product/garment-accesseries/rope-ends -bell-stoppers/1.webp"],
      ["beads-toggles", "Beads & Toggles", "/images/inner-product/garment-accesseries/beads-and-toggles/1.webp"],
      ["garment-suspender-buckles", "Garment Suspender Buckles", "/images/inner-product/garment-accesseries/suspender-buckles-garment/1.webp"],
      ["blazer-pins", "Blazer Pins", "/images/inner-product/garment-accesseries/blazer-pins/1.webp"],
      ["garment-trimms", "Garment Trimms", "/images/inner-product/garment-accesseries/trimms-garment/1.webp"],
    ],
  },
  {
    name: "Key Holders",
    folder: "key-holders",
    cover: "/images/product/metal-fitting.webp",
    items: [
      ["key-fob-links", "Key Fob Links", "/images/inner-product/key-holders/key-fob-links/1.webp"],
      ["key-holders", "Key Holders", "/images/inner-product/key-holders/key-holders/1.webp"],
    ],
  },
];

/* ---------- tabs ---------- */
const TABS = ["All", ...CATEGORIES.map((c) => c.name)];

/* ---------- gallery images (categories se khud ban jaati hain) ---------- */
let uid = 0;
const IMAGES = CATEGORIES.flatMap((c) =>
  c.items.map(([path, title, image]) => {
    uid += 1;
    return {
      id: uid,
      cat: c.name,
      title,
      image,
      href: `/products/${path}`,
      fallbacks: [c.cover, FB[uid % FB.length]],
    };
  })
);

const pad = (n) => String(n).padStart(2, "0");

/* image fail ho to ek-ek karke list ki agli image try karo, sab fail ho to placeholder */
const withFallback = (fallbacks) => (e) => {
  const img = e.currentTarget;
  const step = Number(img.dataset.step || 0);
  if (step < fallbacks.length) {
    img.dataset.step = String(step + 1);
    img.src = fallbacks[step];
  } else {
    img.style.visibility = "hidden";
  }
};

export default function Gallery() {
  const pageRef = useRef(null);
  const gridRef = useRef(null);
  const closeRef = useRef(null);
  const firstRun = useRef(true);

  const [tab, setTab] = useState("All");
  const [lightbox, setLightbox] = useState(null);

  const shown = tab === "All" ? IMAGES : IMAGES.filter((i) => i.cat === tab);
  const total = shown.length;
  const countOf = (t) => (t === "All" ? IMAGES.length : IMAGES.filter((i) => i.cat === t).length);

  /* arrow keys move between tabs */
  const onTabKey = (e) => {
    const i = TABS.indexOf(tab);
    if (e.key === "ArrowRight") setTab(TABS[(i + 1) % TABS.length]);
    if (e.key === "ArrowLeft") setTab(TABS[(i - 1 + TABS.length) % TABS.length]);
  };

  /* spotlight that follows the cursor on cards */
  const onCardMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  /* images animate in: on scroll the first time, straight away when the tab changes */
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !gridRef.current) {
      return undefined;
    }
    const items = gridRef.current.querySelectorAll(".gl-item");
    const vars = {
      y: 50,
      opacity: 0,
      duration: 0.8,
      stagger: 0.06,
      ease: "power3.out",
      clearProps: "transform,opacity",
    };

    let tween;
    if (firstRun.current) {
      firstRun.current = false;
      tween = gsap.from(items, {
        ...vars,
        scrollTrigger: { trigger: gridRef.current, start: "top 88%", once: true },
      });
    } else {
      tween = gsap.from(items, vars);
    }

    return () => {
      if (tween.scrollTrigger) tween.scrollTrigger.kill();
      tween.kill();
    };
  }, [tab]);

  /* lightbox: Esc / arrows + scroll lock + focus */
  useEffect(() => {
    if (lightbox === null) return undefined;

    const onKey = (e) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight") setLightbox((p) => (p + 1) % total);
      if (e.key === "ArrowLeft") setLightbox((p) => (p - 1 + total) % total);
    };

    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    closeRef.current?.focus();

    return () => {
      document.body.style.overflow = old;
      window.removeEventListener("keydown", onKey);
    };
  }, [lightbox, total]);

  /* banner + heading animations */
  useLayoutEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return undefined;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".gl-title", { y: 46, opacity: 0, duration: 1 })
        .from(".gl-divider", { scaleX: 0, opacity: 0, duration: 0.7 }, "-=0.55")
        .from(".gl-lead", { y: 22, opacity: 0, duration: 0.8 }, "-=0.4")
        .from(".gl-crumb", { y: 18, opacity: 0, duration: 0.7 }, "-=0.5");

      gsap.from(".gl-banner-bg img", { opacity: 0, duration: 1.6, ease: "power2.out" });

      gsap.from(".gl-head > *", {
        y: 36,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: ".gl-head", start: "top 88%" },
      });

      gsap.from(".gl-tab", {
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.06,
        ease: "power3.out",
        scrollTrigger: { trigger: ".gl-tabs", start: "top 92%" },
      });
    }, pageRef);

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);

    return () => {
      window.removeEventListener("load", refresh);
      ctx.revert();
    };
  }, []);

  const current = lightbox !== null ? shown[lightbox] : null;

  return (
    <main className="gl-page" ref={pageRef}>
      {/* ============ 1. INNER BANNER ============ */}
      <section className="gl-banner">
        <div className="gl-banner-bg" aria-hidden="true">
          <img src={BANNER_BG_IMAGE} alt="" />
        </div>

        <div className="gl-banner-inner">
          <h1 className="gl-title">Our Gallery</h1>

          <div className="gl-divider" aria-hidden="true">
            <i></i>
            <b></b>
            <i></i>
          </div>


          <nav className="gl-crumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight size={15} />
            <span aria-current="page">Gallery</span>
          </nav>
        </div>
      </section>

      {/* ============ 2. HEADING + TABS + IMAGES ============ */}
      <section className="gl-main">
        <div className="gl-main-inner">
          <div className="gl-head">
            <h2>
              Our Gallery
            </h2>
            <p>Explore our gallery to discover Magraa’s craftsmanship, premium designs, and quality accessories.</p>
          </div>

          <div
            className="gl-tabs"
            role="tablist"
            aria-label="Gallery categories"
            onKeyDown={onTabKey}
          >
            {TABS.map((t) => {
              const on = t === tab;
              return (
                <button
                  type="button"
                  key={t}
                  role="tab"
                  id={`gl-tab-${t}`}
                  aria-selected={on}
                  aria-controls="gl-panel"
                  tabIndex={on ? 0 : -1}
                  className={`gl-tab${on ? " active" : ""}`}
                  onClick={() => setTab(t)}
                >
                  <span>{t}</span>
                  <em>{countOf(t)}</em>
                </button>
              );
            })}
          </div>

          <div
            className="gl-grid"
            id="gl-panel"
            role="tabpanel"
            aria-labelledby={`gl-tab-${tab}`}
            ref={gridRef}
          >
            {shown.map((item, i) => (
              <button
                type="button"
                key={item.id}
                className="gl-item"
                onClick={() => setLightbox(i)}
                onMouseMove={onCardMove}
                aria-label={`Open ${item.title}`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  onError={withFallback(item.fallbacks)}
                />
                <span className="gl-item-glow" aria-hidden="true" />
                <span className="gl-item-plus">
                  <Plus size={22} />
                </span>
                <span className="gl-item-cap">
                  <small>{item.cat}</small>
                  <strong>{item.title}</strong>
                </span>
              </button>
            ))}
          </div>


        </div>
      </section>

      {/* ============ IMAGE LIGHTBOX ============ */}
      {current && (
        <div
          className="gl-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          onClick={() => setLightbox(null)}
        >
          <button
            type="button"
            ref={closeRef}
            className="gl-lightbox-close"
            onClick={() => setLightbox(null)}
            aria-label="Close"
          >
            <X size={22} />
          </button>

          <button
            type="button"
            className="gl-lightbox-nav"
            onClick={(e) => {
              e.stopPropagation();
              setLightbox((p) => (p - 1 + total) % total);
            }}
            aria-label="Previous"
          >
            <ArrowLeft size={22} />
          </button>

          <figure className="gl-lightbox-box" onClick={(e) => e.stopPropagation()}>
            <img
              key={current.id}
              src={current.image}
              alt={current.title}
              onError={withFallback(current.fallbacks)}
            />
            <figcaption>
              <span>
                {current.title}
                <small>{current.cat}</small>
              </span>
              <span>
                <Link
                  to={current.href}
                  className="gl-lightbox-link"
                  onClick={() => setLightbox(null)}
                >
                  View product
                </Link>
                {pad(lightbox + 1)} / {pad(total)}
              </span>
            </figcaption>
          </figure>

          <button
            type="button"
            className="gl-lightbox-nav"
            onClick={(e) => {
              e.stopPropagation();
              setLightbox((p) => (p + 1) % total);
            }}
            aria-label="Next"
          >
            <ArrowRight size={22} />
          </button>
        </div>
      )}
    </main>
  );
}
