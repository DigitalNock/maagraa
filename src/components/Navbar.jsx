import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ChevronDown, ChevronRight, Menu, X } from "lucide-react";
import { BRAND, PRODUCTS, itemName, itemSlug } from "./products";
import "./Navbar.css";

export default function Navbar() {
  const [menu, setMenu] = useState(false);
  const [drop, setDrop] = useState(false);
  const [active, setActive] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const ref = useRef(null);

  const close = () => {
    setMenu(false);
    setDrop(false);
    setActive(null);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    const onOutside = (e) =>
      ref.current && !ref.current.contains(e.target) && close();

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("pointerdown", onOutside);

    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("pointerdown", onOutside);
    };
  }, []);

  const mouse = (fn) => (e) => e.pointerType === "mouse" && fn();
  const isMouse = (e) => e.nativeEvent.pointerType === "mouse";

  // Mouse par hover se menu khulta hai; touch/keyboard par click se toggle
  const toggleDrop = (e) => {
    setDrop(isMouse(e) || !drop);
    setActive(null);
  };

  const toggleCategory = (e, name) =>
    setActive(!isMouse(e) && active === name ? null : name);

  return (
    <header
      ref={ref}
      className={`nav ${scrolled ? "nav--scrolled" : ""}`}
      onKeyDown={(e) => e.key === "Escape" && close()}
    >
      <Link to="/" className="nav__brand" onClick={close}>
        <img src="/logo.png" alt={BRAND} className="nav__logo" />
      </Link>

      <button
        type="button"
        className="nav__toggle"
        onClick={() => setMenu(!menu)}
        aria-label="Menu"
        aria-expanded={menu}
      >
        {menu ? <X /> : <Menu />}
      </button>

      <nav className={`nav__menu ${menu ? "is-open" : ""}`}>
        <Link className="nav__item" to="/" onClick={close}>Home</Link>
        <Link className="nav__item" to="/about" onClick={close}>About</Link>
        <Link className="nav__item" to="/quality" onClick={close}>Quality</Link>

        <div
          className="nav__drop"
          onPointerEnter={mouse(() => setDrop(true))}
          onPointerLeave={mouse(() => {
            setDrop(false);
            setActive(null);
          })}
        >
          <button
            type="button"
            className="nav__item"
            onClick={toggleDrop}
            aria-expanded={drop}
          >
            Products <ChevronDown size={15} className="nav__chevron" />
          </button>

          <div className={`nav__panel ${drop ? "is-open" : ""}`}>
            {PRODUCTS.map(({ name, items }) => (
              <div
                key={name}
                className="nav__group"
                onPointerEnter={mouse(() => setActive(name))}
              >
                <button
                  type="button"
                  className={`nav__category ${active === name ? "is-active" : ""}`}
                  aria-expanded={active === name}
                  onClick={(e) => toggleCategory(e, name)}
                >
                  {name} <ChevronRight size={15} />
                </button>

                {active === name && (
                  <div className="nav__sub">
                    {items.map((item) => (
                      <Link
                        key={`${name}-${itemSlug(item)}`}
                        to={`/products/${itemSlug(item)}`}
                        onClick={close}
                      >
                        {itemName(item)}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <Link className="nav__item" to="/gallery" onClick={close}>Gallery</Link>
        <Link className="nav__item" to="/clients" onClick={close}>Clients</Link>
        <Link className="nav__item" to="/contact" onClick={close}>Contact Us</Link>

        <Link className="nav__cta" to="/contact" onClick={close}>
          Send Enquiry <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </nav>
    </header>
  );
}
