import { useState } from "react";
import { Link } from "react-router-dom";
import { Check, Minus, ArrowRight, ChevronDown, Play, ShieldCheck, Clock, XCircle } from "lucide-react";
import PageHero from "../components/PageHero.jsx";
import { Reveal, SectionHead } from "../components/ui.jsx";
import "../styles/home.css";
import "../styles/pricing.css";

const fmt = (n) => Math.round(n).toLocaleString("en-IN");

const plans = [
  {
    name: "Pay As You Go", tag: "For trying & occasional calls", recharge: 500, rate: 3.19,
    features: ["AI voice calls in Hindi, English & Bengali", "Standard call quality", "Recharge balance never expires*", "Call recordings & transcripts", "Email support"],
  },
  {
    name: "Growth", tag: "For growing businesses", recharge: 2000, rate: 2.49, popular: true,
    features: ["Lower per-minute rate", "Priority call routing", "Advanced analytics dashboard", "Call recordings & transcripts", "WhatsApp reports", "Priority support"],
  },
  {
    name: "Scale", tag: "For high-volume calling", recharge: 5000, rate: 1.99,
    features: ["Best per-minute rate", "Dedicated account support", "Custom voice & prompts", "API access", "Team dashboard & users", "Dedicated support manager"],
  },
];

const compare = [
  ["Per-minute rate", "Rs 3.19", "Rs 2.49", "Rs 1.99", true],
  ["Minimum recharge", "Rs 500", "Rs 2,000", "Rs 5,000", true],
  ["AI voice calls (Hindi, English & Bengali)", true, true, true],
  ["Call recordings & transcripts", true, true, true],
  ["Real-time analytics", true, true, "Advanced", true],
  ["Priority call routing", false, true, true],
  ["Custom voice & prompts", false, false, true],
  ["API access", false, false, true],
  ["Support", "Email support", "Priority support", "Dedicated manager", true],
];

const faqs = [
  { q: "How does pay-as-you-go billing work?", a: "Recharge your wallet with Rs 500, Rs 2,000 or Rs 5,000. Calls are billed per second based on actual talk time at your plan rate. Your balance is deducted in real time and you only pay for the minutes you use, with no monthly fee." },
  { q: "Is there any monthly fee or hidden charge?", a: "No. There is no monthly fee, no setup cost and no hidden charge. All recharges are added instantly as wallet balance and rates include GST." },
  { q: "What happens when my balance runs low?", a: "You get a low-balance alert on your dashboard and WhatsApp. If the balance reaches zero, running campaigns pause automatically and resume as soon as you recharge." },
];

function Cell({ v, strong }) {
  if (v === true) return <span className="tick"><Check size={14} strokeWidth={3} /></span>;
  if (v === false) return <span className="dash"><Minus size={16} /></span>;
  return <span className={strong ? "val" : ""}>{v}</span>;
}

function Plans() {
  return (
    <section className="section">
      <div className="container">
        <div className="plans">
          {plans.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.1} from="zoom">
              <div className={"card plan" + (p.popular ? " popular" : "")} style={{ height: "100%" }}>
                {p.popular && <span className="badge-pop">MOST POPULAR</span>}
                <h3>{p.name}</h3>
                <div className="for">{p.tag}</div>
                <div className="recharge">Recharge</div>
                <div className="price">Rs {fmt(p.recharge)}</div>
                <span className="rate">Rs {p.rate} / minute</span>
                <ul>{p.features.map((f) => <li key={f}><Check size={16} /> {f}</li>)}</ul>
                <Link to="/contact" className={"btn btn-block " + (p.popular ? "btn-light" : "btn-outline")}>
                  Recharge Rs {fmt(p.recharge)} <ArrowRight size={16} />
                </Link>
                <div className="mins">Get ~{fmt(p.recharge / p.rate)} minutes of talk time</div>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="note">All recharges are added instantly as wallet balance. Rates include GST. *Fair usage applies.</p>
      </div>
    </section>
  );
}

