import { MessageCircle } from "lucide-react";
import { waLink } from "../config/site.js";

export default function FloatingWhatsApp() {
  return (
    <a className="wa-float" href={waLink()} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">
      <MessageCircle size={26} />
    </a>
  );
}
