import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShieldCheck, ArrowRight, Check } from "lucide-react";
import { Reveal } from "../components/ui.jsx";
import "../styles/home.css";
import "../styles/pages.css";
import "../styles/faq.css";
import "../styles/samplecalls.css";

export default function Login() {
  const [step, setStep] = useState("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [err, setErr] = useState(""); const navigate = useNavigate();

  const sendOtp = (e) => {
    e.preventDefault();
    if (!/^[6-9]\d{9}$/.test(phone)) return setErr("Enter a valid 10-digit mobile number.");
    setErr("");
    // TODO (backend): request an OTP for this phone number
    setStep("otp");
  };
  const verify = (e) => {
    e.preventDefault();
    if (otp !== "123456") return setErr("Wrong OTP. Demo OTP is 123456.");
    setErr("");
    // TODO (backend): verify the OTP, then open the dashboard
    localStorage.setItem("dw_user", phone); navigate("/app");
  };

  return (
    <section className="page-hero login-page">
      <div className="blob b1" /><div className="blob b2" /><div className="dots" />
      <div className="container">
        <Reveal><span className="eyebrow">Login</span></Reveal>
        <Reveal delay={0.08}><h1>Welcome <span className="grad-text">back</span></h1></Reveal>
        <Reveal delay={0.16}><p className="lead">Log in with your mobile number. We will send you a one-time password.</p></Reveal>

        <Reveal from="zoom" delay={0.2}>
          <div className="card login-card">
            {step === "phone" && (
              <form onSubmit={sendOtp} noValidate>
                <label className="login-label" htmlFor="lg-phone">Mobile number</label>
                <div className={"phone-input" + (err ? " bad" : "")}>
                  <span className="cc">+91</span>
                  <input id="lg-phone" type="tel" inputMode="numeric" maxLength={10} placeholder="Enter your mobile number" value={phone}
                    onChange={(e) => { setPhone(e.target.value.replace(/\D/g, "")); setErr(""); }} />
                </div>
                {err && <p className="form-err" role="alert">{err}</p>}
                <button className="btn btn-primary btn-lg btn-block" style={{ marginTop: 18 }}>Send OTP <ArrowRight size={17} /></button>
              </form>
            )}

            {step === "otp" && (
              <form onSubmit={verify} noValidate>
                <label className="login-label" htmlFor="lg-otp">Enter the OTP sent to +91 {phone}</label>
                <div className={"phone-input" + (err ? " bad" : "")}>
                  <input id="lg-otp" className="otp" type="tel" inputMode="numeric" maxLength={6} placeholder="------" value={otp}
                    onChange={(e) => { setOtp(e.target.value.replace(/\D/g, "")); setErr(""); }} autoFocus />
                </div>
                {err && <p className="form-err" role="alert">{err}</p>}
                <button className="btn btn-primary btn-lg btn-block" style={{ marginTop: 18 }}>Verify and Login</button>
                <button type="button" className="tx-btn" style={{ marginTop: 14 }} onClick={() => { setStep("phone"); setOtp(""); }}>Change number</button>
              </form>
            )}

            {step === "done" && (
              <div className="form-ok">
                <span className="tick"><Check size={28} strokeWidth={3} /></span>
                <h3>OTP verified</h3>
                <p>This is the demo screen. Your dashboard will open here once the app is ready.</p>
                <Link to="/" className="btn btn-outline">Back to Home</Link>
              </div>
            )}

            <p className="login-note"><ShieldCheck size={15} /> Your number is used only to log you in.</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
