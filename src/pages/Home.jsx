import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Phone, Play, Pause, ArrowRight, Check, Star, Bot, FileUp, UserCheck, Building2,
  Stethoscope, GraduationCap, Scissors, ShieldCheck, CalendarCheck, ChevronDown,
  IndianRupee, Languages, BadgeCheck, MessageCircle, Wallet, Mic, TrendingUp,
} from "lucide-react";
import { Reveal, Counter, Wave, SectionHead } from "../components/ui.jsx";
import "../styles/home.css";
import Testimonials from "../components/Testimonials.jsx";
import { Problem, DashboardPreview, IndustriesGrid } from "../components/HomeExtras.jsx";
import { usePlayer } from "../lib/audio.js";
import { trackFor } from "../data/samples.js";
import { HeroListen } from "../components/AudioBits.jsx";

/* ---------- data ---------- */
const callScripts = {
  Hindi: { ai: "Namaste! Main Sharma Properties se bol rahi hoon. Kya aap 2BHK flat dekhna chahenge?", user: "Haan, price aur site visit details bhejiye." },
  English: { ai: "Hi! I'm calling from Sharma Properties about your 2BHK enquiry. Is this a good time to talk?", user: "Yes, please share the price and site visit details." },
  Bengali: { ai: "Nomoshkar! Ami Sharma Properties theke bolchi. Apni ki 2BHK flat dekhte chan?", user: "Hyan, daam ar site visit-er details pathan." },
};

const industries = [
  { icon: Building2, label: "Real Estate" },
  { icon: Stethoscope, label: "Clinics" },
  { icon: GraduationCap, label: "Coaching" },
  { icon: Scissors, label: "Salons" },
  { icon: TrendingUp, label: "Gyms" },
  { icon: BadgeCheck, label: "Schools" },
];

const stats = [
  { to: 500, suffix: "+", label: "Businesses trust us" },
  { to: 2400, suffix: "+", label: "Calls every day" },
  { to: 10, suffix: " min", label: "Setup time" },
  { to: 4.9, decimals: 1, suffix: "/5", label: "Customer rating" },
];

const steps = [
  { icon: FileUp, title: "Upload Leads", text: "Upload your Excel or CSV list in one click. We clean it and check DND for you." },
  { icon: Bot, title: "AI Calls", text: "Our AI calls naturally in your customer's language and qualifies every lead." },
  { icon: UserCheck, title: "Get Hot Leads", text: "Receive only interested leads with call recordings and transcripts." },
];

const samples = [
  { id: 1, lang: "Hindi", title: "Real Estate Lead Follow-up", sub: "Property in Pune", time: "0:38" },
  { id: 2, lang: "English", title: "Clinic Appointment Reminder", sub: "Dental Clinic, Delhi", time: "0:42" },
  { id: 3, lang: "Bengali", title: "Coaching Enquiry Qualification", sub: "Student Enquiry", time: "0:35" },
];

const plans = [
  { name: "Pay As You Go", price: "Rs 3.19", unit: "/ minute", sub: "Perfect to get started", features: ["Hindi, English, Bengali", "Call recordings & transcripts", "DND check included", "No monthly fee"], cta: "Start Free" },
  { name: "Growth", price: "Rs 2.49", unit: "/ minute", sub: "For growing teams", popular: true, features: ["Everything in Pay As You Go", "Priority calling", "CRM integration", "Lead scoring"], cta: "Start Free" },
  { name: "Scale", price: "Custom", unit: "", sub: "For high volume", features: ["Everything in Growth", "Dedicated manager", "Custom AI voice & script", "API access"], cta: "Talk to Sales" },
];

const faqs = [
  { q: "Does Dialwala work in Hindi and regional languages?", a: "Yes. Dialwala speaks Hindi, English and Bengali, and can adapt to your business script and tone. More languages are coming soon." },
  { q: "Is there any monthly fee or setup cost?", a: "No. There is no monthly fee and no setup cost. You recharge your wallet and pay only for the minutes you use, starting at Rs 3.19 per minute." },
  { q: "How do I get the hot leads?", a: "After every call, the lead is tagged hot, warm or cold with a summary, transcript and recording. Hot leads reach your dashboard and WhatsApp instantly." },
];

