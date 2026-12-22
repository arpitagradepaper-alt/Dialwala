import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./styles/global.css";
import App from "./App.jsx";
import "./styles/soft.css";        // soft colours + smaller type
import "./styles/responsive.css";  // keep LAST

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

import "./styles/mobile.css";

import "./styles/bottomnav.css";
