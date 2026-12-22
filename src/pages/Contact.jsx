import { Phone, Mail, Clock } from "lucide-react";
import PageHero from "../components/PageHero.jsx";
import ContactCard from "../components/ContactCard.jsx";
import { Reveal, SectionHead } from "../components/ui.jsx";
import { SITE } from "../config/site.js";
import "../styles/extra.css";

const info = [[Phone, "Call us", SITE.phone], [Mail, "Email us", SITE.email], [Clock, "Working hours", SITE.hours]];
const steps = [["Send a message", "Tell us about your business."], ["We talk", "We understand who you want to call."], ["See a demo", "Hear how the AI sounds."]];

export default function Contact() {
  return (
    <>
      <PageHero eyebrow="Contact" title={<>Talk to <span className="grad-text">Dialwala</span></>} text="Ask a question or request a demo." />
      <section className="section">
        <div className="container">
          <div className="grid grid-3">
            {info.map(([Icon, h, t], i) => (
              <Reveal key={h} delay={i * 0.1}><div className="card usecase"><div className="icon-box"><Icon size={24} /></div><h3>{h}</h3><p>{t}</p></div></Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="section section-soft">
        <div className="container contact-grid">
          <div>
            <SectionHead eyebrow="Next steps" title="What happens next" />
            <div className="script-steps">
              {steps.map(([h, t], i) => (
                <Reveal key={h} from="left" delay={i * 0.1}><div className="script-step"><span className="n">{i + 1}</span><div><strong>{h}</strong><p>{t}</p></div></div></Reveal>
              ))}
            </div>
          </div>
          <Reveal from="right"><ContactCard /></Reveal>
        </div>
      </section>
    </>
  );
}
