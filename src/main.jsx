import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";

// ✅ Bootstrap CSS
import "bootstrap/dist/css/bootstrap.min.css";
// ✅ Bootstrap JS (optional, for navbar toggle & dropdowns)
import "bootstrap/dist/js/bootstrap.bundle.min.js";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);