/* ---------- sections ---------- */
function Hero() {
  const [lang, setLang] = useState("Hindi");
  const s = callScripts[lang];
  return (
    <section className="hero">
      <div className="blob b1" /><div className="blob b2" /><div className="dots" />
      <div className="container hero-grid">
        <div>
          <Reveal><span className="eyebrow">AI Calling for Indian Businesses</span></Reveal>
          <Reveal delay={0.08}>
            <h1>Your AI Caller That Gets You <span className="grad-text">More Leads</span></h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="lead">Dialwala's AI calls your leads instantly in Hindi, English and Bengali, qualifies interest, books appointments and delivers only hot leads to your team.</p>
          </Reveal>
          <Reveal delay={0.24} className="hero-actions">
            <Link to="/sample-calls" className="btn btn-primary btn-lg"><Phone size={18} /> Try Free Demo Call</Link>
            <Link to="/how-it-works" className="btn btn-outline btn-lg"><Play size={18} /> See How It Works</Link>
          </Reveal>
          <Reveal delay={0.32} className="hero-badges">
            <span><IndianRupee size={16} /> Rs 3.19 per minute</span>
            <span><ShieldCheck size={16} /> No monthly fee</span>
            <span><Languages size={16} /> Hindi, English, Bengali</span>
          </Reveal>
          <Reveal delay={0.4} className="trust">
            <div className="avatars">
              {["#a63cf5", "#5b2be8", "#0b4dff", "#060f3c"].map((c, i) => <span key={i} style={{ background: c }}>{["R", "A", "S", "M"][i]}</span>)}
            </div>
            <div>
              <div className="stars">{[...Array(5)].map((_, i) => <Star key={i} size={15} fill="currentColor" />)}</div>
              <small>Trusted by 500+ businesses across India</small>
            </div>
          </Reveal>
        </div>

        <Reveal from="right" delay={0.2} className="call-wrap">
          <div className="orbit" /><div className="orbit o2" />
          <div className="float-chip chip-top"><span className="ico"><BadgeCheck size={18} /></span><span>Hot Lead<small>Interested in Site Visit</small></span></div>
          <div className="call-card">
            <div className="call-top">
              <div className="call-who"><span className="call-avatar"><Bot size={24} /></span><div><strong>AI Assistant</strong><small>Calling...</small></div></div>
              <span className="live">00:42</span>
            </div>
            <Wave playing />
            <div className="bubble" key={lang + "a"}>{s.ai}</div>
            <div className="bubble reply" key={lang + "u"}>{s.user}</div>
            <HeroListen lang={lang} script={s} /><div className="lang-tabs">
              {Object.keys(callScripts).map((l) => <button key={l} className={"pill" + (lang === l ? " active" : "")} onClick={() => setLang(l)}>{l}</button>)}
            </div>
          </div>
          <div className="float-chip chip-bottom"><span className="ico p"><CalendarCheck size={18} /></span><span>Appointment Booked<small>Tomorrow, 11:00 AM</small></span></div>
        </Reveal>
      </div>
    </section>
  );
}

function Marquee() {
  const row = [...industries, ...industries];
  return (
    <div className="marquee">
      <p className="label">TRUSTED BY BUSINESSES IN</p>
      <div className="marquee-track">
        {row.map(({ icon: Icon, label }, i) => <span key={i}><Icon size={22} /> {label}</span>)}
        {row.map(({ icon: Icon, label }, i) => <span key={"b" + i}><Icon size={22} /> {label}</span>)}
      </div>
    </div>
  );
}

