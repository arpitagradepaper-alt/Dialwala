import { Link } from "react-router-dom";
import {
  Smartphone, Bot, Wallet, UserCheck, Zap, ShieldCheck, Languages, IndianRupee, Check, X,
  MessageCircle, ArrowRight, Play, Rocket, Sparkles, Flag, Heart,
} from "lucide-react";
import PageHero from "../components/PageHero.jsx";
import { Reveal, Counter, SectionHead } from "../components/ui.jsx";
import { waLink } from "../config/site.js";
import "../styles/home.css";
import "../styles/pages.css";
import "../styles/about.css";

const promise = [
  { icon: Smartphone, title: "Your own dedicated number", text: "Every call goes out from a number that belongs to your business." },
  { icon: Bot, title: "Pre-trained industry AI agents", text: "Real estate first, then clinics, coaching, salons and more." },
  { icon: Wallet, title: "Prepaid wallet, pay per minute", text: "No monthly fee. You only pay for the minutes you use." },
  { icon: UserCheck, title: "Hot leads, delivered", text: "Summary, transcript, recording and a hot, warm or cold tag for every call." },
];

const values = [
  { icon: Zap, title: "Simple and self-serve", text: "No sales calls, no long contracts. Sign up, upload your list and start calling." },
  { icon: IndianRupee, title: "Honest pricing", text: "One clear per-minute rate, shown upfront. No hidden charges, ever." },
  { icon: ShieldCheck, title: "Responsible calling", text: "We check the DND list before every campaign and respect your customers' privacy." },
  { icon: Languages, title: "Made for Bharat", text: "Natural conversations in Hindi, English and Bengali, built for how India talks." },
];

const old = [
  "Hire, train and manage a calling team",
  "Fixed monthly salaries, whether leads come or not",
  "Calls limited to office hours and who is available",
  "Follow-ups get missed when the team is busy",
];
const now = [
  "Upload a list and start in minutes",
  "Pay per minute, with no monthly fee",
  "Calls run within the timings you choose",
  "Every lead is called, summarised and tagged",
];

const road = [
  { now: true, icon: Rocket, tag: "LIVE FIRST", title: "Real estate", text: "Our first pre-trained agent: site visit follow-ups, new launches, price drops and lead qualification.", chips: ["Hindi", "English", "Bengali"] },
  { icon: Sparkles, tag: "NEXT", title: "More industries", text: "Dedicated AI agents for the businesses that depend on calls and follow-ups every day.", chips: ["Clinics", "Coaching", "Salons", "Gyms", "Schools"] },
  { icon: Flag, tag: "LATER", title: "More languages and tools", text: "More Indian languages, deeper integrations and a team dashboard as we grow with you.", chips: ["More languages", "Integrations", "Teams"] },
];

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About Dialwala"
        title={<>Built in India for <span className="grad-text">Bharat's businesses</span></>}
        text="Dialwala is a self-serve AI calling platform for single-owner businesses. We help you follow up with every lead, in your customer's language, without hiring a calling team."
      >
        <div className="badges-row">
          <span><Heart size={17} /> Made in India</span>
          <span><Languages size={17} /> Hindi, English, Bengali</span>
          <span><ShieldCheck size={17} /> DND checked</span>
        </div>
      </PageHero>

      {/* Story */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container story">
          <Reveal from="left">
            <span className="eyebrow">Our story</span>
            <h2>Every lead deserves a quick, friendly call</h2>
            <p>Most small business owners in India run everything themselves. Leads come in from ads, Google and walk-ins, but there is never enough time to call each one back. Slow follow-ups mean lost customers.</p>
            <p>We built Dialwala to fix that. You get a dedicated number, upload your customer list, recharge your wallet, and our AI calls everyone naturally. You only talk to the people who are genuinely interested.</p>
          </Reveal>
          <Reveal from="right" delay={0.1}>
            <div className="card promise">
              <h3>What every client gets</h3>
              <ul>
                {promise.map(({ icon: Icon, title, text }) => (
                  <li key={title}><span className="ico"><Icon size={20} /></span><div><b>{title}</b><span>{text}</span></div></li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Numbers */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal from="zoom" className="stats">
            <div className="stat"><b><Counter to={3} /></b><span>Languages at launch</span></div>
            <div className="stat"><b>Rs <Counter to={3.19} decimals={2} /></b><span>Starting per minute</span></div>
            <div className="stat"><b>Rs <Counter to={0} /></b><span>Monthly fee</span></div>
            <div className="stat"><b><Counter to={1} /></b><span>Dedicated number per client</span></div>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="section section-soft">
        <div className="container">
          <SectionHead eyebrow="What we believe" title="Our values" text="The simple ideas behind every part of Dialwala." />
          <div className="grid grid-4">
            {values.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 0.1}>
                <div className="card value" style={{ height: "100%" }}>
                  <div className="icon-box"><Icon size={24} /></div>
                  <h3>{title}</h3><p>{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Compare */}
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Why Dialwala" title="A calling team, without the calling team" text="See how AI calling compares with the usual way of following up." />
          <div className="vs">
            <Reveal from="left">
              <div className="card vs-col old">
                <h3>The usual way</h3>
                <ul>{old.map((t) => <li key={t}><X size={18} /> {t}</li>)}</ul>
              </div>
            </Reveal>
            <Reveal from="right" delay={0.1}>
              <div className="card vs-col new">
                <h3>With Dialwala</h3>
                <ul>{now.map((t) => <li key={t}><Check size={18} strokeWidth={3} /> {t}</li>)}</ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section className="section section-soft">
        <div className="container">
          <SectionHead eyebrow="Where we're headed" title="We are just getting started" text="We are launching with real estate and growing into every industry that lives on phone calls." />
          <div className="road">
            {road.map(({ now, icon: Icon, tag, title, text, chips }, i) => (
              <Reveal key={title} delay={i * 0.12}>
                <div className={"card" + (now ? " now" : "")}>
                  <span className="dot"><Icon size={18} /></span>
                  <span className="tag">{tag}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <div className="chips">{chips.map((c) => <span className="chip" key={c}>{c}</span>)}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Ask us */}
      <section className="section">
        <div className="container">
          <Reveal from="zoom">
            <div className="cta-band ask">
              <div>
                <h2>Questions? We're one message away</h2>
                <p>Chat with our team on WhatsApp, or hear the AI for yourself with a free demo call.</p>
              </div>
              <div className="ask-actions">
                <a className="btn btn-light btn-lg" href={waLink()} target="_blank" rel="noreferrer"><MessageCircle size={18} /> Chat on WhatsApp</a>
                <Link to="/sample-calls" className="btn btn-lg" style={{ color: "#fff", borderColor: "rgba(255,255,255,.5)" }}><Play size={18} /> Try Demo Call</Link>
                <Link to="/faq" className="btn btn-lg" style={{ color: "#fff", borderColor: "rgba(255,255,255,.5)" }}>Read FAQs <ArrowRight size={18} /></Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
