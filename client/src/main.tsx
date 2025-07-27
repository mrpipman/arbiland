import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

// EMERGENCY RECOVERY - Force React mounting
console.log("🚀 EMERGENCY RECOVERY: main.tsx loading...");

// Force body background to ensure visibility
document.body.style.backgroundColor = '#0B193D';
document.body.style.margin = '0';
document.body.style.padding = '0';

try {
  const rootElement = document.getElementById("root");
  if (!rootElement) {
    // Create root element if missing
    const newRoot = document.createElement("div");
    newRoot.id = "root";
    newRoot.style.width = "100%";
    newRoot.style.height = "100vh";
    document.body.appendChild(newRoot);
    console.log("📍 Created missing root element");
  }
  
  const finalRoot = document.getElementById("root")!;
  createRoot(finalRoot).render(<App />);
  console.log("✅ EMERGENCY RECOVERY: React successfully mounted");
  
  // Add emergency styling
  finalRoot.style.width = "100%";
  finalRoot.style.height = "100vh";
  
} catch (error) {
  console.error("❌ EMERGENCY RECOVERY FAILED:", error);
  // Last resort fallback
  document.body.innerHTML = `
    <div style="background: #0B193D; color: white; padding: 20px; height: 100vh;">
      <h1>ArbiBoard - CRITICAL ERROR</h1>
      <p>React mounting failed: ${error}</p>
      <p>Manual intervention required</p>
    </div>
  `;
}
