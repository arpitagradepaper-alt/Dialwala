import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Smartphone, FileUp, Wallet, Sparkles, Copy, Check, FileSpreadsheet, Flame, Sun, Snowflake,
  FileText, Play, Mic, MessageCircle, ShieldCheck, Clock, Zap, ArrowRight, Phone, Languages, Bot,
} from "lucide-react";
import PageHero from "../components/PageHero.jsx";
import { Reveal, Counter, Wave, SectionHead } from "../components/ui.jsx";
import "../styles/home.css";
import "../styles/pages.css";
import "../styles/industries.css";
import "../styles/howitworks.css";
import { RecBtn, RecWave } from "../components/AudioBits.jsx";

/* ---------- step visuals ---------- */
function NumberVisual() {
  const [copied, setCopied] = useState(false);
  const num = "+91 80471 23456";
  const copy = async () => {
    try { await navigator.clipboard.writeText(num); setCopied(true); setTimeout(() => setCopied(false), 1600); } catch { /* ignore */ }
  };
  return (
    <div className="vis">
      <small className="vis-label">Your dedicated number (sample)</small>
      <div className="num-row">
        <b>{num}</b>
        <button className="icon-btn" onClick={copy} aria-label="Copy number">{copied ? <Check size={18} /> : <Copy size={18} />}</button>
      </div>
      <span className="status"><i /> Active</span>
      <div className="toggles">
        <span><Check size={14} /> Incoming enabled</span>
        <span><Check size={14} /> Outgoing enabled</span>
      </div>
    </div>
  );
}

function UploadVisual() {
  return (
    <div className="vis">
      <div className="file">
        <span className="fi"><FileSpreadsheet size={22} /></span>
        <div><b>customers.xlsx</b><small>2.4 MB - Just now</small></div>
      </div>
      <div className="bar" style={{ "--w": "100%" }}><i /></div>
      <div className="bar-cap"><span>Uploading and cleaning...</span><span>100%</span></div>
      <div className="mini-stats">
        <div><b>2,480</b><small>Total contacts</small></div>
        <div className="good"><b>2,412</b><small>DND cleared</small></div>
        <div className="good"><b>97.3%</b><small>Valid</small></div>
      </div>
    </div>
  );
}

function WalletVisual() {
  const [amt, setAmt] = useState(1000);
  return (
    <div className="wallet">
      <small>Wallet balance</small>
      <div className="bal">Rs {amt.toLocaleString("en-IN")}</div>
      <div className="eq">= about {Math.floor(amt / 3.19).toLocaleString("en-IN")} minutes of AI calling</div>
      <div className="amounts">
        {[500, 1000, 2000, 5000].map((a) => (
          <button key={a} className={amt === a ? "on" : ""} onClick={() => setAmt(a)}>Rs {a.toLocaleString("en-IN")}</button>
        ))}
      </div>
      <Link to="/pricing" className="btn btn-light btn-block">Add Money <ArrowRight size={16} /></Link>
      <div className="secure"><ShieldCheck size={15} /> Secure payments - UPI, Cards, Net Banking</div>
    </div>
  );
}

function LeadsVisual() {
  return (
    <div className="vis">
      <div className="lead-tiles">
        <div className="lead-tile hot"><Flame size={20} /><b><Counter to={8} /></b><span>Hot - ready to buy</span></div>
        <div className="lead-tile warm"><Sun size={20} /><b><Counter to={21} /></b><span>Warm - follow up</span></div>
        <div className="lead-tile cold"><Snowflake size={20} /><b><Counter to={35} /></b><span>Cold - not interested</span></div>
      </div>
      <div className="lead-note"><Check size={15} /> Leads delivered to your dashboard and WhatsApp</div>
    </div>
  );
}

