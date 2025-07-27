import { createRoot } from "react-dom/client";

console.log('🚀 main.tsx loading...');

function MinimalApp() {
  console.log('📱 MinimalApp rendering...');
  return (
    <div style={{ 
      minHeight: '100vh', 
      backgroundColor: '#0B193D', 
      color: 'white', 
      padding: '20px' 
    }}>
      <h1>✅ REACT IS WORKING!</h1>
      <p>Current time: {new Date().toLocaleString()}</p>
      <p>Location: {window.location.href}</p>
    </div>
  );
}

console.log('🔍 Finding root element...');
const rootElement = document.getElementById("root");
console.log('📍 Root element found:', rootElement);

if (rootElement) {
  console.log('⚛️ Creating React root...');
  const root = createRoot(rootElement);
  console.log('🎨 Rendering MinimalApp...');
  root.render(<MinimalApp />);
  console.log('✅ Render complete!');
} else {
  console.error('❌ Root element not found!');
}
