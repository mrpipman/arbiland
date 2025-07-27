// Ultra minimal test page
export default function DebugTest() {
  console.log("🔥 DebugTest component rendering");
  
  return (
    <div style={{ 
      padding: '20px', 
      backgroundColor: '#0B193D', 
      color: 'white', 
      minHeight: '100vh',
      fontSize: '18px'
    }}>
      <h1>ArbiBoard Debug Test - Working!</h1>
      <p>Time: {new Date().toLocaleString()}</p>
      <p>If you see this, React is working correctly.</p>
    </div>
  );
}