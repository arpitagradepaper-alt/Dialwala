import { useEffect, useState } from "react";

// One shared player: only one sample plays at a time across the whole site.
// If a track has `src` (mp3 file) it plays that file. Otherwise it speaks the
// transcript with the browser's built-in voice (AI voice and Lead voice differ).
// Bengali uses ONLY India / West Bengal voices (bn-IN), never Bangladesh voices.
const LOCALE = { Hindi: "hi-IN", English: "en-IN", Bengali: "bn-IN" };
const STRICT = { Bengali: true, Hindi: true };
const MISSING = {
  Bengali: "The West Bengal (Bengali - India) voice is not available in this browser. Please open this site in Microsoft Edge to hear it.",
  Hindi: "The Hindi voice is not available in this browser. Please try Microsoft Edge or Chrome.",
};
const FEMALE = /female|neerja|swara|tanishaa|kalpana|heera|zira|aria|jenny|sonia/i;
const MALE = /\bmale\b|prabhat|madhur|bashkar|hemant|ravi|david|guy|ryan/i;

let state = { id: null, progress: 0, notice: "" };
const subs = new Set();
let el = null;
let token = 0;
let noticeTimer = null;

const emit = () => subs.forEach((f) => f({ ...state }));
const set = (p) => { state = { ...state, ...p }; emit(); };
const speechOK = () => typeof window !== "undefined" && "speechSynthesis" in window;
const norm = (s) => s.replace("_", "-").toLowerCase();

function notify(msg) {
  set({ notice: msg });
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => set({ notice: "" }), 7000);
}

if (speechOK()) {
  window.speechSynthesis.getVoices();
  window.addEventListener("beforeunload", () => window.speechSynthesis.cancel());
}

export const getState = () => state;
export function subscribe(f) { subs.add(f); f({ ...state }); return () => subs.delete(f); }

export function stop() {
  token++;
  if (el) { el.pause(); el = null; }
  if (speechOK()) window.speechSynthesis.cancel();
  if (state.id !== null || state.progress !== 0) set({ id: null, progress: 0 });
}

function voicesFor(lang) {
  const locale = LOCALE[lang] || "en-IN";
  const all = window.speechSynthesis.getVoices().filter((v) => !/bangladesh/i.test(v.name));
  let vs = all.filter((v) => norm(v.lang) === locale.toLowerCase());
  if (!vs.length && !STRICT[lang]) {
    const base = locale.split("-")[0];
    vs = all.filter((v) => norm(v.lang).startsWith(base));
  }
  return vs;
}

function voicesReady(cb) {
  const s = window.speechSynthesis;
  if (s.getVoices().length) return cb();
  let done = false;
  const go = () => { if (done) return; done = true; s.removeEventListener("voiceschanged", go); cb(); };
  s.addEventListener("voiceschanged", go);
  setTimeout(go, 900);
}

export function play(track) {
  stop();
  const my = token;
  if (!track.src && track.lang === "Bengali") {
    let h = 0;
    for (const c of track.lines.map((l) => l[1]).join("")) h = (Math.imul(h, 31) + c.codePointAt(0)) >>> 0;
    track = { ...track, src: `/audio/bn-${h}.mp3` };
  }

  if (track.src) {
    const a = new Audio(track.src);
    el = a;
    set({ id: track.id, progress: 0, notice: "" });
    a.ontimeupdate = () => { if (token === my) set({ progress: a.duration ? a.currentTime / a.duration : 0 }); };
    a.onended = a.onerror = () => { if (token === my) stop(); };
    a.play().catch(() => { if (token === my) stop(); });
    return;
  }
  if (!speechOK()) { notify("Audio is not supported in this browser."); return; }

  voicesReady(() => {
    if (token !== my) return;
    const vs = voicesFor(track.lang);
    if (!vs.length && STRICT[track.lang]) { notify(MISSING[track.lang]); return; }

    const locale = LOCALE[track.lang] || "en-IN";
    const aiVoice = vs.find((v) => FEMALE.test(v.name)) || vs[0];
    const leadVoice = vs.find((v) => v !== aiVoice && MALE.test(v.name)) || vs.find((v) => v !== aiVoice) || aiVoice;

    const lines = track.lines;
    const total = lines.reduce((n, l) => n + l[1].length, 0) || 1;
    let done = 0;
    set({ id: track.id, progress: 0, notice: "" });

    const speak = (i) => {
      if (token !== my) return;
      if (i >= lines.length) { stop(); return; }
      const [who, text] = lines[i];
      const u = new SpeechSynthesisUtterance(text);
      u.lang = locale;
      const v = who === "ai" ? aiVoice : leadVoice;
      if (v) u.voice = v;
      u.rate = 0.95;
      u.pitch = who === "ai" ? 1.08 : 0.88;
      u.onboundary = (e) => { if (token === my) set({ progress: Math.min((done + e.charIndex) / total, 0.99) }); };
      u.onend = () => { done += text.length; if (token === my) { set({ progress: done / total }); speak(i + 1); } };
      u.onerror = () => { if (token === my) stop(); };
      window.speechSynthesis.speak(u);
    };
    setTimeout(() => speak(0), 60);
  });
}

export function usePlayer() {
  const [s, setS] = useState({ id: null, progress: 0 });
  useEffect(() => subscribe(setS), []);
  return {
    current: s.id,
    isPlaying: (id) => s.id === id,
    progressOf: (id) => (s.id === id ? s.progress : 0),
    toggle: (track) => (s.id === track.id ? stop() : play(track)),
  };
}