function Stats() {
  return (
    <section className="section" style={{ paddingBottom: 0 }}>
      <div className="container">
        <Reveal from="zoom" className="stats">
          {stats.map((s) => (
            <div className="stat" key={s.label}>
              <b><Counter to={s.to} suffix={s.suffix} decimals={s.decimals || 0} /></b>
              <span>{s.label}</span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

function Steps() {
  return (
    <section className="section">
      <div className="container">
        <SectionHead eyebrow="How it works" title="From Lead to Hot Lead in 3 Simple Steps" text="No setup. No training. Start calling in minutes." />
        <div className="grid grid-3 steps">
          {steps.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 0.12}>
              <div className="card step">
                <span className="num">{i + 1}</span>
                <div className="icon-box"><Icon size={24} /></div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Features() {
  return (
    <section className="section section-soft">
      <div className="container">
        <SectionHead eyebrow="Why Dialwala" title="Built for Indian Businesses" text="Everything you need to call more customers, without hiring more people." />
        <div className="bento">
          <Reveal className="span-2"><div className="card tile dark" style={{ height: "100%" }}>
            <div className="icon-box"><ShieldCheck size={24} /></div>
            <h3>Automatic DND Check</h3>
            <p>Every number is scrubbed against the DND list before dialing, so your campaigns stay 100% compliant.</p>
            <div className="chips"><span className="chip lang">TRAI aligned</span><span className="chip lang">Auto scrub</span></div>
          </div></Reveal>
          <Reveal delay={0.08}><div className="card tile" style={{ height: "100%" }}>
            <div className="icon-box"><Languages size={24} /></div>
            <h3>3 Languages</h3><p>Hindi, English and Bengali with natural voices.</p>
          </div></Reveal>
          <Reveal delay={0.16}><div className="card tile" style={{ height: "100%" }}>
            <div className="icon-box"><Mic size={24} /></div>
            <h3>Recordings</h3><p>Full call recording and transcript for every call.</p>
          </div></Reveal>
          <Reveal><div className="card tile" style={{ height: "100%" }}>
            <div className="icon-box"><Wallet size={24} /></div>
            <h3>Pay per minute</h3><p>Recharge your wallet. No monthly fee, no lock-in.</p>
          </div></Reveal>
          <Reveal delay={0.08} className="span-2"><div className="card tile" style={{ height: "100%" }}>
            <div className="icon-box"><BadgeCheck size={24} /></div>
            <h3>Instant Lead Scoring</h3>
            <p>Every lead is tagged automatically so your team calls only the people who are ready to buy.</p>
            <div className="chips"><span className="chip hot">Hot</span><span className="chip warm">Warm</span><span className="chip cold">Cold</span></div>
          </div></Reveal>
          <Reveal delay={0.16}><div className="card tile" style={{ height: "100%" }}>
            <div className="icon-box"><MessageCircle size={24} /></div>
            <h3>WhatsApp Alerts</h3><p>Hot leads reach you in seconds.</p>
          </div></Reveal>
        </div>
      </div>
    </section>
  );
}

function Samples() {
  const { current: playing, toggle } = usePlayer();
  return (
    <section className="section">
      <div className="container">
        <SectionHead eyebrow="Sample calls" title="Hear Dialwala in Action" text="Listen to real AI conversations in your customer's language." />
        <div className="grid grid-3">
          {samples.map((s, i) => {
            const on = playing === "s" + s.id;
            return (
              <Reveal key={s.id} delay={i * 0.1}>
                <div className="card sample-card">
                  <span className="sample-lang"><Languages size={13} /> {s.lang}</span>
                  <div className="player">
                    <button className="play-btn" onClick={() => toggle(trackFor(s.id))} aria-label={on ? "Pause" : "Play"}>
                      {on ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" />}
                    </button>
                    <Wave playing={on} count={16} />
                    <span className="time">{s.time}</span>
                  </div>
                  <h3>{s.title}</h3>
                  <small>{s.sub}</small>
                </div>
              </Reveal>
            );
          })}
        </div>
        <p style={{ textAlign: "center", marginTop: 32 }}><Link to="/sample-calls" className="link-arrow">View all sample calls <ArrowRight size={18} /></Link></p>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section className="section section-soft">
      <div className="container">
        <SectionHead eyebrow="Pricing" title="Simple Pay As You Go Pricing" text="No hidden charges. Scale as you grow." />
        <div className="plans">
          {plans.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.1} from="zoom">
              <div className={"card plan" + (p.popular ? " popular" : "")} style={{ height: "100%" }}>
                {p.popular && <span className="badge-pop">MOST POPULAR</span>}
                <h3>{p.name}</h3>
                <div className="price">{p.price} <small>{p.unit}</small></div>
                <div className="for">{p.sub}</div>
                <ul>{p.features.map((f) => <li key={f}><Check size={16} /> {f}</li>)}</ul>
                <Link to={p.cta === "Talk to Sales" ? "/contact" : "/pricing"} className={"btn btn-block " + (p.popular ? "btn-light" : "btn-outline")}>{p.cta}</Link>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonial() {
  return (
    <section className="section">
      <div className="container">
        <Reveal>
          <div className="card testimonial">
            <span className="pic">RS</span>
            <div>
              <blockquote>"Dialwala calls our property leads within 2 minutes. We've seen 3x more site visits without adding staff. It's a game changer."</blockquote>
              <cite>Rohit Sharma <small>· Founder, Sharma Properties, Pune</small></cite>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section className="section section-soft">
      <div className="container">
        <SectionHead eyebrow="FAQ" title="Frequently Asked Questions" />
        <div className="faq-list">
          {faqs.map((f, i) => (
            <Reveal key={f.q} delay={i * 0.08}>
              <div className={"faq-item" + (open === i ? " open" : "")}>
                <button className="faq-q" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>{f.q} <ChevronDown size={20} /></button>
                <div className="faq-a-wrap"><div><p className="faq-a">{f.a}</p></div></div>
              </div>
            </Reveal>
          ))}
        </div>
        <p style={{ textAlign: "center", marginTop: 28 }}><Link to="/faq" className="link-arrow">View all FAQs <ArrowRight size={18} /></Link></p>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="section">
      <div className="container">
        <Reveal from="zoom">
          <div className="cta-band">
            <div>
              <h2>Ready to never miss a lead again?</h2>
              <p>Start your first AI call in minutes. No monthly fee. Rs 3.19 per minute in Hindi, English and Bengali.</p>
            </div>
            <Link to="/contact" className="btn btn-light btn-lg">Start Free <ArrowRight size={18} /></Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Stats />
      <Problem />
      <Steps />
      <DashboardPreview />
      <Features />
      <IndustriesGrid />
      <Samples />
      <Pricing />
      <Testimonials />
      <FAQ />
      <CTA />
    </>
  );
}
