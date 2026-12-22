import { Reveal } from "./ui.jsx";
import "../styles/pages.css";

export default function PageHero({ eyebrow, title, text, children }) {
  return (
    <section className="page-hero">
      <div className="blob b1" /><div className="blob b2" /><div className="dots" />
      <div className="container">
        {eyebrow && <Reveal><span className="eyebrow">{eyebrow}</span></Reveal>}
        <Reveal delay={0.08}><h1>{title}</h1></Reveal>
        {text && <Reveal delay={0.16}><p className="lead">{text}</p></Reveal>}
        {children && <Reveal delay={0.24}>{children}</Reveal>}
      </div>
    </section>
  );
}
