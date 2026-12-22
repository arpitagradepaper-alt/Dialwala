import { Link } from "react-router-dom";
import {
  XCircle, CheckCircle2, LayoutDashboard, Megaphone, Users, Wallet, Settings, Headphones, Download,
  Building2, Stethoscope, GraduationCap, Scissors, Dumbbell, School, ArrowRight, Check,
} from "lucide-react";
import { Reveal, SectionHead } from "./ui.jsx";
import "../styles/home2.css";

/* ---------- Problem -> Solution ---------- */
const problems = [
  { pain: "Leads wait for a call-back and go to a competitor.", fix: "The AI calls every new lead within minutes, in their own language." },
  { pain: "Your team can't call hundreds of leads every day.", fix: "Upload a list once. The AI calls everyone, within the timings you choose." },
  { pain: "Hiring and managing callers is costly.", fix: "Pay per minute from Rs 3.19. No salary, no monthly fee." },
];

export function Problem() {
  return (
    <section className="section">
      <div className="container">
        <SectionHead eyebrow="The problem" title="Leads don't wait. Your follow-up shouldn't either." text="Most small businesses lose customers simply because nobody called back in time." />
        <div className="grid grid-3">
          {problems.map((p, i) => (
            <Reveal key={p.pain} delay={i * 0.1}>
              <div className="card prob" style={{ height: "100%" }}>
                <div className="prob-row bad"><XCircle size={20} /><span>{p.pain}</span></div>
                <div className="prob-arrow"><ArrowRight size={16} /></div>
                <div className="prob-row good"><CheckCircle2 size={20} /><span><b>With Dialwala: </b>{p.fix}</span></div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Dashboard preview ---------- */
const side = [
  { icon: LayoutDashboard, label: "Dashboard", on: true }, { icon: Megaphone, label: "Campaigns" },
  { icon: Users, label: "Leads" }, { icon: Wallet, label: "Wallet" }, { icon: Settings, label: "Settings" },
];
const leads = [
  { n: "Rahul Sharma", note: "2BHK - site visit Sunday", t: "hot", l: "Hot" },
  { n: "Priya Nair", note: "Wants price details", t: "warm", l: "Warm" },
  { n: "Sneha Patil", note: "Call back tomorrow", t: "warm", l: "Warm" },
  { n: "Amit Verma", note: "Not interested", t: "cold", l: "Cold" },
];
const points = [
  "Start, pause and stop campaigns anytime",
  "Every lead with summary, transcript and recording",
  "Download leads as a CSV file",
  "Wallet recharge, usage history and GST invoices",
];

export function DashboardPreview() {
  return (
    <section className="section section-soft">
      <div className="container dash">
        <Reveal from="left">
          <span className="eyebrow">Your dashboard</span>
          <h2>Every call, lead and rupee in one place</h2>
          <p className="dash-sub">No spreadsheets and no guesswork. See exactly who was called, who is interested and what you spent.</p>
          <ul className="dash-points">{points.map((p) => <li key={p}><span className="tick"><Check size={13} strokeWidth={3} /></span>{p}</li>)}</ul>
          <Link to="/how-it-works" className="link-arrow">See how it works <ArrowRight size={18} /></Link>
        </Reveal>

        <Reveal from="right" delay={0.1}>
          <div className="win" aria-label="Dashboard preview">
            <div className="win-bar"><i /><i /><i /><span>app.dialwala.in</span></div>
            <div className="win-body">
              <nav className="side">{side.map(({ icon: Icon, label, on }) => <span key={label} className={on ? "on" : ""}><Icon size={15} /> {label}</span>)}</nav>
              <div className="main">
                <div className="kpis">
                  <div className="kpi"><small>Calls today</small><b>248</b></div>
                  <div className="kpi"><small>Hot leads</small><b className="g">19</b></div>
                  <div className="kpi"><small>Wallet</small><b>Rs 1,240</b></div>
                </div>
                <div className="camp">
                  <div className="camp-top"><b>Diwali Site Visit Campaign</b><span className="status"><i /> Running</span></div>
                  <div className="pbar" style={{ "--w": "68%" }}><i /></div>
                  <small>1,640 of 2,412 contacts called</small>
                </div>
                <div className="lead-list">
                  {leads.map((l) => (
                    <div className="lead-row" key={l.n}>
                      <span className="avatar">{l.n[0]}</span>
                      <span><b>{l.n}</b><small>{l.note}</small></span>
                      <span className={"tg " + l.t}>{l.l}</span>
                      <span className="mini-ic"><Headphones size={14} /></span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <p className="preview-note"><Download size={13} /> Sample preview of the dashboard</p>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Industries ---------- */
const inds = [
  { icon: Building2, t: "Real Estate", d: "Site visit follow-ups, new launches and price drops.", tag: "LIVE FIRST" },
  { icon: Stethoscope, t: "Clinics", d: "Appointment reminders and patient follow-ups." },
  { icon: GraduationCap, t: "Coaching", d: "Enquiry follow-ups and demo class booking." },
  { icon: Scissors, t: "Salons", d: "Bookings and offer follow-ups." },
  { icon: Dumbbell, t: "Gyms", d: "Trial follow-ups and renewals." },
  { icon: School, t: "Schools", d: "Admission enquiries and follow-ups." },
];

export function IndustriesGrid() {
  return (
    <section className="section">
      <div className="container">
        <SectionHead eyebrow="Industries" title="One platform for every call-driven business" text="Each industry gets its own pre-trained AI agent with ready-made scripts." />
        <div className="grid grid-3">
          {inds.map(({ icon: Icon, t, d, tag }, i) => (
            <Reveal key={t} delay={(i % 3) * 0.1}>
              <Link to="/industries" className="card ig-card">
                <div className="icon-box"><Icon size={24} /></div>
                <h3>{t}{tag && <span className="soon-tag">{tag}</span>}</h3>
                <p>{d}</p>
                <span className="link-arrow">Explore <ArrowRight size={16} /></span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
