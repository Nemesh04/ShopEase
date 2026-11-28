
import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App";

// Design System CSS
import "./styles/variables.css";
import "./styles/global.css";
import "./styles/responsive.css";
import "./styles/animations.css";

// Libraries CSS
import "antd/dist/reset.css";
import "react-toastify/dist/ReactToastify.css";

const rootElement = document.getElementById("root");

const root = ReactDOM.createRoot(rootElement);

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
