import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faInstagram,
  faLinkedinIn,
  faFacebookF,
} from "@fortawesome/free-brands-svg-icons";

import {
  faEnvelope,
  faPhone,
  faLocationDot,
  faArrowUp,
} from "@fortawesome/free-solid-svg-icons";

import "./Footer.css";

gsap.registerPlugin(ScrollTrigger);

const visual = {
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

const showcase = [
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

const quickLinks = {
  title: "Quick Links",
  links: [
    ["Home", "#home"],
    ["About Us", "#about"],
    ["Quality", "#quality"],
    ["Gallery", "#gallery"],
    ["Contact", "#contact"],
  ],
};

// QR code — sirf image dikhegi (links nahi)
// Behtar: https://www.magraa.in/img/qrcode.png ko download karke
// public/qrcode.png me rakho aur src: "/qrcode.png" kar do.
const qr = {
  title: "QR Code",
  src: "https://www.magraa.in/img/qrcode.png",
  alt: "Scan to visit magraa.in",
  caption: "Scan to visit us",
};

const socials = [
  {
    label: "Instagram",
    href: "https://instagram.com",
    icon: faInstagram,
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com",
    icon: faLinkedinIn,
  },
  {
    label: "Facebook",
    href: "https://facebook.com",
    icon: faFacebookF,
  },
];

export default function Footer() {
  const footerRef = useRef(null);

  useLayoutEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".ft-section",
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      });

      tl.from(".ft-eyebrow", {
        y: 25,
        opacity: 0,
        duration: 0.7,
      })
        .from(
          ".ft-heading-line",
          {
            yPercent: 110,
            duration: 1,
            stagger: 0.15,
            ease: "power4.out",
          },
          "-=0.3"
        )
        .from(
          ".ft-visual-main",
          {
            clipPath: "inset(100% 0% 0% 0%)",
            duration: 1.2,
            ease: "power4.inOut",
          },
          "-=0.8"
        )
        .from(
          ".ft-visual-main img",
          { scale: 1.3, duration: 1.6, ease: "power3.out" },
          "<"
        )
        .from(
          ".ft-visual-small",
          {
            scale: 0,
            opacity: 0,
            duration: 0.8,
            ease: "back.out(1.7)",
          },
          "-=0.9"
        )
        .from(
          ".ft-visual-chip",
          {
            y: 30,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
          },
          "-=0.5"
        )
        .from(
          ".ft-info-block",
          {
            y: 35,
            opacity: 0,
            stagger: 0.12,
            duration: 0.8,
          },
          "-=0.3"
        );

      // glass card halka sa tairta rahe
      if (!reduce) {
        gsap.to(".ft-chip-inner", {
          y: -10,
          duration: 2.6,
          yoyo: true,
          repeat: -1,
          ease: "sine.inOut",
        });
      }

      gsap.from(".ft-bottom > *", {
        opacity: 0,
        y: 15,
        stagger: 0.12,
        duration: 0.7,
        scrollTrigger: {
          trigger: ".ft-bottom",
          start: "top 95%",
        },
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer className="ft-section" id="footer" ref={footerRef}>
      {/* CTA SECTION */}

      <div className="ft-cta-section">
        <div className="ft-cta-left">
          <span className="ft-eyebrow">
            <i></i>
            LET'S CREATE SOMETHING TOGETHER
          </span>

          <h2>
            <span className="ft-mask">
              <span className="ft-heading-line">MAGRAA – Crafting</span>
            </span>
            <span className="ft-mask">
              <span className="ft-heading-line">Excellence in Fashion</span>
            </span>
            <span className="ft-mask">
              <span className="ft-heading-line">Accessories for Garments,</span>
            </span>
            <span className="ft-mask">
              <span className="ft-heading-line">Leather Goods &amp; Footwear.</span>
            </span>
          </h2>

          <p>
            From concept to creation, let's bring your next fashion accessory
            collection to life.
          </p>

          <a href="#contact" className="ft-cta-button">
            <span>START A PROJECT</span>
            <span>↗</span>
          </a>
        </div>

        <div className="ft-cta-visual">
          <div className="ft-visual-main">
            <img src={visual.main.src} alt={visual.main.alt} loading="lazy" />
          </div>

          <div className="ft-visual-small">
            <img src={visual.small.src} alt={visual.small.alt} loading="lazy" />
          </div>

          <div className="ft-visual-chip">
            <div className="ft-chip-inner">
              <span className="ft-chip-label">Fashion Accessories</span>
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

      <div className="ft-showcase">
        {showcase.map((item, i) => (
          <figure className="ft-showcase-item" key={item.label}>
            <img src={item.src} alt={item.alt} loading="lazy" />
            <figcaption>
              <span>0{i + 1}</span>
              {item.label}
            </figcaption>
          </figure>
        ))}
      </div>

      {/* INFORMATION SECTION */}

      <div className="ft-information">
        {/* BRAND */}

        <div className="ft-info-block ft-brand-block">
          <a href="#home" className="ft-logo">
            <img src="/logo.png" alt="MAGRAA Logo" />
          </a>

          <p>
            Magraa Fashions Pvt. Ltd is one of the reputed manufacturers of
            World-Class Fashion Accessories for Garments, Leather Goods &
            Footwear.
          </p>

          {/* SOCIAL ICONS */}

          <div className="ft-socials">
            {socials.map((social) => (
              <a
                href={social.href}
                key={social.label}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                title={social.label}
                className="ft-social-icon"
              >
                <FontAwesomeIcon icon={social.icon} />
              </a>
            ))}
          </div>
        </div>

        {/* QUICK LINKS */}

        <nav className="ft-info-block ft-nav">
          <h3>{quickLinks.title}</h3>

          {quickLinks.links.map(([label, href]) => (
            <a href={href} key={label}>
              {label}
              <span>↗</span>
            </a>
          ))}
        </nav>

        {/* QR CODE */}

        <div className="ft-info-block ft-qr-block">
          <h3>{qr.title}</h3>

          <div className="ft-qr">
            <img src={qr.src} alt={qr.alt} loading="lazy" />
            <span>{qr.caption}</span>
          </div>
        </div>

        {/* CONTACT SECTION */}

        <div className="ft-info-block ft-contact">
          <h3>Office Address</h3>

          <a
            href="https://www.google.com/maps/search/?api=1&query=64A+Silver+Spring+1st+Main+2nd+Cross+Prakash+Nagar+Bengaluru+560021"
            target="_blank"
            rel="noopener noreferrer"
            className="ft-contact-item"
          >
            <span className="ft-contact-icon">
              <FontAwesomeIcon icon={faLocationDot} />
            </span>

            <span>
              #64-A, Silver Spring, 1st Main, 2nd Cross, Prakash Nagar,
              Bengaluru-560021, Karnataka.
            </span>
          </a>

          <a href="mailto:magraa@magraa.in" className="ft-contact-item">
            <span className="ft-contact-icon">
              <FontAwesomeIcon icon={faEnvelope} />
            </span>
            <span>magraa@magraa.in</span>
          </a>

          <a href="tel:+919448376584" className="ft-contact-item">
            <span className="ft-contact-icon">
              <FontAwesomeIcon icon={faPhone} />
            </span>
            <span>+91-9448376584</span>
          </a>
        </div>
      </div>

      {/* BOTTOM BAR */}

      <div className="ft-bottom">
        <p>© {new Date().getFullYear()} Magraa Fashions Private Limited. ALL RIGHTS RESERVED.</p>

        <p>Designed &amp; Developed by : Digitalnock India Pvt Ltd</p>

        <a href="#home">
          BACK TO TOP
          <FontAwesomeIcon icon={faArrowUp} />
        </a>
      </div>
    </footer>
  );
}
