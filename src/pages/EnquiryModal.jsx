import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import "./EnquiryModal.css";

/* Yahan apni form API ka URL daaliye (apna backend, Formspree, etc.).
   Jab tak ye khali hai, form send NAHI hoga. */
const ENDPOINT = "";

export default function EnquiryModal({ product = "", onClose }) {
  const [status, setStatus] = useState("idle"); // idle | sending | error
  const boxRef = useRef(null);
  const firstRef = useRef(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  /* focus, Esc, Tab trap, scroll lock */
  useEffect(() => {
    const opener = document.activeElement;
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    firstRef.current?.focus();

    const onKey = (e) => {
      if (e.key === "Escape") closeRef.current();
      if (e.key !== "Tab") return;
      const els = boxRef.current.querySelectorAll(
        "button:not(:disabled), input, textarea"
      );
      const first = els[0];
      const last = els[els.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = oldOverflow;
      opener?.focus?.();
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setStatus("sending");
    try {
      if (!ENDPOINT) throw new Error("ENDPOINT is not set");
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(`Request failed: ${res.status}`);
      closeRef.current(); /* send ho gaya to popup band */
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };

  return createPortal(
    <div
      className="adjb-enq"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className="adjb-enq-box"
        role="dialog"
        aria-modal="true"
        aria-labelledby="adjb-enq-title"
        ref={boxRef}
      >
        <button type="button" className="adjb-enq-close" onClick={onClose} aria-label="Close">
          <X size={20} />
        </button>

        <h2 id="adjb-enq-title" style={{ marginBottom: 18 }}>
          Please Fill this Form to Get Quotation
        </h2>

        <form onSubmit={handleSubmit}>
          <label>
            Name
            <input ref={firstRef} name="name" autoComplete="name" required />
          </label>
          <label>
            Phone number
            <input
              name="phone"
              type="tel"
              autoComplete="tel"
              pattern="[0-9+\s\-]{10,15}"
              title="Enter 10 to 15 digits"
              required
            />
          </label>
          <label>
            Email ID 
            <input name="email" type="email" autoComplete="email" />
          </label>
          <label>
            Product name
            <input name="product" defaultValue={product} readOnly={Boolean(product)} required />
          </label>
          <label>
            Write a message
            <textarea name="message" rows={4} />
          </label>

          {status === "error" && (
            <p className="adjb-enq-error" role="alert">
              Your enquiry was not sent. Please try again.
            </p>
          )}

          <button type="submit" className="adjb-enq-submit" disabled={status === "sending"}>
            {status === "sending" ? "Sending..." : "Submit"}
          </button>
        </form>
      </div>
    </div>,
    document.body
  );
}
