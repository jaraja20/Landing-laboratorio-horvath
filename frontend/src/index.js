import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App";
import { LanguageProvider } from "./i18n/LanguageContext";

const container = document.getElementById("root");
const app = (
  <BrowserRouter>
    <LanguageProvider>
      <App />
    </LanguageProvider>
  </BrowserRouter>
);

// Si el HTML ya viene generado para esta misma ruta se "hidrata"; si no, se dibuja de cero.
const path = window.location.pathname.replace(/\/+$/, "") || "/";
if (container.dataset.path === path) ReactDOM.hydrateRoot(container, app);
else {
  container.innerHTML = "";
  ReactDOM.createRoot(container).render(app);
}
