import { useEffect, useState } from "react";
import { NavLink, Navigate, Route, Routes, useNavigate } from "react-router-dom";
import { Users, Hash, PhoneCall, LifeBuoy, FileText, BarChart3, LogOut, List, UserCog } from "lucide-react";
import Logo from "../components/Logo.jsx";
import { AdminHeader, AdminProfile } from "./AdminProfile.jsx";
import { CallLogs, Reports } from "./AdminMore.jsx";
import "../styles/dashboard.css";

// DEMO ONLY: sample data saved in this browser. Real login and data need a backend.
function useStore(key, start) {
  const [v, set] = useState(() => JSON.parse(localStorage.getItem(key)) || start);
  useEffect(() => localStorage.setItem(key, JSON.stringify(v)), [key, v]);
  return [v, set];
}
const update = (list, id, change) => list.map((x) => (x.id === id ? { ...x, ...change } : x));
const field = { display: "block", width: "100%", margin: "6px 0", padding: 10, border: "1px solid var(--line)", borderRadius: 10, font: "inherit" };
const Box = ({ title, tag, text, children }) => (
  <section className="dw-box">
    <div className="dw-row"><h3>{title}</h3>{tag && <span className="dw-tag">{tag}</span>}</div>
    {text && <p>{text}</p>}
    <div className="dw-amounts">{children}</div>
  </section>
);

function UsersPage() {
  const [list, set] = useStore("dw_admin_users", [
    { id: 1, name: "Sample Properties", phone: "9000000001", balance: 1500, log: "" },
    { id: 2, name: "Sample Clinic", phone: "9000000002", balance: 300, log: "" },
  ]);
  const [q, setQ] = useState("");
  const adjust = (u, sign) => {
    const amt = Number(window.prompt("Amount (Rs)"));
    if (!(amt > 0) || (sign < 0 && amt > u.balance)) return window.alert("Invalid amount");
    const reason = window.prompt("Reason")?.trim();
    if (reason) set(update(list, u.id, { balance: u.balance + sign * amt, history: [`${new Date().toLocaleDateString("en-IN")}: ${sign > 0 ? "Added" : "Removed"} Rs ${amt} (${reason})`, ...(u.history || [])] }));
  };
  return (<>
    <h1>Users and wallet</h1>
    <div className="ap-stats"><div><b>{list.length}</b>Clients</div><div><b>Rs {list.reduce((s, u) => s + u.balance, 0)}</b>Wallet balance</div><div><b>{list.filter((u) => u.balance < 500).length}</b>Low balance</div></div>
    <input style={field} placeholder="Search name or number" value={q} onChange={(e) => setQ(e.target.value)} />
    {list.filter((u) => (u.name + u.phone).toLowerCase().includes(q.toLowerCase())).map((u) => (
      <Box key={u.id} title={u.name} tag={`Rs ${u.balance}`} text={`+91 ${u.phone}`}>
        <button onClick={() => adjust(u, 1)}>Add money</button>
        <button onClick={() => adjust(u, -1)}>Remove money</button>
        {u.history && <details style={{ width: "100%" }}><summary>Wallet history</summary>{u.history.map((h, i) => <p key={i}>{h}</p>)}</details>}
      </Box>
    ))}
  </>);
}

function Numbers() {
  const [list, set] = useStore("dw_admin_numbers", [
    { id: 1, num: "+91 80 0000 0001", owner: "Sample Properties" },
    { id: 2, num: "+91 33 0000 0003", owner: "" },
  ]);
  const assign = (n) => {
    const owner = window.prompt("Client name")?.trim();
    if (owner) set(update(list, n.id, { owner }));
  };
  return (<>
    <h1>Numbers</h1>
    <div className="dw-amounts"><button onClick={() => { const num = window.prompt("New number")?.trim(); if (num) set([...list, { id: Date.now(), num, owner: "" }]); }}>+ Add number</button></div>
    {list.map((n) => (
      <Box key={n.id} title={n.num} tag={n.owner ? "Assigned" : "Free"} text={n.owner}>
        {n.owner ? <button onClick={() => set(update(list, n.id, { owner: "" }))}>Take back</button> : <button onClick={() => assign(n)}>Assign</button>}
      </Box>
    ))}
  </>);
}

