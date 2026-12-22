import { useState } from "react";
import { Link } from "react-router-dom";
import "../../styles/account.css";

const start = { name: "", email: "", team: "", from: "10:00", to: "19:00", whatsapp: true, mail: false };

export default function Settings() {
  const [f, setF] = useState(() => JSON.parse(localStorage.getItem("dw_settings")) || start);
  const [saved, setSaved] = useState(false);
  const bind = (key) => ({ value: f[key], onChange: (e) => { setF({ ...f, [key]: e.target.value }); setSaved(false); } });
  const check = (key) => ({ type: "checkbox", checked: f[key], onChange: (e) => { setF({ ...f, [key]: e.target.checked }); setSaved(false); } });
  const save = (e) => {
    e.preventDefault();
    localStorage.setItem("dw_settings", JSON.stringify(f));
    setSaved(true);
  };

  return (
    <>
      <h1>Settings</h1>
      <form className="dw-fields" onSubmit={save}>
        <section className="dw-box">
          <h3>Profile</h3>
          <label>Your name<input {...bind("name")} /></label>
          <label>Email<input type="email" {...bind("email")} /></label>
        </section>
        <section className="dw-box">
          <h3>Team</h3>
          <label>Team member numbers<textarea rows={2} placeholder="One number per line" {...bind("team")} /></label>
        </section>
        <section className="dw-box">
          <h3>Call timings</h3>
          <label>From<input type="time" required {...bind("from")} /></label>
          <label>To<input type="time" required min={f.from} {...bind("to")} /></label>
        </section>
        <section className="dw-box">
          <h3>Notifications</h3>
          <label className="dw-check"><input {...check("whatsapp")} /> WhatsApp</label>
          <label className="dw-check"><input {...check("mail")} /> Email</label>
        </section>
        <button className="dw-primary">{saved ? "Saved" : "Save settings"}</button>
      </form>
      <section className="dw-box dw-links">
        <Link to="/app/setup">Edit agent setup</Link>
        <Link to="/app/support">Help and support</Link>
      </section>
    </>
  );
}