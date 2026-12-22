import { useState } from "react";


const ago = (days) => new Date(Date.now() - days * 86400000);
const calls = [
  [0, "9000000011", 95, "Answered", ""],
  [0, "9000000012", 0, "Failed", "No answer"],
  [3, "9000000013", 140, "Answered", ""],
  [5, "9000000014", 0, "Failed", "Switched off"],
  [12, "9000000015", 210, "Answered", ""],
  [20, "9000000016", 0, "Failed", "Wrong number"],
];
const periods = [["Today", 0], ["Week", 6], ["Month", 29]];

function Tabs({ items, value, onPick }) {
  return <div className="dw-amounts">{items.map((i) => <button key={i} aria-pressed={i === value} style={i === value ? { background: "#6b5fe0", color: "#fff" } : null} onClick={() => onPick(i)}>{i}</button>)}</div>;
}

export function CallLogs() {
  const [show, setShow] = useState("All");
  return (<>
    <h1>Call logs</h1>
    <Tabs items={["All", "Answered", "Failed"]} value={show} onPick={setShow} />
    <section className="dw-box">
      {calls.filter((c) => show === "All" || c[3] === show).map(([d, num, sec, status, why]) => (
        <div className="dw-row" key={num}>
          <span><b>+91 {num}</b><br />{ago(d).toLocaleDateString("en-IN")}, {Math.floor(sec / 60)}m {sec % 60}s</span>
          <span className="dw-tag">{why ? `${status}: ${why}` : status}</span>
        </div>
      ))}
    </section>
  </>);
}

export function Reports() {
  const [period, setPeriod] = useState("Month");
  const max = periods.find((p) => p[0] === period)[1];
  const list = calls.filter((c) => c[0] <= max);
  const minutes = list.reduce((sum, c) => sum + c[2], 0) / 60;
  const rows = [
    ["Total calls", list.length],
    ["Failed calls", list.filter((c) => c[3] === "Failed").length],
    ["Call minutes", minutes.toFixed(1)],
    ["Revenue (sample Rs 5/min)", `Rs ${(minutes * 5).toFixed(2)}`],
    ["AI cost (Rs 3.19/min)", `Rs ${(minutes * 3.19).toFixed(2)}`],
    ["Profit before other costs", `Rs ${(minutes * 1.81).toFixed(2)}`],
  ];
  return (<>
    <h1>Revenue reports</h1>
    <Tabs items={periods.map((p) => p[0])} value={period} onPick={setPeriod} />
    <p className="dw-note">Sample figures, not real.</p>
    <section className="dw-box">{rows.map(([a, b]) => <div className="dw-row" key={a}><span>{a}</span><b>{b}</b></div>)}</section>
  </>);
}
