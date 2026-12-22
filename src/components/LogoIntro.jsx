import { useEffect, useRef, useState } from "react";
import logo from "../assets/logo.png";

export default function LogoIntro() {
  const bg = useRef(null);
  const img = useRef(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let target;
    let runs = [];
    const finish = () => {
      if (target) target.style.visibility = "";
      setDone(true);
    };
    const timer = setTimeout(async () => {
      target = document.querySelector(".navbar .logo-img, .dw-side .logo-img, .dw-setup .logo-img");
      if (!target || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return finish();
      target.style.visibility = "hidden";
      await img.current?.decode().catch(() => {});
      if (!img.current) return;
      const a = img.current.getBoundingClientRect();
      const b = target.getBoundingClientRect();
      const x = b.left + b.width / 2 - (a.left + a.width / 2);
      const y = b.top + b.height / 2 - (a.top + a.height / 2);
      const time = { duration: 2200, easing: "ease-in-out", fill: "forwards" };
      runs = [
        img.current.animate([
          { opacity: 0, transform: "scale(0.5)" },
          { opacity: 1, transform: "scale(1)", offset: 0.3 },
          { opacity: 1, transform: "scale(1)", offset: 0.55 },
          { opacity: 1, transform: `translate(${x}px, ${y}px) scale(${b.width / a.width})` },
        ], time),
        bg.current.animate([{ opacity: 1 }, { opacity: 1, offset: 0.6 }, { opacity: 0 }], time),
      ];
      runs[0].onfinish = finish;
    }, 50);
    return () => {
      clearTimeout(timer);
      runs.forEach((r) => r.cancel());
      if (target) target.style.visibility = "";
    };
  }, []);

  if (done) return null;
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 9999, display: "grid", placeItems: "center" }}>
      <div ref={bg} style={{ position: "absolute", inset: 0, background: "#fff" }} />
      <img ref={img} src={logo} alt="" style={{ position: "relative", width: "min(360px, 70vw)", opacity: 0 }} />
    </div>
  );
}
