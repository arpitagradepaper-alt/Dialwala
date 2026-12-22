import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Play, Pause, Phone, Check, ChevronDown, FileText, Flame, Mic, Clock, MessageCircle,
  ArrowRight, ShieldCheck, Bot, Volume2, Headphones, MicOff, Grid3x3,
} from "lucide-react";
import PageHero from "../components/PageHero.jsx";
import { Reveal, Wave, SectionHead } from "../components/ui.jsx";
import { samples, trackFor } from "../data/samples.js";
import { usePlayer } from "../lib/audio.js";
import "../styles/home.css";
import "../styles/pages.css";
import "../styles/samplecalls.css";

const ICON = { Hindi: "अ", English: "A", Bengali: "অ" };
const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

function SampleCard({ s, on, p, onToggle, delay }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="card sc" style={{ animationDelay: `${delay}s` }}>
      <div className="sc-head">
        <div className="sc-lang"><span className="lang-ico">{ICON[s.lang]}</span><small>{s.lang}</small></div>
        <span className={"hot-pill" + (s.warm ? " warm" : "")}><Flame size={12} /> {s.tag}</span>
      </div>
      <div><h3>{s.title}</h3></div>
      <div className="sc-sub">{s.sub}</div>

      <div className="sc-player">
        <button className="play-btn" onClick={onToggle} aria-label={on ? "Pause sample" : "Play sample"}>
          {on ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" />}
        </button>
        <Wave playing={on} count={18} />
        <span className="time">{fmt(p > 0 ? s.dur * p : s.dur)}</span>
      </div>
      <div className="prog"><i style={{ width: `${p * 100}%` }} /></div>

      <div className={"tx" + (open ? " open" : "")}>
        <div className="tx-label"><FileText size={13} /> TRANSCRIPT PREVIEW</div>
        <div>{s.lines[0][1]}</div>
        <div className="tx-full"><div>
          {s.lines.slice(1).map(([who, t], i) => (
            <div className={"ln " + who} key={i}><b>{who === "ai" ? "AI" : "LEAD"}</b><span>{t}</span></div>
          ))}
        </div></div>
        <button className="tx-btn" onClick={() => setOpen(!open)}>{open ? "Hide transcript" : "View full transcript"} <ChevronDown size={15} /></button>
      </div>

      <div className="sc-tags">
        <span><Mic size={13} /> {s.voice}</span>
        <span className={s.ok ? "ok" : ""}><Check size={13} /> {s.outcome}</span>
      </div>
    </div>
  );
}

