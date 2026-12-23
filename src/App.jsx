import { useState, useEffect } from "react";
import { Routes, Route, useLocation, Navigate, Link } from "react-router-dom";

// Components
import Preloader from "./components/Preloader";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Philosophy from "./components/Philosophy";
import Facilitie from "./components/Facilitie";
import Product from "./components/Product";
import Collection from "./components/Collection";
import Quality from "./components/Quality";
import Gallery from "./components/Gallery";
import Testimonial from "./components/Testimonial";
import Cta from "./components/Cta";
import Footer from "./components/Footer";
import FloatingContact from "./components/FloatingContact";

// Inner Pages
import AboutPage from "./pages/about";
import QualityPage from "./pages/Quality";
import GalleryPage from "./pages/Gallery";
import ClientPage from "./pages/client";
import ContactPage from "./pages/Contact";

// ───────────── Product Pages ─────────────

// Footwear Fittings
import FootwearBuckles from "./pages/products/FootwearFittings/FootwearBuckles";
import FootwearOrnaments from "./pages/products/FootwearFittings/FootwearOrnaments";
import FootwearLogoBrandingPlates from "./pages/products/FootwearFittings/FootwearLogoBrandingPlates";
import FootwearRivetsStuds from "./pages/products/FootwearFittings/FootwearRivetsStuds";
import LaceHolders from "./pages/products/FootwearFittings/LaceHolders";
import Trimms from "./pages/products/FootwearFittings/Trimms";

// Leather Goods Fittings
import AdjusterBuckle from "./pages/products/LeatherGoodsFittings/AdjusterBuckle";
import CircularFlatRings from "./pages/products/LeatherGoodsFittings/CircularFlatRings";
import DRings from "./pages/products/LeatherGoodsFittings/DRings";
import ElipticalRingER from "./pages/products/LeatherGoodsFittings/ElipticalRingER";
import OvalRings from "./pages/products/LeatherGoodsFittings/OvalRings";
import HandleHolder from "./pages/products/LeatherGoodsFittings/HandleHolder";
import RectangularRings from "./pages/products/LeatherGoodsFittings/RectangularRings";
import SliderRollerBuckles from "./pages/products/LeatherGoodsFittings/SliderRollerBuckles";
import HBuckles from "./pages/products/LeatherGoodsFittings/HBuckles";
import LeatherTrimms from "./pages/products/LeatherGoodsFittings/LeatherTrimms";
import EndTip from "./pages/products/LeatherGoodsFittings/EndTip";
import PlasticHook from "./pages/products/LeatherGoodsFittings/PlasticHook";
import LeatherRivetsStuds from "./pages/products/LeatherGoodsFittings/LeatherRivetsStuds";
import DogHooks from "./pages/products/LeatherGoodsFittings/DogHooks";

// Belt Bukles
import BeltBuckles from "./pages/products/BeltBukles/BeltBuckles";
import ReversibleBuckles from "./pages/products/BeltBukles/ReversibleBuckles";
import BeltBuklesTrimms from "./pages/products/BeltBukles/BeltBuklesTrimms";

// Metal Fittings
import AdjusterBuckleMetalFittings from "./pages/products/MetalFittings/AdjusterBuckleMetalFittings";
import CircularFlatrings from "./pages/products/MetalFittings/CircularFlatrings";
import MetalDRings from "./pages/products/MetalFittings/MetalDRings";
import EllipticalOvalRings from "./pages/products/MetalFittings/EllipticalOvalRings";
import MetalHandleHolder from "./pages/products/MetalFittings/MetalHandleHolder";
import MetalSliderRollerBuckles from "./pages/products/MetalFittings/MetalSliderRollerBuckles";
import Loops from "./pages/products/MetalFittings/Loops";
import MetalSuspenderBuckles from "./pages/products/MetalFittings/MetalSuspenderBuckles";
import MetalEndTip from "./pages/products/MetalFittings/MetalEndTip";
import MetalTrims from "./pages/products/MetalFittings/MetalTrims";

