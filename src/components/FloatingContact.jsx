import React, { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { faPhone, faArrowUp } from "@fortawesome/free-solid-svg-icons";
import "./FloatingContact.css";

const RING_RADIUS = 22;
const RING_LENGTH = 2 * Math.PI * RING_RADIUS;

export default function FloatingContact() {
  const phoneNumber = "919448376584";

  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  // scroll ke saath button dikhao + progress ring bharo
  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const y = window.scrollY || doc.scrollTop;

      setVisible(y > 400);
      setProgress(max > 0 ? Math.min(y / max, 1) : 0);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const scrollToTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <div className="floating-contact">
      {/* Mobile: neeche fixed footer bar (Call + WhatsApp, horizontal).
          Desktop: sirf WhatsApp ka floating gola, Call chhupa rehta hai. */}
      <div className="floating-dock">
        <a
          href={`tel:+${phoneNumber}`}
          className="floating-call"
          aria-label="Call MAGRAA"
        >
          <FontAwesomeIcon icon={faPhone} />
          <span className="floating-label">Call Us</span>
        </a>

        <a
          href={`https://wa.me/${phoneNumber}`}
          className="floating-whatsapp"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
        >
          <FontAwesomeIcon icon={faWhatsapp} />
          <span className="floating-label">WhatsApp</span>
          <span className="floating-tooltip">Chat with us</span>
        </a>
      </div>

      {/* SCROLL TO TOP - DESKTOP & MOBILE */}
      <button
        type="button"
        className={`floating-top${visible ? " is-visible" : ""}`}
        onClick={scrollToTop}
        aria-label="Scroll to top"
        tabIndex={visible ? 0 : -1}
      >
        <svg className="floating-top__ring" viewBox="0 0 48 48" aria-hidden="true">
          <circle className="floating-top__track" cx="24" cy="24" r={RING_RADIUS} />
          <circle
            className="floating-top__progress"
            cx="24"
            cy="24"
            r={RING_RADIUS}
            strokeDasharray={RING_LENGTH}
            strokeDashoffset={RING_LENGTH * (1 - progress)}
          />
        </svg>
        <FontAwesomeIcon icon={faArrowUp} className="floating-top__icon" />
      </button>
    </div>
  );
}
