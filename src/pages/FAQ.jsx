import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Search, X, ChevronDown, MessageCircle, Clock, CalendarDays, Headphones, SearchX } from "lucide-react";
import ContactCard from "../components/ContactCard.jsx";
import { Reveal } from "../components/ui.jsx";
import { SITE, waLink } from "../config/site.js";
import "../styles/home.css";
import "../styles/pages.css";
import "../styles/faq.css";

const CATS = ["All", "Compliance", "Numbers & Calls", "Data & Security", "Pricing & Wallet"];

// NOTE: please have these answers reviewed (especially Compliance and Data) before launch.
const faqs = [
  { cat: "Compliance", q: "Is Dialwala DND / TRAI compliant?",
    a: <>Yes. Dialwala follows TRAI DND regulations and only calls numbers that are DND-scrubbed and consented for outreach. Our system automatically checks the National DND list before every campaign to keep you compliant. <Link to="/contact">Learn more about compliance</Link></> },
  { cat: "Compliance", q: "What happens to numbers that are on the DND list?",
    a: "They are skipped automatically and never called. After you upload a file, you see how many contacts were cleared, how many were blocked by DND and how many were invalid, so you only pay for calls that actually go out." },
  { cat: "Compliance", q: "Which contacts should I upload?",
    a: "Upload only people who have enquired with your business or agreed to be contacted, such as property enquiries, walk-in leads or past customers. You are responsible for the lists you upload." },
  { cat: "Numbers & Calls", q: "Who owns my number?",
    a: "Every client gets a dedicated number that is assigned only to your business account. All your AI calls go out from this number, and you can list it on your Google Business profile so customers recognise it. Full details are in our Terms of Service." },
  { cat: "Numbers & Calls", q: "What languages does Dialwala support?",
    a: "Hindi, English and Bengali are available now, and the AI can adapt to your business script and tone. More languages will be added soon." },
  { cat: "Numbers & Calls", q: "How quickly can I start my first campaign?",
    a: "Usually within minutes. Get your dedicated number, upload your contact list, recharge your wallet and start the campaign. No technical setup is needed." },
  { cat: "Data & Security", q: "Are calls recorded?",
    a: "Yes. Every call is recorded, and you get a transcript, an AI summary and a hot, warm or cold lead tag in your dashboard. You can listen to recordings anytime and download your leads as a CSV file." },
  { cat: "Data & Security", q: "Is my data safe?",
    a: "Your contact lists, recordings and leads are visible only inside your own account and are used only to run your campaigns. Our Privacy Policy explains how data is stored and handled." },
  { cat: "Pricing & Wallet", q: "What if my balance runs out?",
    a: "You get a low-balance alert. If the balance reaches zero, running campaigns pause automatically and continue as soon as you recharge. Nothing is lost." },
  { cat: "Pricing & Wallet", q: "Is there any monthly fee?",
    a: <>No monthly fee and no setup cost. You recharge your wallet and pay only for the minutes you use, starting at Rs 3.19 per minute. <Link to="/pricing">See pricing</Link></> },
  { cat: "Pricing & Wallet", q: "Will I get a GST invoice?",
    a: "Yes. GST invoices for your wallet recharges are available in the Wallet section of your dashboard." },
];

const text = (a) => (typeof a === "string" ? a : "");

export default function FAQ() {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("All");
  const [open, setOpen] = useState(faqs[0].q);

  const list = useMemo(() => {
    const s = query.trim().toLowerCase();
    return faqs.filter((f) => (cat === "All" || f.cat === cat) && (!s || f.q.toLowerCase().includes(s) || text(f.a).toLowerCase().includes(s)));
  }, [query, cat]);

  const clear = () => { setQuery(""); setCat("All"); };

  return (
    <>
      <section className="page-hero faq-hero">
        <div className="blob b1" /><div className="blob b2" /><div className="dots" />
        <div className="container faq-layout">
          <div className="faq-left">
            <Reveal><span className="eyebrow">FAQ</span></Reveal>
            <Reveal delay={0.08}><h1>Frequently Asked <span className="grad-text">Questions</span></h1></Reveal>
            <Reveal delay={0.16}><p className="lead">Everything you need to know about Dialwala AI. Can't find an answer? Our team is one message away.</p></Reveal>

            <Reveal delay={0.24}>
              <div className="search">
                <Search size={20} />
                <input type="search" placeholder="Search questions, e.g. DND, number, recording" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search FAQs" />
                {query && <button className="clear" onClick={() => setQuery("")} aria-label="Clear search"><X size={16} /></button>}
              </div>
              <div className="cats" role="tablist" aria-label="FAQ categories">
                {CATS.map((c) => <button key={c} role="tab" aria-selected={cat === c} className={"pill" + (cat === c ? " active" : "")} onClick={() => setCat(c)}>{c}</button>)}
              </div>
              <p className="result-count" aria-live="polite">{list.length} {list.length === 1 ? "question" : "questions"}</p>
            </Reveal>

            {list.length ? (
              <div className="faq-list">
                {list.map((f, i) => {
                  const isOpen = open === f.q;
                  return (
                    <Reveal key={f.q} delay={Math.min(i, 5) * 0.05}>
                      <div className={"faq-item" + (isOpen ? " open" : "")}>
                        <button className="faq-q" onClick={() => setOpen(isOpen ? null : f.q)} aria-expanded={isOpen}>
                          <span><span className="cat">{f.cat}</span>{f.q}</span> <ChevronDown size={20} />
                        </button>
                        <div className="faq-a-wrap"><div><p className="faq-a">{f.a}</p></div></div>
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            ) : (
              <div className="empty">
                <div className="icon-box"><SearchX size={24} /></div>
                <h3>No answers found</h3>
                <p>We couldn't find anything for "{query}". Try another word, or ask our team directly.</p>
                <div className="row">
                  <button className="btn btn-outline" onClick={clear}>Clear search</button>
                  <a className="btn btn-primary" href={waLink(`Hi Dialwala, my question: ${query}`)} target="_blank" rel="noreferrer"><MessageCircle size={17} /> Ask on WhatsApp</a>
                </div>
              </div>
            )}
          </div>

          <Reveal from="right" delay={0.15}><ContactCard /></Reveal>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="info-strip">
            {[
              { icon: Clock, small: "Response within", b: SITE.responseTime },
              { icon: CalendarDays, small: "Support hours", b: SITE.hours },
              { icon: Headphones, small: "We reply on", b: "WhatsApp, Email & Calls" },
            ].map(({ icon: Icon, small, b }, i) => (
              <Reveal key={small} delay={i * 0.1}>
                <div className="card info"><span className="ico"><Icon size={24} /></span><div><small>{small}</small><b>{b}</b></div></div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal from="zoom">
            <div className="wa-banner">
              <div className="left">
                <span className="wa-ico"><MessageCircle size={30} /></span>
                <div><h3>Still have questions?</h3><p>Talk to our team right now on WhatsApp. We're here to help.</p></div>
              </div>
              <a className="btn btn-wa btn-lg" style={{ width: "auto", justifyContent: "center", gap: 10 }} href={waLink()} target="_blank" rel="noreferrer"><MessageCircle size={20} /> Chat on WhatsApp</a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
