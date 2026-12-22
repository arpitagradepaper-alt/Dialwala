import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../../styles/campaigns.css";

const read = (key) => JSON.parse(localStorage.getItem(key)) || [];

export default function Campaigns() {
  const contacts = read("dw_contacts");
  const [list, setList] = useState(() => read("dw_campaigns"));
  const [name, setName] = useState("");
  const [when, setWhen] = useState("");

  useEffect(() => localStorage.setItem("dw_campaigns", JSON.stringify(list)), [list]);

  const create = (e) => {
    e.preventDefault();
    const status = when ? "Scheduled" : "Draft";
    setList([{ id: Date.now(), name: name.trim(), when, total: contacts.length, status }, ...list]);
    setName("");
    setWhen("");
  };
  const change = (id, status) => setList(list.map((c) => (c.id === id ? { ...c, status } : c)));

  return (
    <>
      <h1>Campaigns</h1>
      {contacts.length === 0 ? (
        <section className="dw-box"><p>Upload contacts before creating a campaign. <Link to="/app/upload">Upload contacts</Link></p></section>
      ) : (
        <form className="dw-box dw-form" onSubmit={create}>
          <h3>New campaign ({contacts.length} contacts)</h3>
          <label>Name<input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Weekend site visits" /></label>
          <label>Schedule (optional)<input type="datetime-local" value={when} onChange={(e) => setWhen(e.target.value)} /></label>
          <button className="dw-save" disabled={!name.trim()}>Create campaign</button>
        </form>
      )}

      <p className="dw-note">Demo only: no real calls are made.</p>
      {list.map((c) => (
        <section className="dw-box" key={c.id}>
          <div className="dw-row">
            <h3>{c.name}</h3>
            <span className={"dw-tag " + c.status.toLowerCase()}>{c.status}</span>
          </div>
          <p>{c.total} contacts{c.when && `, scheduled for ${new Date(c.when).toLocaleString("en-IN")}`}</p>
          {c.status !== "Stopped" && (
            <div className="dw-amounts">
              {c.status === "Running"
                ? <button onClick={() => change(c.id, "Paused")}>Pause</button>
                : <button onClick={() => change(c.id, "Running")}>{c.status === "Paused" ? "Resume" : "Start"}</button>}
              <button onClick={() => change(c.id, "Stopped")}>Stop</button>
            </div>
          )}
        </section>
      ))}
    </>
  );
}