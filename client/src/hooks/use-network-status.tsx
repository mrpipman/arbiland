import { useState, useEffect } from "react";

export function useNetworkStatus() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [syncStatus, setSyncStatus] = useState("Synced");

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      setSyncStatus("Syncing...");
      // Simulate sync process
      setTimeout(() => setSyncStatus("Synced"), 1000);
    };

    const handleOffline = () => {
      setIsOnline(false);
      setSyncStatus("Offline");
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return {
    isOnline,
    syncStatus
  };
}
