import React from "react";
import ReactDOM from "react-dom/client";
import HomeDashboard from "./HomeDashboard"; // ✅ fichier .tsx
import "./index.css"; // ✅ CSS chargé ici

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <HomeDashboard />
  </React.StrictMode>
);
