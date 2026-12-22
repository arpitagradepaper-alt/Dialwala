import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../styles/admin-profile.css";

// DEMO ONLY: saved in this browser. Do not use a real password here.
const start = { name: "Admin", email: "admin@dialwala.com", phone: "", role: "Owner", photo: "", hash: "", alerts: true };
const load = () => ({ ...start, ...JSON.parse(localStorage.getItem("dw_admin_profile")) });
const save = (p) => {
  localStorage.setItem("dw_admin_profile", JSON.stringify(p));
  window.dispatchEvent(new Event("dw-profile"));
};
const sha = async (text) => Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text))), (b) => b.toString(16).padStart(2, "0")).join("");
const passwordOk = async (p, pass) => (p.hash ? (await sha(pass)) === p.hash : pass === "admin123");

export async function checkLogin(email, pass) {
  const p = load();
  return email.trim().toLowerCase() === p.email.toLowerCase() && passwordOk(p, pass);
}

const Avatar = ({ p }) => (p.photo ? <img className="ap-avatar" src={p.photo} alt="" /> : <span className="ap-avatar">{p.name.charAt(0).toUpperCase()}</span>);

export function AdminHeader() {
  const [p, setP] = useState(load);
  useEffect(() => {
    const refresh = () => setP(load());
    window.addEventListener("dw-profile", refresh);
    return () => window.removeEventListener("dw-profile", refresh);
  }, []);
  return <Link to="/admin/profile" className="ap-head"><span><b>{p.name}</b><small>{p.role}</small></span><Avatar p={p} /></Link>;
}

export function AdminProfile() {
  const [p, setP] = useState(load);
  const [pw, setPw] = useState({ old: "", next: "", again: "" });
  const [msg, setMsg] = useState("");
  const set = (key, value) => setP({ ...p, [key]: value });

  const photo = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      const img = await createImageBitmap(file);
      const side = Math.min(img.width, img.height);
      const c = document.createElement("canvas");
      c.width = c.height = 200;
      c.getContext("2d").drawImage(img, (img.width - side) / 2, (img.height - side) / 2, side, side, 0, 0, 200, 200);
      const next = { ...p, photo: c.toDataURL("image/jpeg", 0.85) };
      setP(next);
      save(next);
      setMsg("Photo saved.");
    } catch {
      setMsg("Choose a JPG or PNG photo.");
    }
  };
  const details = (e) => {
    e.preventDefault();
    save({ ...p, hash: load().hash });
    setMsg("Details saved.");
  };
  const password = async (e) => {
    e.preventDefault();
    if (!(await passwordOk(load(), pw.old))) return setMsg("Current password is wrong.");
    if (pw.next.length < 8) return setMsg("New password needs at least 8 characters.");
    if (pw.next !== pw.again) return setMsg("New passwords do not match.");
    const next = { ...load(), hash: await sha(pw.next) };
    save(next);
    setP(next);
    setPw({ old: "", next: "", again: "" });
    setMsg("Password changed.");
  };

  return (<>
    <h1>My profile</h1>
    {msg && <p role="status" className="ap-msg">{msg}</p>}
    <section className="dw-box ap-photo">
      <Avatar p={p} />
      <label className="ap-btn">Upload photo<input type="file" accept="image/*" onChange={photo} hidden /></label>
      {p.photo && <button className="ap-btn" onClick={() => { const next = { ...p, photo: "" }; setP(next); save(next); }}>Remove</button>}
    </section>
    <form className="dw-box ap-form" onSubmit={details}>
      <h3>Admin details</h3>
      {[["name", "Full name", "text"], ["email", "Login email", "email"], ["phone", "Mobile number", "tel"], ["role", "Role", "text"]].map(([k, label, type]) => (
        <label key={k}>{label}<input type={type} value={p[k]} required={k !== "phone"} onChange={(e) => set(k, e.target.value)} /></label>
      ))}
      <h3>Settings</h3>
      <label className="ap-check"><input type="checkbox" checked={p.alerts} onChange={(e) => set("alerts", e.target.checked)} /> Email alerts for new tickets (works after backend)</label>
      <button className="ap-btn">Save changes</button>
    </form>
    <form className="dw-box ap-form" onSubmit={password}>
      <h3>Change password</h3>
      {[["old", "Current password"], ["next", "New password"], ["again", "Confirm new password"]].map(([k, label]) => (
        <label key={k}>{label}<input type="password" required value={pw[k]} onChange={(e) => setPw({ ...pw, [k]: e.target.value })} /></label>
      ))}
      <button className="ap-btn">Change password</button>
    </form>
  </>);
}
