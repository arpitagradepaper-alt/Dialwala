import { Link, Navigate, useParams } from "react-router-dom";
import PageHero from "../components/PageHero.jsx";
import "../styles/extra.css";

const data = {
  clinics: ["Clinics", "Fewer missed appointments", ["Appointment reminders", "Follow-up visit calls", "Rescheduling requests"], "Is your appointment tomorrow at 10:30 still fine?"],
  coaching: ["Coaching centres", "Follow up every admission enquiry", ["Enquiry follow-ups", "Demo class booking", "Fee reminders"], "Would you like to attend a free demo class this week?"],
  salons: ["Salons", "Keep your chairs booked", ["Booking confirmations", "Offer announcements", "Win back old customers"], "Shall I confirm your booking for 5 PM tomorrow?"],
  gyms: ["Gyms", "Turn trials into members", ["Trial follow-ups", "Renewal reminders", "New batch updates"], "Your membership ends soon. Would you like to renew?"],
  schools: ["Schools", "Answer admission interest quickly", ["Admission follow-ups", "Campus visit booking", "Parent meeting reminders"], "Would you like to book a campus visit?"],
  jewellery: ["Jewellery stores", "Invite customers for festive offers (coming soon)", ["Festive offer calls", "Order ready updates", "Store event invites"], "Our festive collection is here. Would you like to visit?"],
};

export default function IndustryPage() {
  const { slug } = useParams();
  const d = data[slug];
  if (!d) return <Navigate to="/industries" replace />;
  const [name, title, uses, line] = d;
  return (
    <>
      <PageHero title={`AI calling for ${name.toLowerCase()}`} text={title} />
      <section className="section">
        <div className="container">
          <h2>What the AI can handle</h2>
          <div className="grid grid-3">
            {uses.map((u) => <div className="card use-card" key={u}><h3>{u}</h3></div>)}
          </div>
          <blockquote className="sample-line"><small>Sample line</small>{line}</blockquote>
          <div className="page-cta">
            <Link to="/contact" className="btn btn-primary btn-lg">Request a demo</Link>
            <Link to="/pricing" className="btn btn-outline btn-lg">See pricing</Link>
          </div>
        </div>
      </section>
    </>
  );
}