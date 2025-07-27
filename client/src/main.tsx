console.log("🚀 main.tsx loading...");

// Fallback immediato senza React per test
document.addEventListener('DOMContentLoaded', function() {
  const root = document.getElementById("root");
  if (root) {
    root.innerHTML = `
      <div style="min-height: 100vh; background: #0B193D; color: white; padding: 20px;">
        <h1>✅ ARBIBOARD IS WORKING!</h1>
        <p>Time: ${new Date().toLocaleString()}</p>
        <p>Location: ${window.location.href}</p>
        <button onclick="loadFullApp()" style="padding: 15px 30px; background: #00d4aa; color: white; border: none; border-radius: 8px; cursor: pointer; margin-top: 20px;">
          Load Full ArbiBoard App
        </button>
      </div>
    `;
    console.log("✅ Basic app loaded!");
  }
});

window.loadFullApp = async function() {
  try {
    console.log("Loading full React app...");
    const { createRoot } = await import("react-dom/client");
    const { QueryClientProvider } = await import("@tanstack/react-query");
    const { I18nextProvider } = await import("react-i18next");
    const { queryClient } = await import("./lib/queryClient");
    const { i18n } = await import("./lib/i18n");
    const App = await import("./App");
    
    const root = document.getElementById("root");
    createRoot(root).render(
      React.createElement(QueryClientProvider, { client: queryClient },
        React.createElement(I18nextProvider, { i18n: i18n },
          React.createElement(App.default)
        )
      )
    );
    console.log("✅ Full app loaded!");
  } catch (error) {
    console.error("❌ Failed to load full app:", error);
    document.getElementById("root").innerHTML += `<p style="color: red;">Error: ${error.message}</p>`;
  }
};