function Library() {
  const [filter, setFilter] = useState("All");
  const pl = usePlayer();
  const tabs = ["All", "Hindi", "English", "Bengali"];
  const list = filter === "All" ? samples : samples.filter((s) => s.lang === filter);
  const count = (t) => (t === "All" ? samples.length : samples.filter((s) => s.lang === t).length);

  return (
    <section className="section" style={{ paddingTop: 0 }}>
      <div className="container">
        <div className="filter-bar">
          <div className="seg" role="tablist" aria-label="Filter by language">
            {tabs.map((t) => (
              <button key={t} role="tab" aria-selected={filter === t} className={filter === t ? "on" : ""} onClick={() => setFilter(t)}>
                {t !== "All" && <span>{ICON[t]}</span>}{t} <span className="cnt">{count(t)}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="grid grid-3" key={filter}>
          {list.map((s, i) => (
            <SampleCard key={s.id} s={s} delay={i * 0.08}
              on={pl.isPlaying("s" + s.id)} p={pl.progressOf("s" + s.id)} onToggle={() => pl.toggle(trackFor(s.id))} />
          ))}
        </div>
      </div>
    </section>
  );
}

function DemoCall() {
  const [lang, setLang] = useState("Hindi");
  const [phone, setPhone] = useState("");
  const [agree, setAgree] = useState(false);
  const [err, setErr] = useState("");
  const [left, setLeft] = useState(null);

  useEffect(() => {
    if (left === null || left <= 0) return;
    const t = setTimeout(() => setLeft(left - 1), 1000);
    return () => clearTimeout(t);
  }, [left]);

  const submit = (e) => {
    e.preventDefault();
    if (!/^[6-9]\d{9}$/.test(phone)) return setErr("Please enter a valid 10-digit Indian mobile number.");
    if (!agree) return setErr("Please accept to receive the demo call.");
    setErr("");
    // TODO (backend): POST { phone, lang } to the demo-call API here
    setLeft(30);
  };

  return (
    <section className="section section-soft">
      <div className="container">
        <Reveal from="zoom">
          <div className="demo-card">
            <div>
              <span className="eyebrow">Try live demo</span>
              <h2>Get a <span className="grad-text">Free Demo Call</span></h2>
              <p>Enter your number and our AI will call you in 30 seconds. Experience the real Dialwala voice yourself.</p>

              {left === null ? (
                <form onSubmit={submit} noValidate>
                  <div className="lang-pick">
                    {["Hindi", "English", "Bengali"].map((l) => (
                      <button type="button" key={l} className={"pill" + (lang === l ? " active" : "")} onClick={() => setLang(l)}>{l}</button>
                    ))}
                  </div>
                  <div className={"phone-input" + (err ? " bad" : "")}>
                    <span className="cc">+91</span>
                    <input type="tel" inputMode="numeric" placeholder="Enter your mobile number" value={phone} maxLength={10}
                      onChange={(e) => { setPhone(e.target.value.replace(/\D/g, "")); setErr(""); }} aria-label="Mobile number" />
                  </div>
                  <label className="consent">
                    <input type="checkbox" checked={agree} onChange={(e) => { setAgree(e.target.checked); setErr(""); }} />
                    <span>I agree to receive a one-time demo call from Dialwala on this number.</span>
                  </label>
                  <button type="submit" className="btn btn-primary btn-lg btn-block"><Phone size={18} /> Get a Free Demo Call</button>
                  {err && <p className="form-err" role="alert">{err}</p>}
                </form>
              ) : (
                <div className="calling-box">
                  <span className="status"><i /> {left > 0 ? "Request received" : "Calling now"}</span>
                  <div className="count grad-text">{left > 0 ? left : "Ring!"}</div>
                  <p>{left > 0 ? `Our AI will call +91 ${phone} in ${left} seconds in ${lang}.` : `Please pick up your phone, +91 ${phone}.`}</p>
                  <button className="btn btn-outline" onClick={() => { setLeft(null); setPhone(""); setAgree(false); }}>Try another number</button>
                </div>
              )}

              <div className="demo-checks">
                <span><Check size={15} /> No credit card required</span>
                <span><Check size={15} /> 30 second call</span>
                <span><Check size={15} /> Hindi / English / Bengali</span>
              </div>
            </div>

            <div className="dphone-wrap">
              <div className="float-chip dchip1"><span className="ico"><Volume2 size={18} /></span><span>AI is speaking...</span></div>
              <div className="dphone">
                <span className="call-avatar"><Bot size={30} /></span>
                <strong>Dialwala AI</strong>
                <small>Calling you now...</small>
                <Wave playing count={20} />
                <div className="t">00:12</div>
                <div className="btns"><span><MicOff size={18} /></span><span><Grid3x3 size={18} /></span><span className="end"><Phone size={18} /></span></div>
              </div>
              <div className="float-chip dchip2"><span className="ico p"><Headphones size={18} /></span><span>Natural voice<small>Real conversation</small></span></div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const human = [
  { icon: Mic, title: "Natural Voice", text: "Human-like tone, pitch and emotion in Hindi, English and Bengali." },
  { icon: Clock, title: "Pause and Listening", text: "Real pauses, natural fillers and smart listening, just like a real person." },
  { icon: MessageCircle, title: "Handles Objections", text: "Answers questions, handles \"not interested\" and books follow-ups automatically." },
];

export default function SampleCalls() {
  return (
    <>
      <PageHero
        eyebrow="Sample calls"
        title={<>Hear How Your <span className="grad-text">AI Caller</span> Sounds</>}
        text="Real sample conversations in Hindi, English and Bengali. Listen to the natural calls your customers will receive."
      >
        <div className="badges-row">
          <span><ShieldCheck size={17} /> DND compliant</span>
          <span><Mic size={17} /> Natural voices</span>
          <span><Check size={17} /> Recordings and transcripts</span>
        </div>
      </PageHero>

      <Library />
      <DemoCall />

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Why it sounds human" title="Natural. Conversational. Human-like." text="Our AI doesn't sound like a robot. It talks like your best salesperson." />
          <div className="grid grid-3">
            {human.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 0.1}>
                <div className="card human" style={{ height: "100%" }}>
                  <div className="icon-box"><Icon size={24} /></div>
                  <h3>{title}</h3><p>{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal from="zoom">
            <div className="cta-band">
              <div>
                <h2>Let your customers hear the difference</h2>
                <p>Start with Dialwala today. No setup needed, pay only for the minutes you use.</p>
              </div>
              <Link to="/faq" className="btn btn-light btn-lg">Start Free <ArrowRight size={18} /></Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
