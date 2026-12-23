import { useState } from "react";
import { SITE, waLink } from "../../config/site.js";
import "../../styles/account.css";

const help = [
  ["How do I add contacts?", "Open Upload and choose a CSV or Excel file with name and phone."],
  ["How do I start calling?", "Create a campaign, then press Start. In this demo no real call is made."],
  ["How do I change the greeting?", "Open Settings, then Edit agent setup."],
];
const read = () => JSON.parse(localStorage.getItem("dw_admin_tickets")) || [];

export default function Support() {
  const user = localStorage.getItem("dw_user");
  const [msg, setMsg] = useState("");
  const [list, setList] = useState(read);
  const mine = list.filter((t) => t.phone === user);

  const send = () => {
    const next = [{ id: Date.now(), phone: user, who: "+91 " + user, msg: msg.trim(), status: "Open", reply: "" }, ...read()];
    localStorage.setItem("dw_admin_tickets", JSON.stringify(next));
    setList(next);
    setMsg("");
  };

  return (
    <>
      <h1>Support</h1>
      <section className="dw-box">
        <h3>Help</h3>
        {help.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
      </section>
      <section className="dw-box dw-fields">
        <h3>Raise a ticket</h3>
        <label>Your problem<textarea rows={4} value={msg} onChange={(e) => setMsg(e.target.value)} /></label>
        <button className="dw-primary" disabled={!msg.trim()} onClick={send}>Send ticket</button>
        <p><a href={waLink("Hello, I need help with Dialwala.")} target="_blank" rel="noreferrer">WhatsApp</a> | <a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
      </section>
      <section className="dw-box">
        <h3>My tickets</h3>
        {mine.length === 0 ? <p>No tickets yet.</p> : mine.map((t) => (
          <div key={t.id} style={{ borderTop: "1px solid var(--line)", padding: "12px 0" }}>
            <div className="dw-row"><b>{t.msg}</b><span className="dw-tag">{t.status}</span></div>
            <p>{t.reply ? "Admin: " + t.reply : "Waiting for reply."}</p>
          </div>
        ))}
      </section>
    </>
  );
}
