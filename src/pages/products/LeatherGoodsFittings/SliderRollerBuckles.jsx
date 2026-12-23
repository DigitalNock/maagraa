import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown, ChevronLeft, ChevronRight, Maximize2, Search, X } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PRODUCTS, itemName, itemSlug } from "../../../components/products";
import "./SliderRollerBuckles.css";
import EnquiryModal from "../../EnquiryModal";


gsap.registerPlugin(ScrollTrigger);

/* PRODUCT_GROUP + PRODUCT_NAME components/products me bilkul isi spelling me hone chahiye,
   tabhi side menu me ye item "active" dikhega. */
const PRODUCT_GROUP = "Leather Goods Fittings";
const PRODUCT_NAME = "Slider & Roller Buckles";
const BANNER_TAGLINE =
  "Smooth, durable rings for bags, belts and straps, finished to match your design.";

/* Image na mile to ye placeholder dikhega (galat internet image nahi) */
const PLACEHOLDER =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    "<svg xmlns='http://www.w3.org/2000/svg' width='800' height='1000' viewBox='0 0 800 1000'>" +
      "<rect width='800' height='1000' fill='#e2e8f0'/>" +
      "<text x='400' y='510' font-family='Arial' font-size='34' fill='#5d6676' text-anchor='middle'>Image coming soon</text>" +
      "</svg>"
  );

const IMG = "/images/inner-product/leather-goods-fittings/slider-roller-buckles";

/* BANNER IMAGE: apni banner image ko isi folder me banner.jpg naam se rakhiye.
   Dusra naam ya path ho to sirf ye ek line badal dijiye. */
const BANNER_IMAGE = "/images/banner.webp";

/* size sirf tabs ke filter ke liye hai, screen par kahin nahi dikhta.
   Har image (1.jpg, 2.jpg ...) ke saamne uski SAHI size (mm) likhiye. */
const RINGS = [
  { code: "RB 51", size: 12.5, image: `${IMG}/1.webp` },
  { code: "RB 22", size: 13, image: `${IMG}/2.webp` },
  { code: "RB 22", size: 19, image: `${IMG}/3.webp` },
  { code: "RB 22", size: 25, image: `${IMG}/4.webp` },
  { code: "RB 22", size: 32, image: `${IMG}/5.webp` },
  { code: "RB 22", size: 38, image: `${IMG}/6.webp` },
].map((b, i) => ({
  ...b,
  no: i + 1,
  title: `${b.code} (${b.size}mm)`,
}));

/* min <= size < max (gap nahi: 10.5, 20.5 jaise sizes bhi sahi tab me aayenge) */
const TABS = [
  { label: "All", min: 0, max: Infinity },
  { label: "11 – 20 mm", min: 11, max: 21 },
  { label: "21 – 30 mm", min: 21, max: 31 },
  { label: "31 – 40 mm", min: 31, max: 41 },
    { label: "41 – 50 mm", min: 41, max: 51 },


];

const inRange = (b, { min, max }) => b.size >= min && b.size < max;

const matchesQuery = (b, q) =>
  !q || b.title.toLowerCase().includes(q) || String(b.no) === q;

const onImgError = (e) => {
  if (e.currentTarget.dataset.failed) return;
  e.currentTarget.dataset.failed = "1";
  e.currentTarget.src = PLACEHOLDER;
};

