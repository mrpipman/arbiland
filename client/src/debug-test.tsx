// Simple test to verify React is working
import { createRoot } from "react-dom/client";

function DebugTest() {
  return (
    <div style={{ 
      padding: '20px', 
      fontSize: '24px', 
      color: '#00FF00', 
      backgroundColor: '#000', 
      textAlign: 'center' 
    }}>
      <h1>🚀 React App is Working!</h1>
      <p>If you can see this, the frontend is properly loading.</p>
      <p>Current time: {new Date().toLocaleString()}</p>
    </div>
  );
}

createRoot(document.getElementById("root")!).render(<DebugTest />);