const steps = [
  { icon: Smartphone, title: "Buy Your Dedicated Number", text: "Choose a dedicated number for your business. We handle the setup and telephony for you.", ticks: ["Instant activation", "Dedicated to you", "Can be listed on Google Business"], Visual: NumberVisual },
  { icon: FileUp, title: "Upload Contacts", text: "Upload your customer list in CSV or Excel. We automatically clean it and check DND numbers before dialing.", ticks: ["Auto de-duplication", "Number validation", "DND check"], Visual: UploadVisual },
  { icon: Wallet, title: "Recharge Wallet", text: "Add balance to your wallet and pay per minute. Transparent pricing with no hidden charges.", ticks: ["Pay as you go", "No monthly fee", "GST invoice included"], Visual: WalletVisual },
  { icon: Sparkles, title: "AI Calls and You Get Leads", text: "Our AI calls in your customer's language, understands replies, handles objections and qualifies intent in real time.", ticks: ["Natural conversations", "Objection handling", "Instant lead tagging"], Visual: LeadsVisual },
];

/* ---------- live call demo ---------- */
const demos = {
  Bengali: [
    ["ai", "\u09a8\u09ae\u09b8\u09cd\u0995\u09be\u09b0 \u09b0\u09be\u09b9\u09c1\u09b2 \u09ac\u09be\u09ac\u09c1, \u0986\u09ae\u09bf \u09aa\u09cd\u09b0\u09bf\u09af\u09bc\u09be \u09ac\u09b2\u099b\u09bf\u0964 \u0986\u09aa\u09a8\u09bf \u0995\u09bf \u09ab\u09cd\u09b2\u09cd\u09af\u09be\u099f \u0996\u09c1\u0981\u099c\u099b\u09c7\u09a8?"],
    ["user", "\u09b9\u09cd\u09af\u09be\u0981, \u09ac\u09be\u099c\u09c7\u099f 90 \u09b2\u09be\u0996\u0964"],
    ["ai", "\u09b0\u09ac\u09bf\u09ac\u09be\u09b0 11\u099f\u09be\u09af\u09bc \u09b8\u09be\u0987\u099f \u09a6\u09c7\u0996\u09a4\u09c7 \u0986\u09b8\u09ac\u09c7\u09a8?"],
    ["user", "\u09b9\u09cd\u09af\u09be\u0981, \u0995\u09a8\u09ab\u09be\u09b0\u09cd\u09ae \u0995\u09b0\u09c1\u09a8\u0964"],
    ["ok", "Call ended - Lead qualified: Hot"],
  ],
  Hindi: [
    ["ai", "Namaste Rahul ji, main Priya bol rahi hoon. Kya aap apne liye ghar dekh rahe hain?"],
    ["user", "Haan, do kamre ka ghar chahiye."],
    ["ai", "Humare paas aapke budget mein achhe vikalp hain. Kya aap ravivaar ko dekhne aa sakte hain?"],
    ["user", "Theek hai, ravivaar subah 11 baje."],
    ["ok", "Call ended - Lead qualified: Hot"],
  ],
  English: [
    ["ai", "Hello Rahul, this is Priya from Dialwala. Are you still looking for a 2BHK apartment?"],
    ["user", "Yes, my budget is around 90 lakh."],
    ["ai", "Great! I can book a site visit for Sunday at 11 AM. Shall I confirm it?"],
    ["user", "Yes, please confirm."],
    ["ok", "Call ended - Lead qualified: Hot"],
  ],
};