// Logo Plates and Badges
import BadgesEnamelPlates from "./pages/products/LogoPlatesBadges/BadgesEnamelPlates";
import BrandingLogoPlates from "./pages/products/LogoPlatesBadges/BrandingLogoPlates";

// Rivets and Studs
import RivetsAndStuds from "./pages/products/RivetsStuds/RivetsAndStuds";

// Zipp Pullers
import PlainDesignPullers from "./pages/products/ZippPullers/PlainDesignPullers";
import RubberPullers from "./pages/products/ZippPullers/RubberPullers";

// Buttons
import MetalButtons from "./pages/products/Buttons/MetalButtons";
import PolymerButtons from "./pages/products/Buttons/PolymerButtons";
import LogoEngravedButtons from "./pages/products/Buttons/LogoEngravedButtons";
import SpecialEffectButtons from "./pages/products/Buttons/SpecialEffectButtons";
import JeansButton from "./pages/products/Buttons/JeansButton";
import RubberButton from "./pages/products/Buttons/RubberButton";
import NylonElectroplatedButtons from "./pages/products/Buttons/NylonElectroplatedButtons";

// Polymer Buckles
import PolymerDRings from "./pages/products/PolymerBuckles/PolymerDRings";
import PolymerBuckle from "./pages/products/PolymerBuckles/PolymerBuckle";

// Garment Accesseries
import SingleTwoHoleStoppers from "./pages/products/GarmentAccesseries/SingleTwoHoleStoppers";
import RopeEndsBellStoppers from "./pages/products/GarmentAccesseries/RopeEndsBellStoppers";
import BeadsToggles from "./pages/products/GarmentAccesseries/BeadsToggles";
import GarmentSuspenderBuckles from "./pages/products/GarmentAccesseries/GarmentSuspenderBuckles";
import GarmentButtons from "./pages/products/GarmentAccesseries/GarmentButtons";
import BlazerPins from "./pages/products/GarmentAccesseries/BlazerPins";
import GarmentTrimms from "./pages/products/GarmentAccesseries/GarmentTrimms";

// Key Holders
import KeyFobLinks from "./pages/products/KeyHolders/KeyFobLinks";
import KeyHolders from "./pages/products/KeyHolders/KeyHolders";

// ───────────── Route Config ─────────────
// Naya product page add karna ho to bas yahan ek line add karo.
// Path + title + route teeno isi se ban jaate hain.

const SITE = "Magraa Fashions Pvt. Ltd.";

