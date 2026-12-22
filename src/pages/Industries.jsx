import { Link } from "react-router-dom";
import {
  Building2, CalendarCheck, Megaphone, Percent, Users, Stethoscope, GraduationCap, Scissors,
  Dumbbell, School, Gem, Phone, Play, Check, ArrowRight, Bot, Star, BadgeCheck, CheckCircle2,
} from "lucide-react";
import { Reveal, Counter, Wave, SectionHead } from "../components/ui.jsx";
import "../styles/home.css";
import "../styles/pages.css";
import "../styles/industries.css";

const benefits = ["Automated site visit booking", "Instant lead follow-up in 30 seconds", "Hindi, English and Bengali conversations", "CRM-ready summaries and recordings"];

const useCases = [
  { icon: CalendarCheck, title: "Site Visit Follow-up", text: "Remind, confirm and reschedule site visits automatically to reduce no-shows." },
  { icon: Megaphone, title: "New Launch Announcements", text: "Share floor plans, pricing and launch offers with your entire buyer database." },
  { icon: Percent, title: "Price Drop Alerts", text: "Notify interested leads instantly when prices drop or new units open up." },
  { icon: Users, title: "Broker Lead Qualification", text: "Ask budget, location and timeline questions to qualify leads before your team calls." },
];

const script = [
  { title: "Greeting & Introduction", line: "Namaste, main Dialwala se Priya bol rahi hoon, Skyline Developers ki taraf se." },
  { title: "Share Project Highlights", line: "Skyline Residency mein 2 aur 3 BHK hain, starting Rs 85L, possession Dec 2027." },
  { title: "Book Site Visit", line: "Kya aap Sunday 11:30 AM site visit ke liye available hain?" },
  { title: "Confirm & Remind", line: "Great! Aapki visit confirm ho gayi hai. Main reminder bhej dungi." },
];

const chat = [
  { who: "ai", text: "Namaste Rahul ji, main Priya, Dialwala AI, Skyline Developers se bol rahi hoon. Kya main aapko Skyline Residency ke baare mein 1 minute bata sakti hoon?" },
  { who: "user", text: "Ji bilkul, bataiye." },
  { who: "ai", text: "2BHK yahan Rs 85L se shuru hain, East facing, clubhouse aur 2 parks ke saath. Possession Dec 2027 hai." },
  { who: "user", text: "Sounds good. Budget mera 90L tak hai. Site visit kab ho sakta hai?" },
  { who: "ai", text: "This Sunday 11:30 AM available hai. Kya main aapke liye book kar dun?" },
  { who: "user", text: "Yes, please book it." },
  { who: "ok", text: "Site visit booked for Sunday, 11:30 AM at Skyline Residency. Location aapko WhatsApp par bhej di gayi hai." },
];

const more = [
  { icon: Stethoscope, title: "Clinics", text: "Appointment reminders & follow-ups" },
  { icon: GraduationCap, title: "Coaching", text: "Enquiry follow-ups & demo booking" },
  { icon: Scissors, title: "Salons", text: "Bookings & offer follow-ups" },
  { icon: Dumbbell, title: "Gyms", text: "Trial follow-ups & renewals" },
  { icon: School, title: "Schools", text: "Enquiry & admission follow-ups" },
  { icon: Gem, title: "Jewellery", text: "Festive offers & customer outreach", soon: true },
];

