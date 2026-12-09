import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronDown, ChevronRight, Menu, X } from "lucide-react";
import { BRAND, PRODUCTS, slug } from "./products";
import "./Navbar.css";

export default function Navbar() {
  const [menu, setMenu] = useState(false);
  const [drop, setDrop] = useState(false);
  const [active, setActive] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const ref = useRef(null);

  const close = () => { setMenu(false); setDrop(false); setActive(null); };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    const onOutside = (e) => !ref.current.contains(e.target) && close();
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

  // Mouse click se hover wala menu band nahi hoga; touch/keyboard par toggle
  const toggleDrop = (e) => {
    setDrop(isMouse(e) || !drop);
    setActive(null);
  };
  const toggleCategory = (e, name) =>
    setActive(!isMouse(e) && active === name ? null : name);

  return (
    <header ref={ref} className={`nav ${scrolled ? "nav--scrolled" : ""}`}
            onKeyDown={(e) => e.key === "Escape" && close()}>
<a href="#home" className="nav__brand" onClick={close}>
  <img src="/logo.png" alt={BRAND} className="nav__logo" />
</a>
      <button type="button" className="nav__toggle" onClick={() => setMenu(!menu)}
              aria-label="Menu" aria-expanded={menu}>
        {menu ? <X /> : <Menu />}
      </button>

      <nav className={`nav__menu ${menu ? "is-open" : ""}`}>
        <a className="nav__item" href="#home" onClick={close}>Home</a>
        <a className="nav__item" href="#about" onClick={close}>About</a>
        <a className="nav__item" href="#industries" onClick={close}>Quality</a>

        <div className="nav__drop"
             onPointerEnter={mouse(() => setDrop(true))}
             onPointerLeave={mouse(() => { setDrop(false); setActive(null); })}>
          <button type="button" className="nav__item" onClick={toggleDrop} aria-expanded={drop}>
            Products <ChevronDown size={15} className="nav__chevron" />
          </button>

          <div className={`nav__panel ${drop ? "is-open" : ""}`}>
            {PRODUCTS.map(({ name, items }) => (
              <div key={name} className="nav__group"
                   onPointerEnter={mouse(() => setActive(name))}>
                <button type="button"
                        className={`nav__category ${active === name ? "is-active" : ""}`}
                        aria-expanded={active === name}
                        onClick={(e) => toggleCategory(e, name)}>
                  {name} <ChevronRight size={15} />
                </button>
                {active === name && (
                  <div className="nav__sub">
                    {items.map((item) => (
                      <a key={item} href={`#${slug(name)}`} onClick={close}>{item}</a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
        <a className="nav__item" href="#industries" onClick={close}>Gallery</a>

        <a className="nav__item" href="#industries" onClick={close}>Clients</a>
                <a className="nav__item" href="#industries" onClick={close}>Contact Us</a>

        <a className="nav__cta" href="#contact" onClick={close}>
          Send Enquiry <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </nav>
    </header>
  );
}
