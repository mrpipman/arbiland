import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div style={{ padding: '20px', color: 'white', background: '#0B193D', minHeight: '100vh' }}>
        <h1>ArbiBoard - Test</h1>
        <p>Se vedi questo, React funziona!</p>
        <button style={{ padding: '10px', background: '#00d4aa', color: 'white', border: 'none', borderRadius: '5px' }}>
          Test Button
        </button>
      </div>
    </QueryClientProvider>
  );
}

export default App;