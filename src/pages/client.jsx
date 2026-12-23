import React, { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./client.css";

gsap.registerPlugin(ScrollTrigger);

/* ---------- banner background image ----------
   Footwear Buckles / Contact banner wali "Image coming soon" image ki replica (inline SVG).
   Agar wo image kisi path se aa rahi hai to yahan wahi path daal do,
   jaise: const BANNER_BG_IMAGE = "/images/coming-soon.png"; */
const BANNER_BG_IMAGE = "/images/banner.webp";

export default function Client() {
  const pageRef = useRef(null);

  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return undefined;

    const ctx = gsap.context(() => {
      /* ---------- banner entrance ---------- */
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".cl-title", { y: 46, opacity: 0, duration: 1 })
        .from(".cl-divider", { scaleX: 0, opacity: 0, duration: 0.7 }, "-=0.55")
        .from(".cl-lead", { y: 22, opacity: 0, duration: 0.8 }, "-=0.4")
        .from(".cl-crumb", { y: 18, opacity: 0, duration: 0.7 }, "-=0.5");

      gsap.from(".cl-banner-bg img", {
        opacity: 0,
        duration: 1.6,
        ease: "power2.out",
      });

      /* ---------- updating soon section ---------- */
      gsap.from(".cl-soon-inner > *", {
        y: 30,
        opacity: 0,
        duration: 0.9,
        stagger: 0.14,
        ease: "power3.out",
        scrollTrigger: { trigger: ".cl-soon", start: "top 75%" },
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
    <main className="cl-page" ref={pageRef}>
      {/* ============ 1. INNER BANNER ============ */}
      <section className="cl-banner">
        <div className="cl-banner-bg" aria-hidden="true">
          <img src={BANNER_BG_IMAGE} alt="" />
        </div>

        <div className="cl-banner-inner">
          <h1 className="cl-title">Our &nbsp; Clients</h1>

          <div className="cl-divider" aria-hidden="true">
            <i></i>
            <b></b>
            <i></i>
          </div>

          <nav className="cl-crumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight size={15} />
            <span aria-current="page">Our Clients</span>
          </nav>
        </div>
      </section>

      {/* ============ 2. WILL BE UPDATED SOON ============ */}
      <section className="cl-soon">
        <div className="cl-soon-inner">
          <h2>Will be updated soon.</h2>
          <span className="cl-soon-rule" aria-hidden="true">
            <i></i>
            <b></b>
            <i></i>
          </span>
          <p>
            Discover the trusted clients and valued partnerships that reflect
            our commitment to quality, excellence, and lasting
            relationships.{" "}
          </p>
        </div>
      </section>
    </main>
  );
}
