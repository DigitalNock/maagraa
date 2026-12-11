import { useState } from "react";
import "./Footer.css";

/* ---- edit these to match your project ---- */
const LOGO = "/logo.png";        // public/images/...
const BG = "/images/footer-bg.jpg";            // footer background photo
const ENQUIRY_ENDPOINT = "/api/enquiry";       // your Node.js route

const PHONE_LABEL = "+91-9448376584";
const PHONE_HREF = "tel:+919448376584";
const EMAIL = "magraa@magraa.in";
const ADDRESS =
  "#64-A, Silver Spring, 1st Main, 2nd Cross, Prakash Nagar, Bengaluru – 560021, Karnataka.";
const MAP_QUERY = encodeURIComponent(
  "Magraa Fashions Pvt Ltd, Prakash Nagar, Bengaluru 560021"
);
const MAP_EMBED = `https://www.google.com/maps?q=${MAP_QUERY}&output=embed`;
const MAP_OPEN = `https://www.google.com/maps/search/?api=1&query=${MAP_QUERY}`;

const EXPLORE = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Quality", href: "#quality" },
  { label: "Products", href: "#products" },
  { label: "Gallery", href: "#gallery" },
  { label: "Clients", href: "#clients" },
  { label: "Contact Us", href: "#contact" },
];

const ENQUIRY_TYPES = [
  "Garment Accessories",
  "Leather Goods Accessories",
  "Footwear Accessories",
  "Custom Metal Fittings",
  "Other",
];

/* ---- small inline icons (no extra package needed) ---- */
const Icon = ({ children, ...props }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    {...props}
  >
    {children}
  </svg>
);

const PhoneIcon = () => (
  <Icon>
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </Icon>
);
const MailIcon = () => (
  <Icon>
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </Icon>
);
const PinIcon = () => (
  <Icon>
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </Icon>
);
const ArrowIcon = () => (
  <Icon>
    <line x1="7" y1="17" x2="17" y2="7" />
    <polyline points="7 7 17 7 17 17" />
  </Icon>
);
const ChevronIcon = () => (
  <Icon>
    <polyline points="6 9 12 15 18 9" />
  </Icon>
);
const FacebookIcon = () => (
  <Icon>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </Icon>
);
const InstagramIcon = () => (
  <Icon>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </Icon>
);
const LinkedinIcon = () => (
  <Icon>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </Icon>
);
const WhatsappIcon = () => (
  <Icon>
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
  </Icon>
);

const SOCIALS = [
  { name: "Facebook", href: "#", Cmp: FacebookIcon },
  { name: "Instagram", href: "#", Cmp: InstagramIcon },
  { name: "LinkedIn", href: "#", Cmp: LinkedinIcon },
  { name: "WhatsApp", href: "https://wa.me/919448376584", Cmp: WhatsappIcon },
];

const EMPTY = { name: "", phone: "", type: "", message: "" };

