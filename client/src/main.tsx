import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

// Temporary debug test to check if React is mounting
console.log("🚀 main.tsx is loading...");

try {
  const rootElement = document.getElementById("root");
  console.log("📍 Root element found:", rootElement);
  
  if (rootElement) {
    createRoot(rootElement).render(<App />);
    console.log("✅ React app successfully mounted");
  } else {
    console.error("❌ Root element not found");
  }
} catch (error) {
  console.error("❌ Error mounting React app:", error);
}
