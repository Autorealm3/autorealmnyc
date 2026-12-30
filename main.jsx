import React from "react";
import ReactDOM from "react-dom/client";
import AutoRealm from "./AutoRealm.jsx";
import { Analytics } from "@vercel/analytics/react";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AutoRealm />
    <Analytics />
  </React.StrictMode>
);
