import { useEffect, useState } from 'react';

export function useUnsavedChanges(hasChanges: boolean) {
  const [showDialog, setShowDialog] = useState(false);
  const [pendingNavigation, setPendingNavigation] = useState<(() => void) | null>(null);

  // Browser beforeunload event (for browser close/refresh)
  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (hasChanges) {
        e.preventDefault();
        e.returnValue = '';
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [hasChanges]);

  // For in-app navigation, we'll use a simpler approach
  const confirmNavigation = () => {
    if (pendingNavigation) {
      pendingNavigation();
      setPendingNavigation(null);
    }
    setShowDialog(false);
  };

  const cancelNavigation = () => {
    setPendingNavigation(null);
    setShowDialog(false);
  };

  const requestNavigation = (callback: () => void) => {
    if (hasChanges) {
      setPendingNavigation(() => callback);
      setShowDialog(true);
      return false;
    }
    callback();
    return true;
  };

  return {
    isBlocked: showDialog,
    confirmNavigation,
    cancelNavigation,
    requestNavigation,
  };
}
