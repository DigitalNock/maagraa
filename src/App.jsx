import { useState } from "react";
import Preloader from "./components/Preloader";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Philosophy from "./components/Philosophy";
import Product from "./components/Product";
import Collection from "./components/Collection";
import Quality from "./components/Quality";
import Gallery from "./components/Gallery";
import Testimonial from "./components/Testimonial";
import Cta from "./components/Cta";
import Footer from "./components/Footer";
import FloatingContact from "./components/FloatingContact";







export default function App() {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
<Preloader onComplete={() => setLoaded(true)} />
<Navbar start={loaded} />
<Hero start={loaded} />
<About image="/images/workshop.jpg" />
<Philosophy />
<Product />
<Collection />
<Quality />
<Gallery />
<Testimonial />
<Cta />
<Footer />
      <FloatingContact />
  </>
  );
}