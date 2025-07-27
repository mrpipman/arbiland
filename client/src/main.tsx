console.log("🚀 ArbiBoard main.tsx starting...");

import { createRoot } from "react-dom/client";
import { QueryClientProvider } from "@tanstack/react-query";
import { I18nextProvider } from "react-i18next";
import { queryClient } from "./lib/queryClient";
import { i18n } from "./lib/i18n";
import App from "./App";
import "./index.css";

console.log("✅ All imports loaded successfully");

const rootElement = document.getElementById("root");
if (!rootElement) {
  console.error("❌ No root element found!");
  document.body.innerHTML = '<div style="background: #0B193D; color: white; padding: 20px;"><h1>ERROR: Root element not found</h1></div>';
} else {
  console.log("✅ Root element found, creating React app...");
  try {
    createRoot(rootElement).render(
      <QueryClientProvider client={queryClient}>
        <I18nextProvider i18n={i18n}>
          <App />
        </I18nextProvider>
      </QueryClientProvider>
    );
    console.log("✅ React app rendered successfully!");
  } catch (error) {
    console.error("❌ Failed to render React app:", error);
    rootElement.innerHTML = `<div style="background: #0B193D; color: white; padding: 20px;"><h1>RENDER ERROR</h1><pre>${error}</pre></div>`;
  }
}
