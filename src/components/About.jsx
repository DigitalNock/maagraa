import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import "./About.css";

const CARDS = [
  {
    title: "Garment Accessories",
    text: "Explore an exclusive range of buttons, zippers, labels, buckles and decorative trims designed to enhance the identity of every garment.",
    image: "/images/about/1.webp",
    alt: "Garment accessories and textile details",
    color: "#e4eef8", // ice blue
    link: "/products/garment-buttons",
  },
  {
    title: "Leather Goods Accessories",
    text: "From elegant buckles and metal fittings to D-rings, hooks and studs, our accessories bring sophistication to leather products.",
    image: "/images/about/2.webp",
    alt: "Leather goods and premium accessories",
    color: "#d3d9e0", // brushed silver
    link: "/products/d-rings",
  },
  {
    title: "Footwear Accessories",
    text: "Discover stylish eyelets, shoe ornaments, buckles and footwear components developed to combine durability, functionality and design.",
    image: "/images/about/3.webp",
    alt: "Footwear and fashion accessories",
    color: "#bfe0f6", // sky blue
    link: "/products/footwear-buckles",
  },
];

export default function About() {
  return (
    <section className="about" id="about">
      {/* About Introduction */}
      <div className="about__intro">
        <h2>Welcome to Magraa Fashions Pvt. Ltd.</h2>

        <div>
          <p>
            Magraa Fashions bridges fashion-forward aesthetics with
            industrial-grade functionality. Backed by nearly 35+ years of
            manufacturing expertise, we engineer an extensive catalogue of
            5,000+ products. Operating out of an expanded, state-of-the-art
            manufacturing facility in Electronic City, Bengaluru — one of
            India&apos;s leading industrial hubs—we transform raw materials into
            durable, stylish components that elevate Fashion products across
            global markets.
          </p>

          <Link to="/about" className="about__link">
            Read More
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Product Category Cards */}
      <div className="about__stack">
        {CARDS.map((c, i) => (
          <article
            className="about__card"
            key={c.title}
            style={{ "--i": i, backgroundColor: c.color }}
          >
            <h3>{c.title}</h3>

            {c.subtitle && (
              <span className="about__subtitle">{c.subtitle}</span>
            )}

            <p>{c.text}</p>

            <img
              src={c.image}
              alt={c.alt}
              loading="lazy"
              onError={(e) => {
                e.currentTarget.style.backgroundColor = "#c5d3e2";
                e.currentTarget.style.objectFit = "contain";
              }}
            />

            <Link to={c.link} className="about__card-link">
              Explore Collection
              <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