function Calls() {
  const [list, set] = useStore("dw_admin_campaigns", [
    { id: 1, name: "Weekend site visits", client: "Sample Properties", calls: 120, failed: 9, why: "No answer, switched off", status: "Running" },
    { id: 2, name: "Appointment reminders", client: "Sample Clinic", calls: 40, failed: 2, why: "Wrong number", status: "Running" },
  ]);
  return (<>
    <h1>Campaigns and calls</h1>
    {list.map((c) => (
      <Box key={c.id} title={c.name} tag={c.status} text={`${c.client}: ${c.calls} calls, ${c.failed} failed (${c.why})`}>
        <button onClick={() => set(update(list, c.id, { status: c.status === "Running" ? "Stopped" : "Running" }))}>{c.status === "Running" ? "Stop" : "Allow again"}</button>
      </Box>
    ))}
  </>);
}

function Tickets() {
  const [list, set] = useStore("dw_admin_tickets", [
    { id: 1, who: "Sample Clinic", msg: "Recharge done but balance not added.", status: "Open", reply: "" },
  ]);
  return (<>
    <h1>Support tickets</h1>
    {list.map((t) => (
      <Box key={t.id} title={t.who} tag={t.status} text={t.msg}>
        <textarea style={field} rows={3} placeholder="Reply note" value={t.reply} onChange={(e) => set(update(list, t.id, { reply: e.target.value }))} />
        {["Open", "In progress", "Closed"].map((s) => <button key={s} onClick={() => set(update(list, t.id, { status: s }))}>{s}</button>)}
      </Box>
    ))}
  </>);
}

function Templates() {
  const [list, set] = useStore("dw_admin_templates", ["Real estate", "Clinic", "Coaching"].map((name, id) => (
    { id, name, greeting: "Namaste, I am calling about your enquiry.", script: "Confirm the enquiry and ask the questions.", questions: "When can you visit?" }
  )));
  return (<>
    <h1>Agent templates</h1>
    <p>Changes save automatically.</p>
    <div className="dw-amounts"><button onClick={() => { const name = window.prompt("Industry name")?.trim(); if (name) set([...list, { id: Date.now(), name, greeting: "", script: "", questions: "" }]); }}>+ Add template</button></div>
    {list.map((t) => (
      <Box key={t.id} title={t.name}>
        {["greeting", "script", "questions"].map((k) => (
          <label key={k} style={{ width: "100%" }}>{k[0].toUpperCase() + k.slice(1)}
            <textarea style={field} rows={2} value={t[k]} onChange={(e) => set(update(list, t.id, { [k]: e.target.value }))} />
          </label>
        ))}
      </Box>
    ))}
  </>);
}

const pages = [
  ["", "Users", Users, UsersPage],
  ["numbers", "Numbers", Hash, Numbers],
  ["calls", "Calls", PhoneCall, Calls],
  ["logs", "Logs", List, CallLogs],
  ["tickets", "Tickets", LifeBuoy, Tickets],
  ["templates", "Agents", FileText, Templates],
  ["profile", "Profile", UserCog, AdminProfile],
  ["reports", "Reports", BarChart3, Reports],
];

export function AdminLogin() {
  const [pass, setPass] = useState("");
  const [err, setErr] = useState("");
  const navigate = useNavigate();
  const login = (e) => {
    e.preventDefault();
    if (pass !== "admin123") return setErr("Wrong password");
    sessionStorage.setItem("dw_admin", "1");
    navigate("/admin");
  };
  return (
    <form onSubmit={login} style={{ maxWidth: 360, margin: "0 auto", padding: "100px 16px" }}>
      <Logo />
      <h1>Admin login</h1>
      <input style={field} type="password" placeholder="Password" value={pass} onChange={(e) => setPass(e.target.value)} />
      {err && <p role="alert">{err}</p>}
      <button className="btn btn-primary btn-block">Login</button>
      <p>Demo password: admin123</p>
    </form>
  );
}

export default function Admin() {
  const navigate = useNavigate();
  if (!sessionStorage.getItem("dw_admin")) return <Navigate to="/admin/login" replace />;
  const logout = () => { sessionStorage.removeItem("dw_admin"); navigate("/admin/login"); };
  return (
    <div className="dw">
      <aside className="dw-side">
        <Logo />
        <nav>{pages.map(([path, label, Icon]) => <NavLink key={label} to={`/admin/${path}`} end><Icon size={18} />{label}</NavLink>)}</nav>
        <button onClick={logout}><LogOut size={18} />Logout</button>
      </aside>
      <div className="dw-main">
        <AdminHeader />
        <Routes>{pages.map(([path, label, , Page]) => <Route key={label} path={path} element={<Page />} />)}</Routes>
      </div>
    </div>
  );
}
