import { ArrowUpRight } from "lucide-react";
import "./About.css";

const CARDS = [
  {
    title: "Garment Accessories",
    text: "Explore an exclusive range of buttons, zippers, labels, buckles and decorative trims designed to enhance the identity of every garment.",
    image:
      "images/about/1.webp",
    alt: "Garment accessories and textile details",
    color: "#e4eef8", // ice blue
  },
  {
    title: "Leather Goods Accessories",
    text: "From elegant buckles and metal fittings to D-rings, hooks and studs, our accessories bring sophistication to leather products.",
    image:
      "images/about/2.webp",
    alt: "Leather goods and premium accessories",
    color: "#d3d9e0", // brushed silver
  },
  {
    title: "Footwear Accessories",
    text: "Discover stylish eyelets, shoe ornaments, buckles and footwear components developed to combine durability, functionality and design.",
    image:
      "images/about/3.webp",
    alt: "Footwear and fashion accessories",
    color: "#bfe0f6", // sky blue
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
            Magraa Fashions Pvt. Ltd is one of the reputed manufacturers
            of World-Class Fashion Accessories for Garments, Leather
            Goods & Footwear. Our expertise in this field has seen us
            grow from strength to strength solely due to our firm belief
            in quality products that are always in line with the latest fashions.
          </p>

          <a href="/about-us" className="about__link">
            Read More
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>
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

            <a href="/products" className="about__card-link">
              Explore Collection
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
