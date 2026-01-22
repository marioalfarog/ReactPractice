import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import "./index.css";
import App from "./App";
import ProducstProvider from "./context/products-context"
import configurePrducstStore from "./hooks-store/products-store";

configurePrducstStore();


const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  // <ProducstProvider>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  // </ProducstProvider>
);