export default function AdjusterBuckle() {
  const pageRef = useRef(null);
  const sidebarRef = useRef(null);
  const gridRef = useRef(null);
  const closeRef = useRef(null);

  /* side menu: shuru me saare groups band (-1), click par khulte hain */
  const [open, setOpen] = useState(-1);
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState(0);
  const [lightbox, setLightbox] = useState(null);
      /* enquiry popup: null = band, warna product ka naam */
      const [enquiry, setEnquiry] = useState(null);
    
  

  const q = query.trim().toLowerCase();

  /* size-tab + search dono ke hisaab se images */
  const filtered = useMemo(
    () => RINGS.filter((b) => inRange(b, TABS[tab]) && matchesQuery(b, q)),
    [q, tab]
  );

  const total = filtered.length;

  /* lightbox: pichli / agli image (last ke baad pehli, pehli ke pehle last) */
  const goPrev = () => setLightbox((p) => (p - 1 + total) % total);
  const goNext = () => setLightbox((p) => (p + 1) % total);

  /* STICKY FIX: sidebar ke parent par overflow ho to sticky toot jata hai. */
  useEffect(() => {
    const changed = [];
    let el = sidebarRef.current?.parentElement;

    while (el) {
      const cs = getComputedStyle(el);
      const bad = (v) => v === "hidden" || v === "auto" || v === "scroll";

      if (bad(cs.overflowX) || bad(cs.overflowY) || bad(cs.overflow)) {
        changed.push({ el, x: el.style.overflowX, y: el.style.overflowY });
        el.style.overflowX = "clip";
        el.style.overflowY = "visible";
      }
      el = el.parentElement;
    }

    return () => {
      changed.forEach(({ el: node, x, y }) => {
        node.style.overflowX = x;
        node.style.overflowY = y;
      });
    };
  }, []);

  /* filter badalne par lightbox band */
  useEffect(() => {
    setLightbox(null);
  }, [q, tab]);

  /* lightbox: Esc / arrows + scroll lock + focus */
  useEffect(() => {
    if (lightbox === null || total === 0) return undefined;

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

  /* GSAP: banner entrance */
  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from(".adjb-banner-bg img", { scale: 1.2, opacity: 0, duration: 1.8, ease: "power2.out" }, 0)
        .from(".adjb-title", { y: 50, opacity: 0, duration: 1 }, 0.2)
        .from(".adjb-lead", { y: 24, opacity: 0, duration: 0.8 }, 0.5)
        .from(".adjb-crumb", { y: 18, opacity: 0, duration: 0.8 }, 0.7);

      gsap.to(".adjb-banner-bg img", {
        yPercent: 10,
        ease: "none",
        scrollTrigger: { trigger: ".adjb-banner", start: "top top", end: "bottom top", scrub: true },
      });
    }, pageRef);

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    return () => {
      window.removeEventListener("load", refresh);
      ctx.revert();
    };
  }, []);

  /* GSAP: tab / search badalne par cards ek baar halke se aate hain */
  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const cards = gridRef.current?.querySelectorAll(".adjb-card");
    if (!cards || !cards.length) return undefined;

    const tween = gsap.fromTo(
      cards,
      { y: 24, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5, stagger: 0.06, ease: "power3.out", clearProps: "transform,opacity" }
    );
    return () => tween.kill();
  }, [filtered]);

  return (
    <main className="adjb-page" ref={pageRef}>
      {/* ============ 1. BANNER ============ */}
      <section className="adjb-banner">
        <div className="adjb-banner-bg" aria-hidden="true">
          <img src={BANNER_IMAGE} alt="" onError={onImgError} />
        </div>

        <div className="adjb-banner-inner">
          <h1 className="adjb-title">{PRODUCT_NAME}</h1>
          <p className="adjb-lead">{BANNER_TAGLINE}</p>

          <nav className="adjb-crumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight size={15} />
            <span>Products</span>
            <ChevronRight size={15} />
            <span aria-current="page">{PRODUCT_NAME}</span>
          </nav>
        </div>
      </section>

      {/* ============ 2. PRODUCTS (left) + MENU (right, sticky) ============ */}
      <section className="adjb-main">
        <div className="adjb-main-inner">
          {/* LEFT: size tabs + search, cards */}
          <div className="adjb-content">
            <div className="adjb-toolbar">
              <div className="adjb-tabs" role="tablist" aria-label="Filter by size">
                {TABS.map((t, i) => (
                  <button
                    type="button"
                    role="tab"
                    key={t.label}
                    aria-selected={tab === i}
                    className={`adjb-tab${tab === i ? " active" : ""}`}
                    onClick={() => setTab(i)}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              <div className="adjb-search">
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search..."
                  aria-label="Search rings"
                />
                <Search size={20} className="adjb-search-icon" aria-hidden="true" />
              </div>
            </div>

            <p className="adjb-count" aria-live="polite">
              Showing <strong>{filtered.length}</strong> {filtered.length === 1 ? "Product" : "Products"}
            </p>

            {filtered.length === 0 ? (
              <p className="adjb-empty">
                No {PRODUCT_NAME} match this search. Try another name, or choose All.
              </p>
            ) : (
              <div className="adjb-grid" ref={gridRef}>
                {filtered.map((item, index) => (
                  <article className="adjb-card" key={item.image}>
                    <button
                      type="button"
                      className="adjb-card-media"
                      onClick={() => setLightbox(index)}
                      aria-label={`Open ${item.title}`}
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        decoding="async"
                        draggable="false"
                        onError={onImgError}
                      />
                      <span className="adjb-zoom" aria-hidden="true">
                        <Maximize2 size={18} />
                      </span>
                    </button>

                   <button
                      type="button"
                      className="adjb-enquire"
onClick={() => setEnquiry(item)}   
                    >
                      Enquire now
                    </button>
                  </article>
                ))}
              </div>
            )}
          </div>

          {/* RIGHT: sticky menu (har tab par dikhta hai) */}
          <aside className="adjb-sidebar" ref={sidebarRef}>
            <div className="adjb-sidebar-card">
              <h3 className="adjb-sidebar-title">Our Products</h3>

              <nav className="adjb-menu" aria-label="Product categories">
                {PRODUCTS.map((g, gi) => {
                  const isOpen = open === gi;
                  return (
                    <div className={`adjb-group${isOpen ? " open" : ""}`} key={g.name}>
                      <button
                        type="button"
                        className="adjb-group-btn"
                        onClick={() => setOpen(isOpen ? -1 : gi)}
                        aria-expanded={isOpen}
                      >
                        <span className="adjb-group-name">{g.name}</span>
                        <ChevronDown size={16} className="adjb-group-arrow" />
                      </button>

                      <div className="adjb-sub-wrap">
                        <ul className="adjb-sub">
                          {g.items.map((item) => {
                            const on =
                              g.name === PRODUCT_GROUP && itemName(item) === PRODUCT_NAME;
                            return (
                              <li key={`${g.name}-${itemSlug(item)}`}>
                                <Link
                                  to={`/products/${itemSlug(item)}`}
                                  className={`adjb-sub-link${on ? " active" : ""}`}
                                  aria-current={on ? "page" : undefined}
                                  tabIndex={isOpen ? 0 : -1}
                                >
                                  {itemName(item)}
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    </div>
                  );
                })}
              </nav>
            </div>
          </aside>
        </div>
      </section>

      {/* ============ IMAGE LIGHTBOX (image + left/right arrows) ============ */}
      {lightbox !== null && filtered[lightbox] && (
        <div
          className="adjb-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={filtered[lightbox].title}
          onClick={() => setLightbox(null)}
        >
          <button
            type="button"
            ref={closeRef}
            className="adjb-lightbox-close"
            onClick={() => setLightbox(null)}
            aria-label="Close"
          >
            <X size={22} />
          </button>

          {total > 1 && (
            <>
              <button
                type="button"
                className="adjb-lightbox-nav adjb-lightbox-prev"
                onClick={(e) => {
                  e.stopPropagation();
                  goPrev();
                }}
                aria-label="Previous image"
              >
                <ChevronLeft size={26} />
              </button>

              <button
                type="button"
                className="adjb-lightbox-nav adjb-lightbox-next"
                onClick={(e) => {
                  e.stopPropagation();
                  goNext();
                }}
                aria-label="Next image"
              >
                <ChevronRight size={26} />
              </button>

              <span className="adjb-lightbox-count" aria-live="polite">
                {lightbox + 1} / {total}
              </span>
            </>
          )}

          <figure className="adjb-lightbox-box" onClick={(e) => e.stopPropagation()}>
            <img
              key={filtered[lightbox].image}
              src={filtered[lightbox].image}
              alt={filtered[lightbox].title}
              onError={onImgError}
            />
          </figure>
        </div>
      )}
                         {enquiry && (
                                            <EnquiryModal
                                              key={enquiry.code}
                                              product={`${PRODUCT_NAME} - ${enquiry.title}`}
                                              image={enquiry.image}
                                              onClose={() => setEnquiry(null)}
                                            />
                                          )}
                              
                  
            
      
    </main>
  );
}
