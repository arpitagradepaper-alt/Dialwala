import { useState } from "react";
import { SITE, waLink } from "../../config/site.js";
import "../../styles/account.css";

const help = [
  ["How do I add contacts?", "Open Upload and choose a CSV or Excel file with name and phone."],
  ["How do I start calling?", "Create a campaign, then press Start. In this demo no real call is made."],
  ["How do I change the greeting?", "Open Settings, then Edit agent setup."],
];

export default function Support() {
  const [msg, setMsg] = useState("");
  return (
    <>
      <h1>Support</h1>
      <section className="dw-box">
        <h3>Help</h3>
        {help.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
      </section>
      <section className="dw-box dw-fields">
        <h3>Send a ticket on WhatsApp</h3>
        <label>Your problem<textarea rows={4} value={msg} onChange={(e) => setMsg(e.target.value)} /></label>
        {msg.trim()
          ? <a className="dw-primary" href={waLink(`Support ticket: ${msg.trim()}`)} target="_blank" rel="noreferrer">Send on WhatsApp</a>
          : <p>Write your problem to get the WhatsApp button.</p>}
        <p>Email: <a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
      </section>
    </>
  );
}