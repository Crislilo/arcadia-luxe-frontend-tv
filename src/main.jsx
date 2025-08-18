// src/main.jsx
import React from "react";
import './styles/main.css';
import './styles/gallery-events.css';
import ReactDOM from "react-dom/client";
import "./index.css";
import AppRoutes from "./routes";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AppRoutes />
  </React.StrictMode>
);
