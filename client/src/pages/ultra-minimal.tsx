// Ultra minimal component with no dependencies
const UltraMinimal = () => {
  return (
    <div style={{
      backgroundColor: '#0B193D',
      color: 'white',
      padding: '20px',
      minHeight: '100vh',
      fontFamily: 'Arial, sans-serif'
    }}>
      <h1>ArbiBoard - Sistema Funzionante</h1>
      <p>Timestamp: {Date.now()}</p>
      <p>Status: React is working</p>
      <style dangerouslySetInnerHTML={{
        __html: `
          body { margin: 0; padding: 0; }
          #root { width: 100%; height: 100vh; }
        `
      }} />
    </div>
  );
};

export default UltraMinimal;