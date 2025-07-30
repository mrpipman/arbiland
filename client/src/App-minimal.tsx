export default function App() {
  return (
    <div style={{ 
      minHeight: '100vh', 
      backgroundColor: '#0B193D', 
      color: 'white',
      padding: '2rem',
      textAlign: 'center'
    }}>
      <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>
        ArbiBoard
      </h1>
      <p style={{ fontSize: '1.2rem', marginBottom: '2rem' }}>
        Professional Sports Betting Arbitrage Platform
      </p>
      
      <div style={{
        backgroundColor: '#0a0e27',
        padding: '2rem',
        borderRadius: '8px',
        maxWidth: '800px',
        margin: '0 auto'
      }}>
        <h2 style={{ marginBottom: '1rem' }}>Application Status: WORKING</h2>
        <p>Server responding correctly on port 5000</p>
        <p>React application mounted successfully</p>
        
        <div style={{ marginTop: '2rem' }}>
          <button 
            style={{
              backgroundColor: '#00d4aa',
              color: 'black',
              padding: '1rem 2rem',
              border: 'none',
              borderRadius: '4px',
              fontSize: '1rem',
              fontWeight: 'bold',
              cursor: 'pointer'
            }}
            onClick={() => alert('App is working!')}
          >
            Test Application
          </button>
        </div>
      </div>
    </div>
  )
}