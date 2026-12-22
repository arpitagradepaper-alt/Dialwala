import { useState } from "react";
import { MessageCircle, Mail, Copy, Check, Send, ArrowRight } from "lucide-react";
import { SITE, waLink } from "../config/site.js";
import "../styles/home.css";
import "../styles/faq.css";

const EMPTY = { name: "", phone: "", business: "", message: "" };

export default function ContactCard({ title = "Talk to Us", sub = "Have a question or want a demo? We'd love to hear from you." }) {
  const [f, setF] = useState(EMPTY);
  const [err, setErr] = useState({});
  const [url, setUrl] = useState("");
  const [copied, setCopied] = useState(false);

  const set = (k) => (e) => {
    const v = k === "phone" ? e.target.value.replace(/\D/g, "").slice(0, 10) : e.target.value;
    setF({ ...f, [k]: v });
    setErr({ ...err, [k]: "" });
  };

  const copy = async () => {
    try { await navigator.clipboard.writeText(SITE.email); setCopied(true); setTimeout(() => setCopied(false), 1600); } catch { /* ignore */ }
  };

  const submit = (e) => {
    e.preventDefault();
    const er = {};
    if (f.name.trim().length < 2) er.name = "Please enter your name.";
    if (!/^[6-9]\d{9}$/.test(f.phone)) er.phone = "Enter a valid 10-digit mobile number.";
    setErr(er);
    if (Object.keys(er).length) return;

    // The form message opens WhatsApp (to the Dialwala number) with everything pre-filled.
    const text = [
      "Hi Dialwala, I would like to talk to your team.",
      "",
      `Name: ${f.name.trim()}`,
      `Phone: +91 ${f.phone}`,
      f.business.trim() && `Business: ${f.business.trim()}`,
      f.message.trim() && `Message: ${f.message.trim()}`,
    ].filter((l) => l !== "" && l !== false).join("\n");
    const link = waLink(text);
    setUrl(link);
    window.open(link, "_blank", "noopener,noreferrer");
  };

  return (
    <aside className="card contact-card">
      <span className="eyebrow">Contact us</span>
      <h3>{title}</h3>
      <p className="sub">{sub}</p>

      <a className="btn btn-wa" href={waLink()} target="_blank" rel="noreferrer">
        <span><MessageCircle size={24} /><span><b>Chat on WhatsApp</b><small>Fastest response</small></span></span>
        <ArrowRight size={18} />
      </a>

      <div className="mail-row">
        <span className="ico"><Mail size={20} /></span>
        <div><small>Email us at</small><b>{SITE.email}</b></div>
        <button className="icon-btn" onClick={copy} aria-label="Copy email">{copied ? <Check size={18} /> : <Copy size={18} />}</button>
      </div>

      {url ? (
        <div className="form-ok">
          <span className="tick"><Check size={28} strokeWidth={3} /></span>
          <h3>WhatsApp is opening</h3>
          <p>Your message is ready. Just tap <b>Send</b> in WhatsApp and our team will reply within {SITE.responseTime}.</p>
          <a className="btn btn-wa" style={{ justifyContent: "center", marginBottom: 10 }} href={url} target="_blank" rel="noreferrer"><MessageCircle size={18} /> Open WhatsApp again</a>
          <button className="btn btn-outline btn-block" onClick={() => { setUrl(""); setF(EMPTY); }}>Write another message</button>
        </div>
      ) : (
        <form onSubmit={submit} noValidate>
          <div className={"field" + (err.name ? " bad" : "")}>
            <label htmlFor="cf-name">Your Name</label>
            <input id="cf-name" value={f.name} onChange={set("name")} placeholder="Enter your full name" autoComplete="name" />
            {err.name && <div className="msg-err" role="alert">{err.name}</div>}
          </div>
          <div className={"field" + (err.phone ? " bad" : "")}>
            <label htmlFor="cf-phone">Phone Number</label>
            <input id="cf-phone" type="tel" inputMode="numeric" value={f.phone} onChange={set("phone")} placeholder="98765 43210" autoComplete="tel-national" />
            {err.phone && <div className="msg-err" role="alert">{err.phone}</div>}
          </div>
          <div className="field">
            <label htmlFor="cf-biz">Business Name <small>(Optional)</small></label>
            <input id="cf-biz" value={f.business} onChange={set("business")} placeholder="e.g. Your company / brand" autoComplete="organization" />
          </div>
          <div className="field">
            <label htmlFor="cf-msg">Message</label>
            <textarea id="cf-msg" value={f.message} onChange={set("message")} placeholder="How can we help you?" />
          </div>
          <button type="submit" className="btn btn-primary btn-lg btn-block"><Send size={17} /> Send on WhatsApp</button>
        </form>
      )}
    </aside>
  );
}
