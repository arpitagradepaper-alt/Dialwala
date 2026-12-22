import { useState } from "react";
import { Link } from "react-router-dom";
import { Upload as UploadIcon } from "lucide-react";
import { readSheet } from "read-excel-file/browser";
import { readContacts } from "../../lib/contacts.js";
import "../../styles/upload.css";

const sample = "data:text/csv;charset=utf-8," + encodeURIComponent("name,phone\nRahul,9876543210\nPriya,9123456780\n");

export default function Upload() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);

  const pick = async (e) => {
    const file = e.target.files[0];
    e.target.value = "";
    if (!file) return;
    setSaved(false);
    setData(null);
    const type = file.name.toLowerCase().split(".").pop();
    if (type !== "csv" && type !== "xlsx") return setError("Choose a CSV or Excel (.xlsx) file.");
    setError("");
    try {
      let text;
      if (type === "csv") text = await file.text();
      else {
        const rows = await readSheet(file);
        text = rows.map((r) => r.map((c) => `"${String(c ?? "").replace(/["\r\n]/g, " ")}"`).join(",")).join("\n");
      }
      setData(readContacts(text));
    } catch {
      setError("This file could not be read. Please check it and try again.");
    }
  };
  const save = () => {
    try {
      localStorage.setItem("dw_contacts", JSON.stringify(data.valid));
      setSaved(true);
    } catch {
      setError("This list is too large for the demo. Upload a smaller file.");
    }
  };

  return (
    <>
      <h1>Upload contacts</h1>
      <label className="dw-drop">
        <UploadIcon size={30} />
        <b>Choose a CSV or Excel file</b>
        <span>Columns: name, phone</span>
        <input type="file" accept=".csv,.xlsx" onChange={pick} />
      </label>
      <a className="dw-link" href={sample} download="sample-contacts.csv">Download sample file</a>
      {error && <p className="dw-error" role="alert">{error}</p>}

      {data && (
        <>
          <div className="dw-stats">
            <div><b>{data.valid.length}</b>Valid</div>
            <div><b>{data.invalid}</b>Invalid</div>
            <div><b>{data.duplicate}</b>Duplicate</div>
          </div>
          <section className="dw-box">
            <h3>Preview</h3>
            {data.valid.slice(0, 10).map((c) => <div className="dw-row" key={c.phone}><span>{c.name}</span><b>+91 {c.phone}</b></div>)}
            {data.valid.length > 10 && <p>Showing 10 of {data.valid.length}.</p>}
            <p>DND check is not done in this demo.</p>
            <button className="dw-save" disabled={!data.valid.length || saved} onClick={save}>{saved ? "Contacts saved" : "Save contacts"}</button>
            {saved && <p><Link to="/app/campaigns">Go to Campaigns</Link></p>}
          </section>
        </>
      )}
    </>
  );
}
