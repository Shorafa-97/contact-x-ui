import React from "react";
import { HeroUIProvider } from "@heroui/react";
import { AppProvider } from "./context/AppContext";
import { App } from "./App";
import { createRoot } from "react-dom/client";
import "./index.css";

const root = createRoot(document.getElementById("root")!);
root.render(
  <React.StrictMode>
    <AppProvider>
      <HeroUIProvider>
        <App />
      </HeroUIProvider>
    </AppProvider>
  </React.StrictMode>
);
