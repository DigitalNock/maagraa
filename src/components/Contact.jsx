
import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Contact.css";

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".contact-heading > *", {
        y: 45,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".contact-section",
          start: "top 78%",
        },
      });

      gsap.from(".contact-form-card", {
        x: -55,
        opacity: 0,
        duration: 1.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".contact-grid",
          start: "top 80%",
        },
      });

      gsap.from(".contact-map-card", {
        x: 55,
        opacity: 0,
        duration: 1.1,
        delay: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".contact-grid",
          start: "top 80%",
        },
      });

      gsap.from(".contact-bottom", {
        y: 25,
        opacity: 0,
        duration: 0.8,
        scrollTrigger: {
          trigger: ".contact-bottom",
          start: "top 95%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    const form = e.currentTarget;
    const data = new FormData(form);

    const subject = encodeURIComponent(
      `Website Enquiry - ${data.get("name")}`
    );

    const body = encodeURIComponent(
      `Name: ${data.get("name")}
Email: ${data.get("email")}
Phone: ${data.get("phone")}
Company: ${data.get("company")}
Enquiry Type: ${data.get("enquiry")}
Message: ${data.get("message")}`
    );

    window.location.href =
      `mailto:magraa@magraa.in?subject=${subject}&body=${body}`;
  };

  return (
    <section className="contact-section" id="contact" ref={sectionRef}>
      <div className="contact-container">

        {/* SECTION HEADING */}

        <div className="contact-heading">

          <span className="contact-eyebrow">
            <span className="eyebrow-line"></span>
            LET'S CONNECT WITH MAGRAA
          </span>

          <h2>
            Let's Create
            <span> Something Exceptional.</span>
          </h2>

          <p>
            Have a product idea or looking for a reliable manufacturing
            partner? Let's discuss your next project.
          </p>

        </div>

        {/* MAIN GRID */}

        <div className="contact-grid">

          {/* LEFT FORM */}

          <div className="contact-form-card">

            <div className="form-top">

              <div>
                <span className="form-number">
                  01 / GET IN TOUCH
                </span>

                <h3>
                  Send us an enquiry<span>.</span>
                </h3>

                <p>
                  Tell us a little about your requirements.
                </p>
              </div>

              <div className="form-icon">↗</div>

            </div>

            <form
              className="premium-contact-form"
              onSubmit={handleSubmit}
            >

              <div className="form-row">

                <div className="form-field">
                  <label>YOUR NAME *</label>

                  <input
                    type="text"
                    name="name"
                    placeholder="Enter your full name"
                    required
                  />
                </div>

                <div className="form-field">
                  <label>EMAIL ADDRESS *</label>

                  <input
                    type="email"
                    name="email"
                    placeholder="Your email address"
                    required
                  />
                </div>

              </div>

              <div className="form-row">

                <div className="form-field">
                  <label>PHONE NUMBER *</label>

                  <input
                    type="tel"
                    name="phone"
                    placeholder="+91 00000 00000"
                    required
                  />
                </div>

                <div className="form-field">
                  <label>COMPANY NAME</label>

                  <input
                    type="text"
                    name="company"
                    placeholder="Your company name"
                  />
                </div>

              </div>

              <div className="form-field">
                <label>ENQUIRY TYPE *</label>

                <select
                  name="enquiry"
                  required
                  defaultValue=""
                >
                  <option value="" disabled>
                    Select your requirement
                  </option>

                  <option>Garment Accessories</option>
                  <option>Leather Goods Accessories</option>
                  <option>Footwear Fittings</option>
                  <option>Metal Fittings</option>
                  <option>Custom Manufacturing</option>
                  <option>Other Enquiry</option>
                </select>
              </div>

              <div className="form-field">
                <label>YOUR MESSAGE *</label>

                <textarea
                  name="message"
                  rows="4"
                  placeholder="Tell us about your project or requirements..."
                  required
                ></textarea>
              </div>

              <button className="contact-submit" type="submit">
                <span>Send Enquiry</span>
                <span className="submit-arrow">↗</span>
              </button>

              <div className="form-bottom-note">
                <span className="note-dot"></span>
                We look forward to hearing from you.
              </div>

            </form>
          </div>

          {/* RIGHT LOCATION */}

          <div className="contact-map-card">

            <div className="map-top-content">

              <span className="form-number">
                02 / OUR LOCATION
              </span>

              <h3>
                Visit Our <span>Location.</span>
              </h3>

              <p>
                Connect with our team and discover our world of
                premium fashion accessories.
              </p>

            </div>

            <div className="map-frame">

              <iframe
                title="Magraa Fashions Private Limited"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.7316781585164!2d77.55769341430451!3d12.989006118011762!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae3d8af0000001%3A0x6f18153302e2309c!2sMagraa%20Fashions%20Pvt.%20Ltd.!5e0!3m2!1sen!2sin!4v1670932999089!5m2!1sen!2sin"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              ></iframe>

              <div className="map-label">

                <span className="map-pin">⌖</span>

                <div>
                  <strong>Magraa Fashions Private Limited</strong>
                  <small>Bengaluru, Karnataka</small>
                </div>

              </div>

            </div>

            <div className="contact-location-info">

              <div className="location-icon">⌖</div>

              <div className="location-details">

                <span>OUR ADDRESS</span>

                <p>
                  #64-A, Silver Spring, 1st Main, 2nd Cross,
                  Prakash Nagar, Bengaluru – 560021, Karnataka.
                </p>

              </div>

              <a
                href="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.7316781585164!2d77.55769341430451!3d12.989006118011762!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae3d8af0000001%3A0x6f18153302e2309c!2sMagraa%20Fashions%20Pvt.%20Ltd.!5e0!3m2!1sen!2sin!4v1670932999089!5m2!1sen!2sin"
                target="_blank"
                rel="noreferrer"
                className="direction-link"
                aria-label="Get directions"
              >
                ↗
              </a>

            </div>

            <div className="contact-direct-info">

              <a href="tel:+919448376584">
                <span>CALL US</span>
                +91 94483 76584
              </a>

              <a href="mailto:magraa@magraa.in">
                <span>EMAIL US</span>
                magraa@magraa.in
              </a>

            </div>

            <div className="map-footer">
              <span>MON – SUN</span>
              <span>09:00 AM – 08:00 PM</span>
            </div>

          </div>
        </div>

        {/* BOTTOM TEXT */}

        <div className="contact-bottom">
          <span>MAGRAA FASHIONS PRIVATE LIMITED</span>
          <span>CRAFTING QUALITY. CREATING POSSIBILITIES.</span>
        </div>

      </div>
    </section>
  );
};

export default Contact;
