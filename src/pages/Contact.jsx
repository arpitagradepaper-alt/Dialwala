import PageHero from "../components/PageHero.jsx";
import ContactCard from "../components/ContactCard.jsx";
import { SITE } from "../config/site.js";
import "../styles/extra.css";

export default function Contact() {
  return (
    <>
      <PageHero title="Contact Dialwala" text="Ask a question or request a demo." />
      <section className="section">
        <div className="container contact-grid">
          <div>
            <h2>Reach us directly</h2>
            <p>Phone: <a href={`tel:${SITE.phone.replace(/\s/g, "")}`}>{SITE.phone}</a></p>
            <p>Email: <a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
            <p>Hours: {SITE.hours}</p>
            <p>We usually reply within {SITE.responseTime}.</p>
          </div>
          <ContactCard />
        </div>
      </section>
    </>
  );
}