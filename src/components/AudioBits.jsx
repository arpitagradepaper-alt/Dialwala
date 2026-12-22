import { useEffect } from "react";
import { Volume2, Square, Play, Pause } from "lucide-react";
import { usePlayer, getState, stop } from "../lib/audio.js";
import { Wave } from "./ui.jsx";
import { samples } from "../data/samples.js";

/* Audio for the Home hero card: spoken in each language's own script and voice */
const HERO = {
  Hindi: { lang: "Hindi", lines: [["ai", "नमस्ते! मैं शर्मा प्रॉपर्टीज़ से बोल रही हूँ। क्या आप 2BHK फ्लैट देखना चाहेंगे?"], ["user", "हाँ, प्राइस और साइट विज़िट की डिटेल्स भेजिए।"]] },
  English: { lang: "English", lines: [["ai", "Hi! I'm calling from Sharma Properties about your 2BHK enquiry. Is this a good time to talk?"], ["user", "Yes, please share the price and site visit details."]] },
  Bengali: { lang: "Bengali", lines: [["ai", "নমস্কার! আমি শর্মা প্রপার্টিজ থেকে বলছি। আপনি কি ২ বিএইচকে ফ্ল্যাট দেখতে চান?"], ["user", "হ্যাঁ, দাম আর সাইট ভিজিটের তথ্য পাঠান।"]] },
};

export function HeroListen({ lang }) {
  const p = usePlayer();
  const id = "hero-" + lang;
  const on = p.isPlaying(id);
  const track = { id, ...HERO[lang] };

  useEffect(() => () => { if (getState().id?.startsWith("hero-")) stop(); }, [lang]);

  return (
    <button type="button" className={"listen-btn" + (on ? " on" : "")} onClick={() => p.toggle(track)}>
      {on ? <Square size={13} fill="currentColor" /> : <Volume2 size={16} />}
      {on ? "Stop" : "Listen to this call"}
    </button>
  );
}

/* Recording player on the How It Works page */
const REC = { id: "rec-demo", lang: "Hindi", lines: samples[0].lines };

export function RecBtn() {
  const p = usePlayer();
  const on = p.isPlaying(REC.id);
  return (
    <button className="play-btn" onClick={() => p.toggle(REC)} aria-label={on ? "Pause recording" : "Play recording"}>
      {on ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" />}
    </button>
  );
}

export function RecWave() {
  const p = usePlayer();
  return <Wave playing={p.isPlaying(REC.id)} count={16} />;
}