function Hero() {
  return (
    <section className="page-hero ind-hero" style={{ paddingTop: "calc(var(--nav-h) + clamp(24px, 4vw, 64px))" }}>
      <div className="blob b1" /><div className="blob b2" /><div className="dots" />
      <div className="container ind-grid">
        <div>
          <Reveal><span className="eyebrow">Industries · Real Estate</span></Reveal>
          <Reveal delay={0.08}><h1>AI Calling for <span className="grad-text">Real Estate</span> Agents and Builders</h1></Reveal>
          <Reveal delay={0.16}><p className="lead" style={{ marginTop: 18 }}>Dialwala's AI calls your leads, books site visits and follows up automatically, so your team can focus on closings, not cold calls.</p></Reveal>
          <Reveal delay={0.24}>
            <ul className="ticks">
              {benefits.map((b) => <li key={b}><span className="tick"><Check size={14} strokeWidth={3} /></span>{b}</li>)}
            </ul>
          </Reveal>
          <Reveal delay={0.32} className="hero-cta">
            <Link to="/contact" className="btn btn-primary btn-lg">Start Free <ArrowRight size={18} /></Link>
            <Link to="/sample-calls" className="btn btn-outline btn-lg"><Play size={18} /> Listen to Sample Call</Link>
          </Reveal>
          <Reveal delay={0.4} className="proof">
            <div className="stars">{[...Array(5)].map((_, i) => <Star key={i} size={15} fill="currentColor" />)}</div>
            <small style={{ color: "var(--muted)" }}>Trusted by 500+ real estate teams across India</small>
          </Reveal>
        </div>

        <Reveal from="right" delay={0.2} className="skyline-wrap">
          <div className="skyline"><img className="sky-img" src="/skyline.svg" alt="" /><div className="sky-top"><span className="eyebrow"><Building2 size={14} /> Skyline Residency</span></div></div>
          <div className="float-chip chip-hot"><span className="ico"><BadgeCheck size={18} /></span><span>Hot Lead<small>Site Visit Booked · 2BHK</small></span></div>
          <div className="float-chip chip-stat"><small style={{ color: "var(--muted)", fontWeight: 600 }}>Site visits booked this week</small><span><b><Counter to={32} /></b> <em>+46%</em></span></div>
          <div className="float-chip chip-call">
            <span className="ico p"><Bot size={18} /></span>
            <span>AI Calling... Rahul Sharma<small>02:14</small><span className="answered">Call Answered</span></span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function UseCases() {
  return (
    <section className="section">
      <div className="container">
        <SectionHead eyebrow="Use cases" title="AI Calls That Move Deals Forward" text="Purpose-built call flows for every stage of your real estate funnel." />
        <div className="grid grid-4">
          {useCases.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 0.1}>
              <div className="card usecase">
                <div className="icon-box"><Icon size={24} /></div>
                <h3>{title}</h3>
                <p>{text}</p>
                <Link to="/contact" className="link-arrow">Learn more <ArrowRight size={16} /></Link>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Script() {
  return (
    <section className="section section-soft">
      <div className="container script-layout">
        <div className="intro">
          <Reveal>
            <span className="eyebrow">Sample script</span>
            <h2>Real Estate Agent Script</h2>
            <p>A natural, human-like conversation flow designed for Indian home buyers. You can edit every line to match your project.</p>
          </Reveal>
          <div className="script-steps">
            {script.map((s, i) => (
              <Reveal key={s.title} from="left" delay={i * 0.1}>
                <div className="script-step">
                  <span className="n">{i + 1}</span>
                  <div><strong>{s.title}</strong><q>"{s.line}"</q></div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal from="right">
          <div className="phone">
            <div className="phone-top">
              <div><strong>Dialwala AI</strong><small>Real Estate · Hindi + English</small></div>
              <span className="live">02:14</span>
            </div>
            <div className="chat">
              {chat.map((m, i) => (
                <Reveal key={i} delay={0.05} className={"msg " + m.who}>
                  {m.who === "ok" && <CheckCircle2 size={16} />}<span>{m.text}</span>
                </Reveal>
              ))}
            </div>
            <Wave playing count={24} />
            <div className="meta"><span>Language: Hindi + English</span><span>Sentiment: Positive</span><span>Outcome: Visit Booked</span></div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function More() {
  return (
    <section className="section">
      <div className="container">
        <SectionHead eyebrow="More industries" title="Dialwala works for more than real estate" text="Explore other use cases. Each industry gets its own pre-trained AI agent." />
        <div className="grid grid-3">
          {more.map(({ icon: Icon, title, text, soon }, i) => (
            <Reveal key={title} delay={(i % 3) * 0.1}>
              <Link to={"/industries/" + title.toLowerCase()} className={"card ind-card" + (soon ? " soon" : "")}>
                <div className="icon-box"><Icon size={24} /></div>
                <div><h3>{title}{soon && <span className="soon-tag">COMING SOON</span>}</h3><small>{text}</small></div>
                <ArrowRight className="go" size={20} />
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function PriceStrip() {
  return (
    <section className="section section-soft">
      <div className="container">
        <Reveal from="zoom">
          <div className="card price-strip">
            <div>
              <span className="eyebrow">Simple pricing</span>
              <div className="big">Just Rs 3.19 <small>per minute</small></div>
              <p>No setup fee. Pay only for calls that connect. Scale up or down anytime.</p>
              <Link to="/pricing" className="link-arrow">See all plans <ArrowRight size={18} /></Link>
            </div>
            <div className="price-box">
              <ul>
                <li><Check size={16} /> AI calls in Hindi, English and Bengali</li>
                <li><Check size={16} /> Call recordings and summaries</li>
                <li><Check size={16} /> No hidden charges, cancel anytime</li>
              </ul>
              <Link to="/contact" className="btn btn-primary btn-block">Start Free <ArrowRight size={16} /></Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default function Industries() {
  return (
    <>
      <Hero />
      <UseCases />
      <Script />
      <More />
      <PriceStrip />
      <section className="section">
        <div className="container">
          <Reveal from="zoom">
            <div className="cta-band">
              <div>
                <h2>Start Free for Real Estate</h2>
                <p>Let Dialwala call your leads today and book more site visits.</p>
              </div>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <Link to="/contact" className="btn btn-light btn-lg">Start Free <ArrowRight size={18} /></Link>
                <Link to="/contact" className="btn btn-lg" style={{ color: "#fff", borderColor: "rgba(255,255,255,.5)" }}><Phone size={18} /> Talk to Sales</Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