function LiveDemo() {
  const [lang, setLang] = useState("Bengali");
  return (
    <section className="section section-soft">
      <div className="container script-layout">
        <Reveal from="left">
          <span className="eyebrow">Live example</span>
          <h2>See What a Real Call Looks Like</h2>
          <p style={{ color: "var(--muted)", marginTop: 12 }}>Our AI speaks naturally, friendly, persuasive and on-script. Pick a language to see how the conversation changes.</p>
          <div className="demo-tabs">
            {Object.keys(demos).map((l) => <button key={l} className={"pill" + (lang === l ? " active" : "")} onClick={() => setLang(l)}>{l}</button>)}
          </div>
          <div className="demo-feats">
            <div><span className="ico"><Languages size={20} /></span><span><strong>Bengali, Hindi, English</strong><small>Speaks your language</small></span></div>
            <div><span className="ico"><Mic size={20} /></span><span><strong>Understands intent</strong><small>Detects interest, objections and questions</small></span></div>
            <div><span className="ico"><Bot size={20} /></span><span><strong>Human-like voice</strong><small>Natural pauses, tone and pitch</small></span></div>
          </div>
        </Reveal>

        <Reveal from="right">
          <div className="phone">
            <div className="phone-top">
              <div><strong>Dialwala AI</strong><small>Real Estate - {lang}</small></div>
              <span className="live">02:18</span>
            </div>
            <div className="chat" key={lang}>
              {demos[lang].map(([who, text], i) => (
                <div key={i} className={"msg " + who} style={{ animationDelay: `${i * 0.18}s` }}>{text}</div>
              ))}
            </div>
            <Wave playing count={24} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- after the call ---------- */
function After() {
  return (
    <section className="section">
      <div className="container">
        <SectionHead eyebrow="After the call" title="What Happens After the Call?" text="Every call is automatically processed and delivered to you, with no manual work and complete visibility." />
        <div className="grid grid-3">
          <Reveal>
            <div className="card after-card" style={{ height: "100%" }}>
              <h3><FileText size={22} /> Lead Summary</h3>
              <p>AI-generated summary, intent, score and next action for every lead.</p>
              <div className="mini">
                <div className="mini-head"><span className="avatar">R</span><div><b>Rahul Sharma</b><small>Interested in 2BHK - Site visit Sunday</small></div><span className="tag-hot">Hot</span></div>
                <div className="score"><span>Score</span><div className="bar" style={{ "--w": "92%" }}><i /></div><span>92/100</span></div>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="card after-card" style={{ height: "100%" }}>
              <h3><Play size={22} /> Call Recording</h3>
              <p>Listen to the full call recording anytime, with transcript and highlights.</p>
              <div className="mini rec">
                <RecBtn />
                <RecWave /><span>02:18</span>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="card after-card" style={{ height: "100%" }}>
              <h3><MessageCircle size={22} /> Follow-up</h3>
              <p>Instant notifications on WhatsApp, email and your dashboard.</p>
              <div className="mini wa">
                <b><Zap size={15} /> New Hot Lead!</b>
                <p>Rahul Sharma wants a site visit tomorrow at 11 AM.</p>
                <Link to="/contact" className="btn">View Lead</Link>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default function HowItWorks() {
  return (
    <>
      <PageHero
        eyebrow="How it works"
        title={<>How Dialwala Works in <span className="grad-text">4 Simple Steps</span></>}
        text="From getting your dedicated number to receiving qualified leads. Set up your first AI calling campaign in minutes, no technical skills needed."
      >
        <div className="badges-row">
          <span><Check size={17} /> No setup required</span>
          <span><ShieldCheck size={17} /> DND compliant calling</span>
          <span><Clock size={17} /> Go live in 10 minutes</span>
        </div>
      </PageHero>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="tl">
            {steps.map(({ icon: Icon, title, text, ticks, Visual }, i) => (
              <div className="tl-row" key={title}>
                <Reveal from="zoom"><span className="tl-num">{String(i + 1).padStart(2, "0")}</span></Reveal>
                <Reveal delay={0.08}>
                  <div className="card tl-card">
                    <div>
                      <div className="icon-box"><Icon size={24} /></div>
                      <h3>{title}</h3>
                      <p>{text}</p>
                      <div className="mini-ticks">{ticks.map((t) => <span key={t}><Check size={14} /> {t}</span>)}</div>
                    </div>
                    <Visual />
                  </div>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      <LiveDemo />
      <After />

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal from="zoom">
            <div className="cta-band">
              <div>
                <h2>Start Your First Campaign Today</h2>
                <p>Get your dedicated number and launch your first AI calling campaign within minutes.</p>
                <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 22 }}>
                  <Link to="/contact" className="btn btn-light btn-lg">Start Free Now <ArrowRight size={18} /></Link>
                  <Link to="/contact" className="btn btn-lg" style={{ color: "#fff", borderColor: "rgba(255,255,255,.5)" }}><Phone size={18} /> Talk to Sales</Link>
                </div>
              </div>
              <div className="cta-stats">
                <div><b>10 min</b><span>Setup time</span></div>
                <div><b><Counter to={2400} suffix="+" /></b><span>Calls / day</span></div>
                <div><b>4.9/5</b><span>Customer rating</span></div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