function Calculator() {
  const [calls, setCalls] = useState(1000);
  const [dur, setDur] = useState(2);
  const minutes = calls * dur;
  const base = minutes * 3.19;
  const pct = (v, min, max) => `${((v - min) / (max - min)) * 100}%`;

  const rows = [
    { name: "Pay As You Go", rate: 3.19 },
    { name: "Growth", rate: 2.49 },
    { name: "Scale", rate: 1.99, best: true },
  ].map((r) => ({ ...r, cost: minutes * r.rate, save: base - minutes * r.rate }));

  return (
    <section className="section section-soft">
      <div className="container">
        <SectionHead eyebrow="Example calculator" title="What will your calls cost?" text="Drag the sliders to see your estimated cost on every plan." />
        <Reveal from="zoom">
          <div className="card calc">
            <div>
              <h3>Try it: {fmt(calls)} calls</h3>
              <p className="sub">Adjust the numbers to match your campaign.</p>

              <div className="slider">
                <div className="slider-top"><span>Number of calls</span><b>{fmt(calls)}</b></div>
                <input className="range" type="range" min="100" max="5000" step="100" value={calls}
                  style={{ "--p": pct(calls, 100, 5000) }} onChange={(e) => setCalls(+e.target.value)} aria-label="Number of calls" />
              </div>
              <div className="slider">
                <div className="slider-top"><span>Average duration per call</span><b>{dur} min</b></div>
                <input className="range" type="range" min="0.5" max="5" step="0.5" value={dur}
                  style={{ "--p": pct(dur, 0.5, 5) }} onChange={(e) => setDur(+e.target.value)} aria-label="Average call duration" />
              </div>

              <div className="formula">
                {fmt(calls)} calls × {dur} min = <b>{fmt(minutes)} min</b> × Rs 3.19 = <b>Rs {fmt(base)}</b>
              </div>
            </div>

            <div className="results">
              {rows.map((r) => (
                <div className={"res" + (r.best ? " best" : "")} key={r.name}>
                  <div>
                    <strong>{r.name}</strong>
                    <small>Rs {r.rate} per minute</small>
                    {r.save > 0 && <span className="save">You save Rs {fmt(r.save)}</span>}
                  </div>
                  <div className="amt">Rs {fmt(r.cost)}</div>
                </div>
              ))}
              <small style={{ color: "var(--muted)" }}>Actual cost may vary slightly based on call duration rounding.</small>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Compare() {
  return (
    <section className="section">
      <div className="container">
        <SectionHead eyebrow="Compare plans" title="What's included in every plan" text="All plans include the same Dialwala AI calling power. Bigger recharges simply get you a lower rate." />
        <Reveal>
          <div className="table-wrap">
            <table className="cmp">
              <thead>
                <tr>
                  <th>Features</th>
                  <th>Pay As You Go<small>Rs 3.19/min</small></th>
                  <th>Growth <span className="pop-tag">POPULAR</span><small>Rs 2.49/min</small></th>
                  <th>Scale<small>Rs 1.99/min</small></th>
                </tr>
              </thead>
              <tbody>
                {compare.map(([label, a, b, c, strong]) => (
                  <tr key={label}>
                    <td>{label}</td>
                    <td><Cell v={a} strong={strong} /></td>
                    <td><Cell v={b} strong={strong} /></td>
                    <td><Cell v={c} strong={strong} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function PricingFAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section className="section section-soft">
      <div className="container">
        <SectionHead eyebrow="FAQ" title="Pricing questions" text="Everything you need to know about Dialwala pricing." />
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
      </div>
    </section>
  );
}

export default function Pricing() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title={<>Simple <span className="grad-text">Pay As You Go</span> Pricing</>}
        text="No monthly fee, Rs 3.19 per minute. Pay only for what you call. Recharge anytime, no lock-in."
      >
        <div className="badges-row">
          <span><ShieldCheck size={17} /> No monthly fee</span>
          <span><Clock size={17} /> No hidden charges</span>
          <span><XCircle size={17} /> Cancel anytime</span>
        </div>
      </PageHero>

      <Plans />
      <Calculator />
      <Compare />
      <PricingFAQ />

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal from="zoom">
            <div className="cta-band">
              <div>
                <h2>Start with a Rs 500 recharge</h2>
                <p>Launch your first AI call in under 2 minutes. No monthly fee. Pay only for what you use.</p>
              </div>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <Link to="/contact" className="btn btn-light btn-lg">Start Free <ArrowRight size={18} /></Link>
                <Link to="/sample-calls" className="btn btn-lg" style={{ color: "#fff", borderColor: "rgba(255,255,255,.5)" }}><Play size={18} /> Listen to Sample Call</Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
