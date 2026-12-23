import { NavLink, Navigate, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import { Wallet as WalletIcon, Upload, PhoneCall, Users, LogOut, Settings } from "lucide-react";
import { LifeBuoy } from "lucide-react"; import Logo from "../components/Logo.jsx";
import Wallet from "./app/Wallet.jsx";
import UploadPage from "./app/Upload.jsx";
import Campaigns from "./app/Campaigns.jsx";
import Leads from "./app/Leads.jsx";
import SettingsPage from "./app/Settings.jsx";
import Support from "./app/Support.jsx";
import Setup from "./app/Setup.jsx"; import NextSteps from "./app/NextSteps.jsx";
import "../styles/dashboard.css"; import "../styles/dashboard-pro.css";

const menu = [
  { to: "/app", label: "Wallet", icon: WalletIcon },
  { to: "/app/upload", label: "Upload", icon: Upload },
  { to: "/app/campaigns", label: "Campaigns", icon: PhoneCall },
  { to: "/app/leads", label: "Leads", icon: Users },
  { to: "/app/settings", label: "Settings", icon: Settings }, { to: "/app/support", label: "Support", icon: LifeBuoy },
];

export default function Dashboard() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const user = localStorage.getItem("dw_user");
  if (!user) return <Navigate to="/login" replace />;
  if (pathname === "/app/setup") return <Setup />;
  if (!localStorage.getItem("dw_setup")) return <Navigate to="/app/setup" replace />;
  const logout = () => { localStorage.removeItem("dw_user"); navigate("/login"); };
  return (
    <div className="dw">
      <aside className="dw-side">
        <Logo />
        <nav>
          {menu.map(({ to, label, icon: Icon }) => <NavLink key={to} to={to} end><Icon size={18} />{label}</NavLink>)}
        </nav>
        <button onClick={logout}><LogOut size={18} />Logout</button>
      </aside>
      <div className="dw-main">
        <div className="dw-who">+91 {user}</div>
        <Routes>
          <Route index element={<><NextSteps /><Wallet /></>} />
          <Route path="upload" element={<UploadPage />} />
          <Route path="campaigns" element={<Campaigns />} />
          <Route path="leads" element={<Leads />} />
          <Route path="settings" element={<SettingsPage />} />
          <Route path="support" element={<Support />} />
        </Routes>
      </div>
    </div>
  );
}