const PRODUCT_ROUTES = [
  // Footwear Fittings
  {
    path: "footwear-buckles",
    title: "Footwear Buckles",
    Component: FootwearBuckles,
  },
  {
    path: "footwear-ornaments",
    title: "Footwear Ornaments",
    Component: FootwearOrnaments,
  },
  {
    path: "footwear-logo-branding-plates",
    title: "Footwear Logo Branding Plates",
    Component: FootwearLogoBrandingPlates,
  },
  {
    path: "footwear-rivets-studs",
    title: "Footwear Rivets & Studs",
    Component: FootwearRivetsStuds,
  },
  { path: "lace-holders", title: "Lace Holders", Component: LaceHolders },
  { path: "trimms", title: "Trimms", Component: Trimms },

  // Leather Goods Fittings
  {
    path: "adjuster-buckle",
    title: "Adjuster Buckle",
    Component: AdjusterBuckle,
  },
  {
    path: "circular-flat-rings",
    title: "Circular Flat Rings",
    Component: CircularFlatRings,
  },
  { path: "d-rings", title: "D Rings", Component: DRings },
  {
    path: "eliptical-ring-er",
    title: "Eliptical Ring ER",
    Component: ElipticalRingER,
  },
  { path: "oval-rings", title: "Oval Rings", Component: OvalRings },
  { path: "handle-holders", title: "Handle Holders", Component: HandleHolder },
  {
    path: "rectangular-rings",
    title: "Rectangular Rings",
    Component: RectangularRings,
  },
  {
    path: "slider-roller-buckles",
    title: "Slider & Roller Buckles",
    Component: SliderRollerBuckles,
  },
  { path: "h-buckles", title: "H Buckles", Component: HBuckles },
  { path: "leather-trimms", title: "Leather Trimms", Component: LeatherTrimms },
  { path: "end-tip", title: "End Tip", Component: EndTip },
  { path: "plastic-hook", title: "Plastic Hook", Component: PlasticHook },
  {
    path: "leather-rivets-studs",
    title: "Leather Rivets & Studs",
    Component: LeatherRivetsStuds,
  },
  { path: "dog-hooks", title: "Dog Hooks", Component: DogHooks },

  // Belt Bukles
  { path: "belt-buckles", title: "Belt Buckles", Component: BeltBuckles },
  {
    path: "reversible-buckles",
    title: "Reversible Buckles",
    Component: ReversibleBuckles,
  },
  {
    path: "belt-bukles-trimms",
    title: "Belt Buckles Trimms",
    Component: BeltBuklesTrimms,
  },

  // Metal Fittings
  {
    path: "adjuster-buckle-metal-fittings",
    title: "Adjuster Buckle Metal Fittings",
    Component: AdjusterBuckleMetalFittings,
  },
  {
    path: "circular-flatrings",
    title: "Circular Flatrings",
    Component: CircularFlatrings,
  },
  { path: "metal-d-rings", title: "Metal D Rings", Component: MetalDRings },
  {
    path: "elliptical-oval-rings",
    title: "Elliptical / Oval Rings",
    Component: EllipticalOvalRings,
  },
  {
    path: "metal-handle-holder",
    title: "Metal Handle Holder",
    Component: MetalHandleHolder,
  },
  {
    path: "metal-slider-roller-buckles",
    title: "Metal Slider & Roller Buckles",
    Component: MetalSliderRollerBuckles,
  },
  { path: "loops", title: "Loops", Component: Loops },
  {
    path: "metal-suspender-buckles",
    title: "Metal Suspender Buckles",
    Component: MetalSuspenderBuckles,
  },
  { path: "metal-end-tip", title: "Metal End Tip", Component: MetalEndTip },
  { path: "metal-trims", title: "Metal Trims", Component: MetalTrims },

  // Logo Plates and Badges
  {
    path: "badges-enamel-plates",
    title: "Badges / Enamel Plates",
    Component: BadgesEnamelPlates,
  },
  {
    path: "branding-logo-plates",
    title: "Branding Logo Plates",
    Component: BrandingLogoPlates,
  },

  // Rivets and Studs
  {
    path: "rivets-and-studs",
    title: "Rivets and Studs",
    Component: RivetsAndStuds,
  },

  // Zipp Pullers
  {
    path: "plain-design-pullers-metal",
    title: "Plain / Design Pullers (Metal)",
    Component: PlainDesignPullers,
  },
  {
    path: "rubber-pullers-plastic",
    title: "Rubber Pullers (Plastic)",
    Component: RubberPullers,
  },

  // Buttons
  { path: "metal-buttons", title: "Metal Buttons", Component: MetalButtons },
  {
    path: "polymer-buttons",
    title: "Polymer Buttons",
    Component: PolymerButtons,
  },
  {
    path: "logo-engraved-buttons",
    title: "Logo / Engraved Buttons",
    Component: LogoEngravedButtons,
  },
  {
    path: "special-effect-combination-buttons",
    title: "Special Effect / Combination Buttons",
    Component: SpecialEffectButtons,
  },
  { path: "jeans-button", title: "Jeans Button", Component: JeansButton },
  {
    path: "rubber-button-soft",
    title: "Rubber Button (Soft)",
    Component: RubberButton,
  },
  {
    path: "nylon-electroplated-buttons",
    title: "Nylon / Electroplated Buttons",
    Component: NylonElectroplatedButtons,
  },

  // Polymer Buckles
  {
    path: "d-rings-polymer",
    title: "D Rings (Polymer)",
    Component: PolymerDRings,
  },
  {
    path: "buckles-polymer",
    title: "Buckles (Polymer)",
    Component: PolymerBuckle,
  },

  // Garment Accesseries
  {
    path: "single-two-hole-stoppers",
    title: "Single / Two Hole Stoppers",
    Component: SingleTwoHoleStoppers,
  },
  {
    path: "rope-ends-bell-stoppers",
    title: "Rope Ends / Bell Stoppers",
    Component: RopeEndsBellStoppers,
  },
  { path: "beads-toggles", title: "Beads & Toggles", Component: BeadsToggles },
  {
    path: "garment-suspender-buckles",
    title: "Garment Suspender Buckles",
    Component: GarmentSuspenderBuckles,
  },
  {
    path: "garment-buttons",
    title: "Garment Buttons",
    Component: GarmentButtons,
  },
  { path: "blazer-pins", title: "Blazer Pins", Component: BlazerPins },
  { path: "garment-trimms", title: "Garment Trimms", Component: GarmentTrimms },

  // Key Holders
  { path: "key-fob-links", title: "Key Fob Links", Component: KeyFobLinks },
  { path: "key-holders", title: "Key Holders", Component: KeyHolders },
];

