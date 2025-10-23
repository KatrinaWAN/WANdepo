import React, { useEffect, useState } from "react";
import { isOnline } from "../utils/adaptiveSystem";

export const OfflineIndicator = () => {
  const [online, setOnline] = useState(isOnline());

  useEffect(() => {
    const handleOnline = () => setOnline(true);
    const handleOffline = () => setOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  if (online) return null;

  return (
    <div className="fixed bottom-4 left-4 z-50 glass-card rounded-full px-4 py-2 text-sm text-muted-foreground flex items-center gap-2">
      <span className="w-2 h-2 rounded-full bg-warning animate-pulse" />
      <span>Offline Mode Active</span>
    </div>
  );
};

export default OfflineIndicator;
