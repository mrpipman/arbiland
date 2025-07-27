import { createRoot } from "react-dom/client";
import App from "./App-simple";
import "./index.css";

// Aspetta che il DOM sia completamente caricato
document.addEventListener('DOMContentLoaded', () => {
  console.log("DOM loaded, main.tsx executing...");
  const rootElement = document.getElementById("root");
  console.log("Root element:", rootElement);

  if (rootElement) {
    console.log("Creating React root...");
    const root = createRoot(rootElement);
    console.log("Rendering App...");
    root.render(<App />);
    console.log("App rendered!");
  } else {
    console.error("Root element not found!");
    // Proviamo a crearlo se non esiste
    const body = document.body;
    if (body) {
      const newRoot = document.createElement('div');
      newRoot.id = 'root';
      body.appendChild(newRoot);
      console.log("Created new root element");
      const root = createRoot(newRoot);
      root.render(<App />);
    }
  }
});

// Fallback per sicurezza - esegui anche immediatamente
const immediateRoot = document.getElementById("root");
if (immediateRoot) {
  console.log("Immediate execution - root found");
  const root = createRoot(immediateRoot);
  root.render(<App />);
}
