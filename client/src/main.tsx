import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

console.log('main.tsx executing...');

const rootElement = document.getElementById("root");
console.log('Root element found:', rootElement);

if (rootElement) {
  try {
    const root = createRoot(rootElement);
    console.log('Root created, rendering App...');
    root.render(<App />);
    console.log('App render completed successfully');
  } catch (error) {
    console.error('Error rendering app:', error);
  }
} else {
  console.error('No root element found!');
}
