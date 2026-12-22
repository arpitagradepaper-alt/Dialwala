import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { Reveal, SectionHead } from "./ui.jsx";
import { testimonials as items } from "../data/testimonials.js";
import "../styles/home2.css";

function useCols() {
  const get = () => (typeof window === "undefined" ? 3 : window.innerWidth < 700 ? 1 : window.innerWidth < 1050 ? 2 : 3);
  const [c, setC] = useState(get);
  useEffect(() => {
    const f = () => setC(get());
    window.addEventListener("resize", f);
    return () => window.removeEventListener("resize", f);
  }, []);
  return c;
}

const frame = (fn) => requestAnimationFrame(() => requestAnimationFrame(fn));

export default function Testimonials() {
  const cols = useCols();
  const n = items.length;
  const [i, setI] = useState(0);
  const [anim, setAnim] = useState(true);
  const [paused, setPaused] = useState(false);
  const [touchX, setTouchX] = useState(null);
  const slides = [...items, ...items.slice(0, cols)]; // clones at the end make the loop seamless

  useEffect(() => { setAnim(false); setI(0); }, [cols]);
  useEffect(() => {
    if (anim) return;
    let r1, r2;
    r1 = requestAnimationFrame(() => { r2 = requestAnimationFrame(() => setAnim(true)); });
    return () => { cancelAnimationFrame(r1); cancelAnimationFrame(r2); };
  }, [anim]);
  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => { setAnim(true); setI((v) => (v >= n ? v : v + 1)); }, 4000);
    return () => clearInterval(t);
  }, [paused, n]);

  const next = () => { setAnim(true); setI((v) => (v >= n ? v : v + 1)); };
  const prev = () => {
    if (i > 0) { setAnim(true); setI(i - 1); return; }
    setAnim(false); setI(n);
    frame(() => { setAnim(true); setI(n - 1); });
  };
  const onEnd = (e) => {
    if (e.target !== e.currentTarget || e.propertyName !== "transform") return;
    if (i >= n) { setAnim(false); setI(0); }
  };
  const onTouchEnd = (e) => {
    if (touchX == null) return;
    const d = e.changedTouches[0].clientX - touchX;
    if (Math.abs(d) > 45) (d < 0 ? next : prev)();
    setTouchX(null);
  };

  return (
    <section className="section section-soft tst">
      <div className="container">
        <SectionHead eyebrow="Testimonials" title="Loved by business owners across India" text="See how teams are getting more leads and saving hours every day." />
        <Reveal>
          <div className="tst-viewport" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
            onTouchStart={(e) => setTouchX(e.touches[0].clientX)} onTouchEnd={onTouchEnd}>
            <div className={"tst-track" + (anim ? "" : " no-anim")} style={{ transform: `translateX(-${(i * 100) / cols}%)`, "--cols": cols }} onTransitionEnd={onEnd}>
              {slides.map((t, k) => (
                <div className="tst-slide" key={k} aria-hidden={k >= n}>
                  <figure className="card tst-card">
                    <div className="tst-top">
                      <div className="stars">{[...Array(5)].map((_, s) => <Star key={s} size={15} fill="currentColor" />)}</div>
                      <span className="tst-tag">{t.tag}</span>
                    </div>
                    <blockquote className="tst-text">"{t.text}"</blockquote>
                    <figcaption className="tst-who">
                      <span className="tst-pic" style={{ background: `linear-gradient(135deg, ${t.c[0]}, ${t.c[1]})` }}>{t.name.replace("Dr. ", "").split(" ").map((w) => w[0]).join("")}</span>
                      <span><b>{t.name}</b><small>{t.role}</small></span>
                    </figcaption>
                  </figure>
                </div>
              ))}
            </div>
          </div>
          <div className="tst-ctrl">
            <button className="icon-btn" onClick={prev} aria-label="Previous review"><ChevronLeft size={18} /></button>
            <div className="tst-dots">
              {items.map((_, k) => (
                <button key={k} className={k === i % n ? "on" : ""} aria-label={`Review ${k + 1}`} onClick={() => { setAnim(true); setI(k); }} />
              ))}
            </div>
            <button className="icon-btn" onClick={next} aria-label="Next review"><ChevronRight size={18} /></button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
