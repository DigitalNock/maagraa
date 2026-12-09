
import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { faPhone } from "@fortawesome/free-solid-svg-icons";
import "./FloatingContact.css";

export default function FloatingContact() {
  const phoneNumber = "919448376584";

  return (
    <div className="floating-contact">

      {/* WHATSAPP BUTTON - DESKTOP & MOBILE */}

      <a
        href={`https://wa.me/${phoneNumber}`}
        className="floating-whatsapp"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <FontAwesomeIcon icon={faWhatsapp} />
        <span className="floating-tooltip">Chat with us</span>
      </a>

      {/* CALL BUTTON - MOBILE ONLY */}

      <a
        href={`tel:+${phoneNumber}`}
        className="floating-call"
        aria-label="Call MAGRAA"
      >
        <FontAwesomeIcon icon={faPhone} />
        <span>CALL US</span>
      </a>

    </div>
  );
}