export default function Footer() {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const onChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch(ENQUIRY_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Request failed");
      setForm(EMPTY);
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  return (
    <footer
      className="ft-section"
      id="footer"
      style={{ "--ft-bg-image": `url(${BG})` }}
    >
      <div className="ft-main">
        {/* ---------- 1. Brand ---------- */}
        <div className="ft-col ft-brand">
          <a href="#home" className="ft-logo" aria-label="Magraa Fashions">
            <img src={LOGO} alt="Magraa Accessories with Passion" />
          </a>

          <p className="ft-about">
            Magraa Fashions delivers premium fashion accessories for garments,
            leather goods and footwear — buckles, rivets, zip pullers, logo
            plates and custom metal fittings. Crafted with precision.
            Accessories with passion.
          </p>

          <h4 className="ft-heading">Follow Us</h4>
          <ul className="ft-socials">
            {SOCIALS.map(({ name, href, Cmp }) => (
              <li key={name}>
                <a
                  className={`ft-social ft-social--${name.toLowerCase()}`}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                >
                  <Cmp />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* ---------- 2. Explore ---------- */}
        <nav className="ft-col ft-links" aria-label="Footer">
          <h4 className="ft-heading">Quick Links</h4>
          <ul>
            {EXPLORE.map((l) => (
              <li key={l.label}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        {/* ---------- 3. Quick Enquiry (card) ---------- */}
        <div className="ft-col ft-enquiry">
          <div className="ft-panel">
            <h4 className="ft-eyebrow">Quick Enquiry</h4>

            <form className="ft-qform" onSubmit={onSubmit}>
              <label className="ft-field">
                <span>Your name *</span>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={form.name}
                  onChange={onChange}
                  autoComplete="name"
                  required
                />
              </label>

              <label className="ft-field">
                <span>Phone number *</span>
                <input
                  type="tel"
                  name="phone"
                  placeholder="+91 00000 00000"
                  value={form.phone}
                  onChange={onChange}
                  autoComplete="tel"
                  required
                />
              </label>

              <label className="ft-field ft-select ft-full">
                <span>Enquiry type *</span>
                <select
                  name="type"
                  value={form.type}
                  onChange={onChange}
                  required
                >
                  <option value="" disabled>
                    Select your requirement
                  </option>
                  {ENQUIRY_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
                <i className="ft-select-arrow">
                  <ChevronIcon />
                </i>
              </label>

                            <label className="ft-field ft-select ft-full">
                                <span>Email Id *</span>
                <input
                  type="tel"
                  name="Email"
                  placeholder="Your Email Address"
                  value={form.phone}
                  onChange={onChange}
                  autoComplete="tel"
                  required
                />
</label>
              



              <label className="ft-field ft-full">
                <span>Your message *</span>
                <textarea
                  name="message"
                  rows="2"
                  placeholder="Tell us about your requirement..."
                  value={form.message}
                  onChange={onChange}
                  required
                />
              </label>

              <div className="ft-full ft-submit-row">
                <button
                  type="submit"
                  className="ft-submit"
                  disabled={status === "sending"}
                >
                  {status === "sending" ? "Sending..." : "Send Enquiry"}
                  <ArrowIcon />
                </button>

                <p
                  className={`ft-status ft-status--${status}`}
                  role="status"
                  aria-live="polite"
                >
                  {status === "sent" && "Thank you! We will contact you soon."}
                  {status === "error" && "Something went wrong. Please try again."}
                </p>
              </div>
            </form>
          </div>
        </div>

        {/* ---------- 4. Contact Us (card) ---------- */}
        <div className="ft-col ft-contact">
          <div className="ft-panel">
            <h4 className="ft-eyebrow">Contact Us</h4>

            <div className="ft-minimap">
              <iframe
                title="Magraa Fashions location"
                src={MAP_EMBED}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
              <a
                className="ft-minimap-open"
                href={MAP_OPEN}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open in Maps <ArrowIcon />
              </a>
            </div>

            <a
              className="ft-info ft-info--address"
              href={MAP_OPEN}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="ft-info-ico">
                <PinIcon />
              </span>
              <span className="ft-info-text">
                <small>Our address</small>
                <span>{ADDRESS}</span>
              </span>
              <span className="ft-info-go" aria-hidden="true">
                <ArrowIcon />
              </span>
            </a>

            <div className="ft-info-row">
              <a className="ft-info" href={`mailto:${EMAIL}`}>
                <span className="ft-info-ico">
                  <MailIcon />
                </span>
                <span className="ft-info-text">
                  <small>Email</small>
                  <span>{EMAIL}</span>
                </span>
              </a>

              <a className="ft-info" href={PHONE_HREF}>
                <span className="ft-info-ico">
                  <PhoneIcon />
                </span>
                <span className="ft-info-text">
                  <small>Call</small>
                  <span>{PHONE_LABEL}</span>
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ---------- bottom strip ---------- */}
      <div className="ft-bottom-strip">
        <div className="ft-bottom">
          <p>
            © {new Date().getFullYear()} Magraa Fashions Private Limited. ALL
            RIGHTS RESERVED.
          </p>
          <p>Designed &amp; Developed by : Digitalnock India Pvt Ltd</p>
        </div>
      </div>
    </footer>
  );
}
