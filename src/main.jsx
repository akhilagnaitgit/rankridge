import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";

// CSS imports (keep as is)
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./assets/css/fontawesome.min.css";
import "./assets/css/themify-icons.css";
import "./assets/css/owl.carousel.min.css";
import "./assets/css/jquery.fancybox.min.css";
import "./assets/css/animate.css";
import "./assets/css/main.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
