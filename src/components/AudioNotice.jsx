import { useEffect, useState } from "react";
import { Info } from "lucide-react";
import { subscribe } from "../lib/audio.js";

export default function AudioNotice() {
  const [msg, setMsg] = useState("");
  useEffect(() => subscribe((s) => setMsg(s.notice || "")), []);
  if (!msg) return null;
  return <div className="audio-notice" role="status"><Info size={17} /><span>{msg}</span></div>;
}
