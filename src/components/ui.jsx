import { useEffect, useRef, useState } from "react";

/* Fade/slide in when scrolled into view. from: up | left | right | zoom */
export function Reveal({ children, as: Tag = "div", delay = 0, from = "up", className = "", ...rest }) {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref} className={`reveal from-${from}${on ? " in" : ""} ${className}`} style={{ "--delay": `${delay}s` }} {...rest}>
      {children}
    </Tag>
  );
}

/* Number that counts up when visible */
export function Counter({ to, suffix = "", decimals = 0, duration = 1600 }) {
  const ref = useRef(null);
  const [v, setV] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t) => {
        const p = Math.min((t - t0) / duration, 1);
        setV(to * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, [to, duration]);
  return (
    <span ref={ref}>
      {v.toLocaleString("en-IN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}{suffix}
    </span>
  );
}

const BARS = [30, 55, 40, 70, 45, 85, 60, 40, 75, 50, 90, 55, 35, 65, 45, 80, 50, 30, 60, 40, 70, 45, 55, 35];
export function Wave({ playing = false, count = 24 }) {
  return (
    <div className={"wave" + (playing ? " playing" : "")} aria-hidden="true">
      {BARS.slice(0, count).map((h, i) => (
        <i key={i} style={{ "--h": `${h}%`, "--d": `${(i % 6) * 0.12}s` }} />
      ))}
    </div>
  );
}

export function SectionHead({ eyebrow, title, text }) {
  return (
    <Reveal className="section-head">
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </Reveal>
  );
}
