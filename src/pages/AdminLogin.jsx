import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, Eye, EyeOff, ShieldCheck, Wallet, PhoneCall, BarChart3 } from "lucide-react";
import { checkLogin } from "./AdminProfile.jsx";
import Logo from "../components/Logo.jsx";
import "../styles/admin-login.css";

const points = [[Wallet, "Users and wallet control"], [PhoneCall, "Numbers and call monitoring"], [BarChart3, "Revenue reports"]];

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [show, setShow] = useState(false);
  const [err, setErr] = useState("");
  const navigate = useNavigate();
  const login = async (e) => {
    e.preventDefault();
    if (!(await checkLogin(email, pass))) return setErr("Wrong email or password.");
    sessionStorage.setItem("dw_admin", "1");
    navigate("/admin");
  };
  return (
    <div className="al">
      <div className="al-card">
        <section className="al-side">
          <span className="al-badge"><ShieldCheck size={16} /> Team only</span>
          <h2>Dialwala Admin Panel</h2>
          <p>Manage your whole calling business from one place.</p>
          <ul>{points.map(([Icon, text]) => <li key={text}><i><Icon size={18} /></i>{text}</li>)}</ul>
        </section>
        <form className="al-form" onSubmit={login}>
          <Logo />
          <h1>Welcome back</h1>
          <p>Login with your admin email and password.</p>
          <label htmlFor="al-email">Email</label>
          <div className="al-input" style={{ marginBottom: 16 }}><Mail size={18} /><input id="al-email" type="email" required value={email} placeholder="Enter email" onChange={(e) => { setEmail(e.target.value); setErr(""); }} /></div>
          <label htmlFor="al-pass">Password</label>
          <div className="al-input">
            <Lock size={18} />
            <input id="al-pass" type={show ? "text" : "password"} value={pass} placeholder="Enter password" onChange={(e) => { setPass(e.target.value); setErr(""); }} />
            <button type="button" aria-label={show ? "Hide password" : "Show password"} onClick={() => setShow(!show)}>{show ? <EyeOff size={18} /> : <Eye size={18} />}</button>
          </div>
          {err && <p className="al-error" role="alert">{err}</p>}
          <button className="al-submit">Login to dashboard</button>
          <small>Demo: admin@dialwala.com / admin123</small>
          <Link to="/">Back to website</Link>
        </form>
      </div>
    </div>
  );
}