const PAGE_TITLES = {
  "/": `${SITE} | Premium Fashion Accessories`,
  "/about": `About Us | ${SITE}`,
  "/quality": `Quality | ${SITE}`,
  "/gallery": `Gallery | ${SITE}`,
  "/clients": `Our Clients | ${SITE}`,
  "/contact": `Contact Us | ${SITE}`,
  ...Object.fromEntries(
    PRODUCT_ROUTES.map(({ path, title }) => [
      `/products/${path}`,
      `${title} | ${SITE}`,
    ]),
  ),
};

// Preloader control
let preloaderPlayed = false;

// PAGE TITLE
function PageTitle() {
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = PAGE_TITLES[pathname] || SITE;
  }, [pathname]);

  return null;
}

// HOME PAGE
function Home({ loaded }) {
  return (
    <>
      <Hero start={loaded} />

      {/* Home About Section */}
      <About image="/images/workshop.jpg" />

      <Philosophy />
      <Facilitie />
      <Product />
      <Collection />
      <Quality />
      <Gallery />
      <Testimonial />
      <Cta />
    </>
  );
}

// SCROLL TO TOP
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

// NOT FOUND PAGE
function NotFound() {
  return (
    <section className="not-found">
      <h1>404</h1>
      <h2>Page Not Found</h2>
      <p>The page you are looking for does not exist.</p>

      <Link to="/">Back to Home</Link>
    </section>
  );
}

// MAIN APP
export default function App() {
  const { pathname } = useLocation();

  const [showPreloader, setShowPreloader] = useState(
    () => pathname === "/" && !preloaderPlayed,
  );

  const [loaded, setLoaded] = useState(
    () => pathname !== "/" || preloaderPlayed,
  );

  // Preloader complete
  const handleComplete = () => {
    preloaderPlayed = true;
    setLoaded(true);
    setShowPreloader(false);
  };

  return (
    <>
      {/* PRELOADER */}
      {showPreloader && <Preloader onComplete={handleComplete} />}

      {/* NAVBAR */}
      <Navbar />

      {/* PAGE TITLE */}
      <PageTitle />

      {/* SCROLL RESET */}
      <ScrollToTop />

      {/* ALL ROUTES */}
      <Routes>
        {/* HOME */}
        <Route path="/" element={<Home loaded={loaded} />} />

        {/* INNER PAGES */}
        <Route path="/about" element={<AboutPage />} />
        <Route path="/quality" element={<QualityPage />} />

        {/* ALL PRODUCT PAGES */}
        {PRODUCT_ROUTES.map(({ path, Component }) => (
          <Route
            key={path}
            path={`/products/${path}`}
            element={<Component />}
          />
        ))}

        {/* GALLERY */}
        <Route path="/gallery" element={<GalleryPage />} />

        {/* CLIENTS */}
        <Route path="/clients" element={<ClientPage />} />

        {/* OLD CLIENT URL */}
        <Route path="/client" element={<Navigate to="/clients" replace />} />

        {/* CONTACT */}
        <Route path="/contact" element={<ContactPage />} />

        {/* 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>

      {/* FOOTER */}
      <Footer />

      {/* FLOATING CONTACT */}
      <FloatingContact />
    </>
  );
}
