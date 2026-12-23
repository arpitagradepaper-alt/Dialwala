import { Link } from "react-router-dom";
import { CheckCircle2, Circle } from "lucide-react";

const has = (key) => (JSON.parse(localStorage.getItem(key)) || []).length > 0;

export default function NextSteps() {
  const steps = [
    ["Upload contacts", "/app/upload", has("dw_contacts")],
    ["Recharge wallet", "/app", has("dw_wallet")],
    ["Start a campaign", "/app/campaigns", has("dw_campaigns")],
  ];
  const done = steps.filter((s) => s[2]).length;
  if (done === steps.length) return null;
  return (
    <section className="dw-box">
      <h3>Next steps ({done} of {steps.length} done)</h3>
      {steps.map(([label, to, ok]) => (
        <p key={label} style={{ display: "flex", gap: 10, alignItems: "center" }}>
          {ok ? <CheckCircle2 size={18} color="#0e9f6e" /> : <Circle size={18} />}
          <Link to={to}>{label}</Link>
        </p>
      ))}
    </section>
  );
}
