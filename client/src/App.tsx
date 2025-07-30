export default function App() {
  console.log('App component rendering...');
  
  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#0B193D',
      color: 'white',
      padding: '2rem',
      fontFamily: 'Inter, sans-serif'
    }}>
      <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>
        ArbiBoard - App Preview Test
      </h1>
      <p style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>
        ✅ React is working correctly!
      </p>
      <p style={{ fontSize: '1rem', marginBottom: '1rem' }}>
        Current time: {new Date().toLocaleTimeString()}
      </p>
      <div style={{
        backgroundColor: '#00d4aa',
        color: 'black',
        padding: '1rem',
        borderRadius: '0.5rem',
        maxWidth: '400px'
      }}>
        <p style={{ fontWeight: '600' }}>
          If you can see this green box, the app preview is working!
        </p>
      </div>
      <p style={{ marginTop: '1rem', fontSize: '0.875rem', opacity: 0.8 }}>
        App successfully mounted to DOM. Server is working properly.
      </p>
    </div>
  );
}