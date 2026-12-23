import { useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, ArrowUpRight, Send, Check, ChevronRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Contact.css";

gsap.registerPlugin(ScrollTrigger);


/* Map isi query se search hoga. Zyada accurate pin ke liye Google Maps par
   apna exact address search karke yahan paste kar sakte ho. */
export const CONTACT = {
  address: "#64-A, Silver Spring, 1st Main, 2nd Cross, Prakash Nagar, Bengaluru-560021, Karnataka.",
  email: "magraa@magraa.in",
phone: "+91-9448376584\n+91 94484 81947",
  phoneHref: "tel:+91-9448376584",
};

export const MAP_EMBED =
  "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d7775.464142588025!2d77.559892!3d12.988981!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae3d8af0000001%3A0x6f18153302e2309c!2sMagraa%20Fashions%20Pvt.%20Ltd.!5e0!3m2!1sen!2sin!4v1797819113037!5m2!1sen!2sin";

export const MAP_OPEN =
  "https://www.google.com/maps/search/?api=1&query=Magraa+Fashions+Pvt.+Ltd.+Bengaluru";
/* Apni image /public/images/ mein rakho, jaise: public/images/banner.webp */
const BANNER_BG_IMAGE = "/images/banner.webp";

const cards = [
  {
    icon: MapPin,
    title: "Address",
    value: CONTACT.address,
    note: "Visit our office in Bengaluru.",
    href: MAP_OPEN,
    action: "Get directions",
    external: true,
  },
  {
    icon: Phone,
    title: "Phone",
    value: CONTACT.phone,
    note: "Talk to our team directly.",
    href: CONTACT.phoneHref,
    action: "Call now",
  },
  {
    icon: Mail,
    title: "Email",
    value: CONTACT.email,
    note: "For enquiries and bulk orders.",
    href: `mailto:${CONTACT.email}`,
    action: "Send an email",
  },
];

const products = [
  "Footwear Fittings",
  "Leather Goods Fittings",
  "Belt Buckles",
  "Metal Fittings",
];

const initialForm = {
  name: "",
  email: "",
  phone: "",
  product: "",
  message: "",
};

export default function Contact() {
  const pageRef = useRef(null);
  const [form, setForm] = useState(initialForm);
  const [sent, setSent] = useState(false);

  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".ct-title", { y: 46, opacity: 0, duration: 1 })
        .from(".ct-divider", { scaleX: 0, opacity: 0, duration: 0.7 }, "-=0.55")
        .from(".ct-banner-lead", { y: 22, opacity: 0, duration: 0.8 }, "-=0.4")
        .from(".ct-crumb", { y: 18, opacity: 0, duration: 0.7 }, "-=0.5");

      gsap.from(".ct-banner-bg img", { opacity: 0, duration: 1.6, ease: "power2.out" });
    }, pageRef);

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);

    return () => {
      window.removeEventListener("load", refresh);
      ctx.revert();
    };
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setSent(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Magraa enquiry: ${form.product}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nProduct: ${form.product}\n\nMessage:\n${form.message}`
    );
    setSent(true);
    window.location.href = `mailto:${CONTACT.email}?subject=${subject}&body=${body}`;
  };

  return (
    <main className="ct-page" ref={pageRef}>
      {/* LAYER 1: INNER BANNER */}
      <section className="ct-banner">
        <div className="ct-banner-bg" aria-hidden="true">
          <img src={BANNER_BG_IMAGE} alt="" />
        </div>

        <div className="ct-banner-inner">
          <h1 className="ct-title">Contact Us</h1>

          <div className="ct-divider" aria-hidden="true">
            <i></i>
            <b></b>
            <i></i>
          </div>


          <nav className="ct-crumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight size={15} />
            <span aria-current="page">Contact Us</span>
          </nav>
        </div>
      </section>

      {/* LAYER 2: ADDRESS / PHONE / EMAIL CARDS */}
      <section className="ct-cards-wrap">
        <div className="ct-cards">
          {cards.map(({ icon: Icon, title, value, note, href, action, external }) => (
            <a
              key={title}
              href={href}
              className="ct-card"
              target={external ? "_blank" : undefined}
              rel={external ? "noreferrer" : undefined}
            >
              <span className="ct-card-icon">
                <Icon size={22} strokeWidth={1.6} />
              </span>
              <h3>{title}</h3>
              <strong>{value}</strong>
              <p>{note}</p>
              <span className="ct-card-action">
                {action}
                <ArrowUpRight size={16} />
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* LAYER 3: CONTACT FORM + MAP */}
      <section className="ct-split">
        <div className="ct-split-inner">
          <div className="ct-form-panel">
            <h2>Send us a message</h2>
            <p className="ct-lead">
              Fill in the form and your email app will open with the enquiry ready to send.
            </p>

            {sent && (
              <div className="ct-success" role="status">
                <Check size={18} />
                Your enquiry is ready. Press send in your email app to finish.
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="ct-row">
                <div className="ct-field">
                  <input
                    id="ct-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Name"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="ct-field">
                  <input
                    id="ct-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="Your Phone Number"
                    value={form.phone}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="ct-field">
                <input
                  id="ct-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="Email"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="ct-field">
                <select
                  id="ct-product"
                  name="product"
                  value={form.product}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select a product</option>
                  {products.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>

              <div className="ct-field">
                <textarea
                  id="ct-message"
                  name="message"
                  rows="5"
                  placeholder="Tell us what you need"
                  value={form.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <button type="submit" className="ct-submit">
                Send enquiry
                <Send size={17} />
              </button>
            </form>
          </div>

          <div className="ct-map-panel">
            <iframe
              title="Magraa location map"
              src={MAP_EMBED}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <a
              className="ct-map-link"
              href={MAP_OPEN}
              target="_blank"
              rel="noreferrer"
            >
              <MapPin size={16} />
              Open in Google Maps
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}