import { Link, Navigate, useParams } from "react-router-dom";
import { PhoneCall, CalendarCheck, Bell, ArrowRight, Check } from "lucide-react";
import { Reveal, SectionHead, Wave } from "../components/ui.jsx";

const data = {
  clinics: ["Clinics", "Fewer missed appointments", "Is your appointment tomorrow at 10:30 still fine?", "Yes, I will be there.", ["Appointment reminders", "Follow-up visit calls", "Rescheduling requests"]],
  coaching: ["Coaching", "Follow up every admission enquiry", "Would you like to attend a free demo class?", "Yes, Saturday works for me.", ["Enquiry follow-ups", "Demo class booking", "Fee reminders"]],
  salons: ["Salons", "Keep your chairs booked", "Shall I confirm your booking for 5 PM tomorrow?", "Yes, please confirm it.", ["Booking confirmations", "Offer announcements", "Win back old customers"]],
  gyms: ["Gyms", "Turn trials into members", "Your membership ends soon. Would you like to renew?", "Yes, tell me the plans.", ["Trial follow-ups", "Renewal reminders", "New batch updates"]],
  schools: ["Schools", "Answer admission interest quickly", "Would you like to book a campus visit?", "Yes, on Monday morning.", ["Admission follow-ups", "Campus visit booking", "Parent meeting reminders"]],
  jewellery: ["Jewellery", "Invite customers for festive offers (coming soon)", "Our festive collection is here. Would you like to visit?", "Sure, this weekend.", ["Festive offer calls", "Order ready updates", "Store event invites"]],
};
const icons = [PhoneCall, CalendarCheck, Bell];
const benefits = ["Calls in Hindi, English and Bengali", "Call summary and transcript", "Hot, warm and cold lead tags"];

export default function IndustryPage() {
  const { slug } = useParams();
  const d = data[slug];
  if (!d) return <Navigate to="/industries" replace />;
  const [name, title, ask, reply, uses] = d;
  return (
    <div key={slug}>
      <section className="page-hero ind-hero" style={{ paddingTop: "calc(var(--nav-h) + 40px)" }}>
        <div className="blob b1" /><div className="blob b2" /><div className="dots" />
        <div className="container ind-grid">
          <div>
            <Reveal><span className="eyebrow">Industries - {name}</span></Reveal>
            <Reveal delay={0.08}><h1>AI Calling for <span className="grad-text">{name}</span></h1></Reveal>
            <Reveal delay={0.16}><p className="lead" style={{ marginTop: 18 }}>{title}</p></Reveal>
            <ul className="ticks">
              {benefits.map((b) => <li key={b}><span className="tick"><Check size={14} strokeWidth={3} /></span>{b}</li>)}
            </ul>
            <div className="hero-cta">
              <Link to="/contact" className="btn btn-primary btn-lg">Request a demo <ArrowRight size={18} /></Link>
              <Link to="/sample-calls" className="btn btn-outline btn-lg">Sample calls</Link>
            </div>
          </div>
          <Reveal from="right">
            <div className="phone">
              <div className="phone-top"><div><strong>Dialwala AI</strong><small>{name}</small></div><span className="live">00:42</span></div>
              <div className="chat">
                <div className="msg ai"><span>{ask}</span></div>
                <div className="msg user"><span>{reply}</span></div>
                <div className="msg ai"><span>Thank you. I have noted it.</span></div>
              </div>
              <Wave playing count={24} />
            </div>
          </Reveal>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Use cases" title="What the AI can handle" />
          <div className="grid grid-3">
            {uses.map((u, i) => {
              const Icon = icons[i];
              return (
                <Reveal key={u} delay={i * 0.1}>
                  <div className="card usecase"><div className="icon-box"><Icon size={24} /></div><h3>{u}</h3><Link to="/contact" className="link-arrow">Learn more <ArrowRight size={16} /></Link></div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
      <section className="section section-soft">
        <div className="container">
          <SectionHead eyebrow="More industries" title="Explore other industries" />
          <div className="grid grid-3">
            {Object.entries(data).filter(([k]) => k !== slug).map(([k, v]) => (
              <Link key={k} to={"/industries/" + k} className="card ind-card"><div><h3>{v[0]}</h3><small>{v[1]}</small></div><ArrowRight className="go" size={20} /></Link>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="cta-band">
            <div><h2>Try it for your business</h2><p>Talk to our team and ask for a demo.</p></div>
            <Link to="/contact" className="btn btn-light btn-lg">Contact us <ArrowRight size={18} /></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
