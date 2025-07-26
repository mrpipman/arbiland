import { useNetworkStatus } from "@/hooks/use-network-status";

export default function OfflineIndicator() {
  const { isOnline } = useNetworkStatus();

  if (isOnline) {
    return null;
  }

  return (
    <div className="fixed top-16 left-1/2 transform -translate-x-1/2 bg-red-600 text-white px-4 py-2 rounded-lg shadow-lg z-50">
      <div className="flex items-center space-x-2">
        <span className="material-icons text-sm">wifi_off</span>
        <span className="text-sm font-medium">You're offline</span>
      </div>
    </div>
  );
}