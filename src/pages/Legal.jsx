import { Link } from "react-router-dom";
import PageHero from "../components/PageHero.jsx";
import { SITE } from "../config/site.js";
import "../styles/detail.css";

const docs = {
  privacy: ["Privacy Policy", [
    ["What we collect", "Your name, mobile number, business details, payment records, uploaded contact lists, call recordings and transcripts."],
    ["How we use it", "To run your campaigns, bill your wallet, give support and meet legal duties. We do not sell your data."],
    ["Who processes it", "Telephony, AI, hosting and payment providers that help us run the service."],
    ["How long we keep it", "Recordings and transcripts are kept for 90 days. Account and billing records are kept as long as the law requires."],
    ["Your rights", "You can ask us to access, correct or delete your data by email."],
  ]],
  terms: ["Terms of Service", [
    ["The service", "Dialwala places AI calls to the contacts you upload."],
    ["Your responsibility", "You must have the required consent to call every contact. Spam, fraud and harassment are not allowed."],
    ["Wallet and billing", "Calls are charged from your prepaid wallet at your plan rate."],
    ["Suspension", "We may suspend accounts that break these terms or telecom rules."],
    ["Disputes", "These terms follow Indian law. Courts in Kolkata have jurisdiction."],
  ]],
  refund: ["Refund Policy", [
    ["Unused balance", "When you close your account, unused paid balance is refunded after deducting payment gateway charges. Used call minutes are not refunded."],
    ["Failed payments", "If money is debited but not added to your wallet, send us the transaction ID within 7 days."],
    ["How to request", "Email us from your registered details. Approved refunds reach the original payment method in 7 to 10 working days."],
  ]],
  compliance: ["TRAI / DND Compliance", [
    ["Consent", "Call only people who agreed to hear from your business, and keep proof of that consent."],
    ["Number series", "Promotional calls must use 140-series numbers. Service and transaction calls use the series allotted for them. Ordinary 10-digit numbers must not be used for telemarketing."],
    ["AI calls", "Automated and AI voice calls must be declared to the telecom operator in advance."],
    ["DND and opt-outs", "Respect DND preferences. If a person asks not to be called, remove them from future campaigns."],
    ["Complaints", "Report unwanted calls to us by email. Violations can lead to suspension."],
  ]],
};

export default function Legal({ type }) {
  const [title, parts] = docs[type];
  return (
    <>
      <PageHero key={type} eyebrow="Legal" title={<span className="grad-text">{title}</span>} text="Last updated: 22 December 2026" />
      <section className="section">
        <div className="container d-legal">
          <div className="d-chips">
            {Object.entries(docs).map(([k, v]) => <Link key={k} to={"/" + k} className={k === type ? "active" : ""}>{v[0]}</Link>)}
          </div>
          {parts.map(([h, p], i) => (
            <div className="d-card" key={h}><h2><span className="d-num">{i + 1}</span>{h}</h2><p>{p}</p></div>
          ))}
          <div className="d-cta">
            <h3>Have a question?</h3>
            <p><a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
          </div>
        </div>
      </section>
    </>
  );
}
