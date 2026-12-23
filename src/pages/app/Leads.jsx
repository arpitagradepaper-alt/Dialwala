import { useState } from "react";
import { Download } from "lucide-react";
import "../../styles/leads.css";

// Sample data only. Replace with real call results from the backend.
const leads = [
  { id: 1, name: "Rahul (sample)", phone: "9000000001", result: "Answered", tag: "Hot", summary: "Wants a site visit on Sunday.", transcript: ["AI: Can you visit this Sunday?", "Customer: Yes, 11 AM works."] },
  { id: 2, name: "Priya (sample)", phone: "9000000002", result: "Answered", tag: "Warm", summary: "Interested, asked to call next week.", transcript: ["AI: Are you still looking?", "Customer: Yes, call me next week."] },
  { id: 3, name: "Amit (sample)", phone: "9000000003", result: "Answered", tag: "Cold", summary: "Not looking right now.", transcript: ["AI: Are you still looking?", "Customer: No, not now."] },
  { id: 4, name: "Sneha (sample)", phone: "9000000004", result: "No answer", tag: "Cold", summary: "Call was not picked up.", transcript: [] },
];
const tags = ["All", "Hot", "Warm", "Cold"];

const download = (rows) => {
  const cell = (v) => `"${String(v).replace(/"/g, '""')}"`;
  const csv = [["Name", "Phone", "Result", "Tag", "Summary"], ...rows.map((l) => [l.name, l.phone, l.result, l.tag, l.summary])]
    .map((r) => r.map(cell).join(",")).join("\r\n");
  const url = URL.createObjectURL(new Blob(["\ufeff" + csv], { type: "text/csv" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = "leads.csv";
  a.click();
  URL.revokeObjectURL(url);
};

export default function Leads() {
  const [tag, setTag] = useState("All");
  const [open, setOpen] = useState(null); const [q, setQ] = useState("");
  const shown = leads.filter((l) => (tag === "All" || l.tag === tag) && (l.name + l.phone).toLowerCase().includes(q.trim().toLowerCase()));

  return (
    <>
      <h1>Leads</h1>
      <p className="dw-note">Sample data. Real leads will appear after calling is connected.</p>
      <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name or number" aria-label="Search leads" style={{ marginTop: 16, padding: 12, width: "100%", maxWidth: 360, border: "1px solid var(--line)", borderRadius: 12 }} /><div className="dw-filters">
        {tags.map((t) => <button key={t} className={tag === t ? "on" : ""} onClick={() => setTag(t)}>{t}</button>)}
        <button className="dw-csv" onClick={() => download(shown)}><Download size={16} /> Download CSV</button>
      </div>
      {shown.map((l) => (
        <section className="dw-box" key={l.id}>
          <div className="dw-row">
            <div><h3>{l.name}</h3><p>+91 {l.phone}, {l.result}</p></div>
            <span className={"dw-tag " + l.tag.toLowerCase()}>{l.tag}</span>
          </div>
          <p>{l.summary}</p><p style={{ display: "flex", gap: 16, fontWeight: 700 }}><a href={"tel:+91" + l.phone}>Call</a><a href={"https://wa.me/91" + l.phone} target="_blank" rel="noreferrer">WhatsApp</a></p>
          <button className="dw-more" aria-expanded={open === l.id} onClick={() => setOpen(open === l.id ? null : l.id)}>
            {open === l.id ? "Hide details" : "View details"}
          </button>
          {open === l.id && (
            <div className="dw-detail">
              <b>Transcript</b>
              {l.transcript.length ? l.transcript.map((line) => <p key={line}>{line}</p>) : <p>No transcript.</p>}
              <b>Recording</b>
              <p>No recording in the demo.</p>
            </div>
          )}
        </section>
      ))}
    </>
  );
}