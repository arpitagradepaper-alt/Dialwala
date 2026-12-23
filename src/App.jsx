import { useEffect } from "react";
import Admin from "./pages/Admin.jsx";
import AdminLogin from "./pages/AdminLogin.jsx";
import LogoIntro from "./components/LogoIntro.jsx";
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import FloatingWhatsApp from "./components/FloatingWhatsApp.jsx";
import AudioNotice from "./components/AudioNotice.jsx";
import "./styles/home2.css";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import HowItWorks from "./pages/HowItWorks.jsx";
import Industries from "./pages/Industries.jsx";
import Pricing from "./pages/Pricing.jsx";
import SampleCalls from "./pages/SampleCalls.jsx";
import FAQ from "./pages/FAQ.jsx";
import Login from "./pages/Login.jsx"; import Dashboard from "./pages/Dashboard.jsx";
import Contact from "./pages/Contact.jsx"; import Blog from "./pages/Blog.jsx";
import Legal from "./pages/Legal.jsx";
import IndustryPage from "./pages/IndustryPage.jsx";
import { stop as stopAudio } from "./lib/audio.js";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    stopAudio(); // stop any playing sample when the page changes
  }, [pathname]);
  return null;
}

export default function App() { const isApp = /^\/(app|admin)/.test(useLocation().pathname);
  return (
    <>
      <ScrollToTop />
      <LogoIntro key={isApp ? "app" : "site"} />
      {!isApp && <Navbar />}
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/industries" element={<Industries />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/sample-calls" element={<SampleCalls />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/login" element={<Login />} />
          <Route path="/contact" element={<Contact />} /><Route path="/blog" element={<Blog />} /><Route path="/blog/:slug" element={<Blog />} />
          <Route path="/industries/:slug" element={<IndustryPage />} />
          {["privacy", "terms", "refund", "compliance"].map((t) => (
            <Route key={t} path={`/${t}`} element={<Legal type={t} />} />
          ))}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/*" element={<Admin />} />
          <Route path="/app/*" element={<Dashboard />} /><Route path="*" element={<Home />} />
        </Routes>
      </main>
      {!isApp && <Footer />}
      {!isApp && <FloatingWhatsApp />}
      <AudioNotice />
    </>
  );
}
