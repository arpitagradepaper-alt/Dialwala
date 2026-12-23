import { useEffect, useState } from "react";
import "../../styles/account.css"; import { RATE } from "../../lib/rate.js";

const money = (n) => "Rs " + n.toLocaleString("en-IN");
const receipt = (h) => "data:text/plain;charset=utf-8," + encodeURIComponent(
  `Dialwala DEMO receipt (not a GST invoice)\nReceipt: ${h.id}\nDate: ${h.date}\nAmount: ${money(h.amt)}`);

export default function Wallet() {
  const [history, setHistory] = useState(() => JSON.parse(localStorage.getItem("dw_wallet")) || []);
  useEffect(() => localStorage.setItem("dw_wallet", JSON.stringify(history)), [history]);
  const [all, setAll] = useState(false); const [note, setNote] = useState(""); const balance = history.reduce((sum, h) => sum + h.amt, 0);
  const recharge = (amt) =>
    setHistory((old) => [{ id: Date.now(), amt, date: new Date().toLocaleString("en-IN") }, ...old]);

  return (
    <>
      <h1>Wallet</h1>
      <div className="dw-balance"><small>Available balance</small><b>{money(balance)}</b><small>About {Math.floor(balance / RATE)} minutes of calling</small></div>
      <section className="dw-box">
        <h3>Recharge (demo, no real payment)</h3>{note && <p role="status" style={{ color: "#0e9f6e", fontWeight: 700 }}>{note}</p>}
        <div className="dw-amounts">
          {[500, 2000, 5000].map((a) => <button key={a} onClick={() => { recharge(a); setNote(money(a) + " added"); }}>Add {money(a)}</button>)}
        </div>
      </section>
      <section className="dw-box">
        <h3>Recharge history and receipts</h3>{history.length > 5 && <div className="dw-amounts"><button onClick={() => setAll(!all)}>{all ? "Show less" : "Show all (" + history.length + ")"}</button></div>}
        {history.length === 0 ? <p>No recharges yet. Choose an amount to add balance.</p> :
          (all ? history : history.slice(0, 5)).map((h) => (
            <div className="dw-row" key={h.id}>
              <span>{h.date}</span><b>+ {money(h.amt)}</b>
              <a href={receipt(h)} download={`receipt-${h.id}.txt`}>Receipt</a>
            </div>
          ))}
      </section>
      <section className="dw-box">
        <h3>Call usage</h3>
        <p>No calls yet. Usage will appear after calling is connected.</p>
      </section>
    </>
  );
}