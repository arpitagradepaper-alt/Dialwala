import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Check } from "lucide-react";
import Logo from "../../components/Logo.jsx";
import BusinessStep from "./setup/BusinessStep.jsx";
import NumberStep from "./setup/NumberStep.jsx";
import AgentStep from "./setup/AgentStep.jsx";
import "../../styles/setup.css";

const steps = [
  { title: "Your business", View: BusinessStep, ok: (d) => d.name.trim().length > 1 },
  { title: "Choose a number", View: NumberStep, ok: (d) => d.number },
  { title: "Set up your agent", View: AgentStep, ok: (d) => d.greeting.trim() && d.script.trim() && d.questions.trim() },
];
const start = {
  name: "", industry: "Real estate", language: "Hindi", number: "", voice: "Female",
  greeting: "Namaste, I am calling about your enquiry.",
  script: "Introduce yourself, confirm the enquiry, ask the questions and offer a site visit.",
  questions: "What is your budget?\nWhen can you visit?",
};

export default function Setup() {
  const navigate = useNavigate();
  const [i, setI] = useState(0);
  const [data, setData] = useState(() => ({ ...start, ...JSON.parse(localStorage.getItem("dw_setup")) }));
  const { title, View, ok } = steps[i];
  const set = (key, value) => setData((d) => ({ ...d, [key]: value }));
  const next = () => {
    if (i < steps.length - 1) return setI(i + 1);
    localStorage.setItem("dw_setup", JSON.stringify(data));
    navigate("/app");
  };
  return (
    <div className="dw-setup">
      <Logo />
      <ol className="dw-steps">
        {steps.map((s, n) => (
          <li key={s.title} className={n <= i ? "on" : ""}><i>{n < i ? <Check size={14} /> : n + 1}</i><span>{s.title}</span></li>
        ))}
      </ol>
      <div className="dw-card">
        <h1>{title}</h1>
        <View data={data} set={set} />
        <div className="dw-actions">
          {i > 0 ? <button className="dw-back" onClick={() => setI(i - 1)}>Back</button> : <span />}
          <button className="dw-next" disabled={!ok(data)} onClick={next}>{i === 2 ? "Finish setup" : "Continue"}</button>
        </div>
      </div>
    </div>
  );
}