import React, { useLayoutEffect, useRef, useState } from "react";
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
  faChevronDown,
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

// ---------- CONTACT / MAP DATA ----------
const MAP_QUERY =
  "64A+Silver+Spring+1st+Main+2nd+Cross+Prakash+Nagar+Bengaluru+560021";
const MAP_SRC = `https://www.google.com/maps?q=${MAP_QUERY}&output=embed`;
const MAP_LINK = `https://www.google.com/maps/search/?api=1&query=${MAP_QUERY}`;

const enquiryTypes = [
  "Footwear Fittings",
  "Leather Goods Fittings",
  "Belt Buckles",
  "Metal Fittings",
  "Logo Plates & Badges",
  "Rivets & Studs",
  "Zip Pullers",
  "Buttons",
  "Polymer Buckles",
  "Garment Accessories",
  "Key Holders",
  "Bulk / Custom Order",
  "Other",
];

const craftList = [
  "Garment Accessories",
  "Leather Goods Fittings",
  "Footwear Fittings",
];

const initialForm = {
  name: "",
  email: "",
  phone: "",
  company: "",
  type: "",
  message: "",
};

export default function Footer() {
  const footerRef = useRef(null);
  const [form, setForm] = useState(initialForm);
  const [activeTab, setActiveTab] = useState("Home");

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  // Abhi mailto khulega. Backend / EmailJS lagana ho to yahin replace karo.
  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = encodeURIComponent(`Enquiry – ${form.type}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nCompany: ${form.company}\nEnquiry type: ${form.type}\n\n${form.message}`
    );

    window.location.href = `mailto:magraa@magraa.in?subject=${subject}&body=${body}`;
  };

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

      // contact cards (form + location)
      gsap.from(".ft-card", {
        y: 50,
        opacity: 0,
        stagger: 0.18,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".ft-contact-grid",
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });

      // brand / links / QR
      gsap.from(".ft-info-block", {
        y: 35,
        opacity: 0,
        stagger: 0.12,
        duration: 0.8,
        scrollTrigger: {
          trigger: ".ft-information",
          start: "top 90%",
          toggleActions: "play none none reverse",
        },
      });

      gsap.from(".ft-tab", {
        y: 20,
        opacity: 0,
        stagger: 0.08,
        duration: 0.6,
        scrollTrigger: {
          trigger: ".ft-tabs",
          start: "top 95%",
        },
      });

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

          <a href="#footer-contact" className="ft-cta-button">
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


      {/* CONTACT GRID — FORM + LOCATION + ADDRESS */}

      <div className="ft-contact-grid" id="footer-contact">
        {/* 01 — ENQUIRY FORM */}

        <div className="ft-card ft-form-card">
          <span className="ft-card-eyebrow">01 / Get in touch</span>

          <h2>
            Send us an enquiry<span className="ft-dot">.</span>
          </h2>
          <p className="ft-sub">Tell us a little about your requirements.</p>

          <form onSubmit={handleSubmit} className="ft-form">
            <label className="ft-field">
              <span>Your Name *</span>
              <input
                name="name"
                required
                placeholder="Enter your full name"
                value={form.name}
                onChange={handleChange}
              />
            </label>

            <label className="ft-field">
              <span>Email Address *</span>
              <input
                type="email"
                name="email"
                required
                placeholder="Your email address"
                value={form.email}
                onChange={handleChange}
              />
            </label>

            <label className="ft-field">
              <span>Phone Number *</span>
              <input
                type="tel"
                name="phone"
                required
                placeholder="+91 00000 00000"
                value={form.phone}
                onChange={handleChange}
              />
            </label>

            <label className="ft-field">
              <span>Company Name</span>
              <input
                name="company"
                placeholder="Your company name"
                value={form.company}
                onChange={handleChange}
              />
            </label>

            <label className="ft-field ft-full ft-select">
              <span>Enquiry Type *</span>
              <select
                name="type"
                required
                value={form.type}
                onChange={handleChange}
              >
                <option value="" disabled>
                  Select your requirement
                </option>
                {enquiryTypes.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
              <FontAwesomeIcon icon={faChevronDown} className="ft-select-arrow" />
            </label>

            <label className="ft-field ft-full">
              <span>Your Message *</span>
              <textarea
                name="message"
                rows="2"
                required
                placeholder="Tell us about your project or requirements..."
                value={form.message}
                onChange={handleChange}
              />
            </label>

            <button type="submit" className="ft-submit">
              Send Enquiry <span>↗</span>
            </button>
          </form>
        </div>

        {/* 02 — LOCATION */}

        <div className="ft-card ft-location-card">
          <span className="ft-card-eyebrow">02 / Our location</span>

          <h2>
            Visit Our{" "}
            <em>
              Location<span className="ft-dot">.</span>
            </em>
          </h2>
          <p className="ft-sub">
            Connect with our team and discover our world of premium fashion
            accessories.
          </p>

          <div className="ft-map">
            <iframe
              title="Magraa Fashions location"
              src={MAP_SRC}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <a
              href={MAP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="ft-map-open"
            >
              Open in Maps ↗
            </a>
          </div>

          <a
            href={MAP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="ft-info-card"
          >
            <span className="ft-info-icon">
              <FontAwesomeIcon icon={faLocationDot} />
            </span>
            <div>
              <small>Our Address</small>
              <p>
                #64-A, Silver Spring, 1st Main, 2nd Cross, Prakash Nagar,
                Bengaluru – 560021, Karnataka.
              </p>
            </div>
            <span className="ft-info-arrow">↗</span>
          </a>

          <div className="ft-mini-row">
            <a href="mailto:magraa@magraa.in" className="ft-info-card ft-mini">
              <span className="ft-info-icon">
                <FontAwesomeIcon icon={faEnvelope} />
              </span>
              <div>
                <small>Email</small>
                <p>magraa@magraa.in</p>
              </div>
            </a>

            <a href="tel:+919448376584" className="ft-info-card ft-mini">
              <span className="ft-info-icon">
                <FontAwesomeIcon icon={faPhone} />
              </span>
              <div>
                <small>Call</small>
                <p>+91-9448376584</p>
              </div>
            </a>
          </div>
        </div>
      </div>

      {/* QUICK LINKS — HORIZONTAL TABS */}



      {/* BOTTOM STRIP */}

      <div className="ft-bottom-strip">
      <div className="ft-bottom">
        <p>© {new Date().getFullYear()} Magraa Fashions Private Limited. ALL RIGHTS RESERVED.</p>

        <p>Designed &amp; Developed by : Digitalnock India Pvt Ltd</p>

      </div>
      </div>
    </footer>
  );
}
