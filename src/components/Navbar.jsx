import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, LogIn, ChevronRight } from "lucide-react";
import Logo from "./Logo.jsx";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/how-it-works", label: "How It Works" },
  { to: "/industries", label: "Industries" },
  { to: "/pricing", label: "Pricing" },
  { to: "/sample-calls", label: "Sample Calls" },
  { to: "/faq", label: "FAQ" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const cls = ({ isActive }) => (isActive ? "active" : "");
  const close = () => setOpen(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(close, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && close();
    const onResize = () => window.innerWidth > 1180 && close();
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <header className={"navbar" + (scrolled ? " scrolled" : "")}>
      {open && <div className="nav-overlay" onClick={close} />}

      <div className="container nav-inner">
        <Logo />

        <nav className="nav" aria-label="Main">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === "/"} className={cls}>{l.label}</NavLink>
          ))}
        </nav>

        <div className="nav-actions">
          <Link to="/login" className="btn btn-primary btn-login"><LogIn size={16} /><span className="lbl">Login</span></Link>
          <button className="menu-btn" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-menu">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="mobile-menu" id="mobile-menu" aria-label="Mobile">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === "/"} className={cls}>{l.label}<ChevronRight size={16} /></NavLink>
          ))}
          <div className="mobile-cta">
            <Link to="/login" className="btn btn-primary btn-block"><LogIn size={16} /> Login</Link>
            
          </div>
        </nav>
      )}
    </header>
  );
}
