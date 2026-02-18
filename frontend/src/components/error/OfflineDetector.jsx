import React, { useEffect, useState } from 'react';
import { useNetworkStatus } from '@/hooks/useNetworkStatus';
import { WifiOff, Wifi } from 'lucide-react';

/**
 * OfflineDetector - Shows a banner when the user is offline
 */
export const OfflineDetector = () => {
  const { isOffline } = useNetworkStatus();
  const [showReconnected, setShowReconnected] = useState(false);
  const [wasOffline, setWasOffline] = useState(false);

  useEffect(() => {
    if (isOffline) {
      setWasOffline(true);
      setShowReconnected(false);
    } else if (wasOffline && !isOffline) {
      // Just came back online
      setShowReconnected(true);
      const timer = setTimeout(() => {
        setShowReconnected(false);
        setWasOffline(false);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [isOffline, wasOffline]);

  if (!isOffline && !showReconnected) {
    return null;
  }

  return (
    <div
      className={`fixed top-0 left-0 right-0 z-50 ${
        isOffline
          ? 'bg-red-600'
          : 'bg-green-600'
      } text-white px-4 py-3 shadow-lg transition-all duration-300`}
    >
      <div className="container mx-auto flex items-center justify-center gap-2">
        {isOffline ? (
          <>
            <WifiOff className="h-5 w-5" />
            <span className="font-medium">No internet connection</span>
            <span className="text-sm opacity-90">
              - Please check your network
            </span>
          </>
        ) : (
          <>
            <Wifi className="h-5 w-5" />
            <span className="font-medium">Back online!</span>
          </>
        )}
      </div>
    </div>
  );
};
