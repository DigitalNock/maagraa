import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Pause, Play } from "lucide-react";
import "./Collection.css";

gsap.registerPlugin(ScrollTrigger);

/* test ke liye Mixkit ka sewing machine video. Live site par apna ya licensed video lagao */
const VIDEO_SRC = "https://assets.mixkit.co/videos/45527/45527-720.mp4";
const reduceMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function Collection() {
  const rootRef = useRef(null);
  const videoRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [playing, setPlaying] = useState(() => !reduceMotion());

  useLayoutEffect(() => {
    const mm = gsap.matchMedia(rootRef);

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top top",
          end: "+=220%",
          scrub: 1,
          pin: true,
          anticipatePin: 1,
        },
      });

      // brand ke letters ke andar se guzar kar poora video khulta hai
      tl.fromTo(
        ".col-word",
        { scale: 1, svgOrigin: "500 300" },
        { scale: 45, svgOrigin: "500 300", duration: 3, ease: "power3.in" },
        0
      )
        .fromTo(".col-video", { scale: 1.3 }, { scale: 1, duration: 3.4, ease: "none" }, 0)
        .to(".col-mask", { autoAlpha: 0, duration: 0.8 }, 2.3)
        .to({}, { duration: 0.8 }); // poora video thodi der ruke
    });

    const watcher = new IntersectionObserver(([entry]) =>
      setVisible(entry.isIntersecting)
    );
    watcher.observe(rootRef.current);

    return () => {
      watcher.disconnect();
      mm.revert();
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (visible && playing) {
      video.muted = true;
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [visible, playing]);

  return (
    <section id="collection" className="col" ref={rootRef} aria-label="Magraa video">
      <div className="col-screen">
        <video
          ref={videoRef}
          className="col-video"
          src={VIDEO_SRC}
          muted
          loop
          playsInline
          preload="metadata"
        />

        {/* navy parda jisme se sirf letters ke andar video dikhta hai */}
        <svg className="col-mask" viewBox="0 0 1000 600" aria-hidden="true">
          <defs>
            <mask id="col-cut" maskUnits="userSpaceOnUse" x="-2000" y="-2000" width="5000" height="5000">
              <rect x="-2000" y="-2000" width="5000" height="5000" fill="#fff" />
              <text
                className="col-word"
                x="500"
                y="300"
                textAnchor="middle"
                dominantBaseline="central"
                textLength="920"
                lengthAdjust="spacingAndGlyphs"
                fill="#000"
              >
                MAGRAA
              </text>
            </mask>
          </defs>
          <rect x="-2000" y="-2000" width="5000" height="5000" fill="#071a30" mask="url(#col-cut)" />
        </svg>

        <button
          type="button"
          className="col-toggle"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? "Pause video" : "Play video"}
        >
          {playing ? <Pause size={20} /> : <Play size={20} />}
        </button>
      </div>
    </section>
  );
}
