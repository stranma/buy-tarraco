import { useState, useEffect, useCallback, useRef } from 'react';
import { api } from '../api';
import { debounce } from '../utils';

export function useInspection(id) {
  const [inspection, setInspection] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);

  // Queue for pending updates
  const pendingUpdates = useRef([]);
  const syncTimeout = useRef(null);

  useEffect(() => {
    if (!id) return;

    setLoading(true);
    setError(null);

    api.getInspection(id)
      .then(data => {
        setInspection(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });

    // Cleanup on unmount
    return () => {
      if (syncTimeout.current) {
        clearTimeout(syncTimeout.current);
        // Sync any pending updates immediately
        if (pendingUpdates.current.length > 0) {
          api.updateItems(id, pendingUpdates.current).catch(console.error);
        }
      }
    };
  }, [id]);

  // Sync to server with debounce
  const syncToServer = useCallback(async () => {
    if (pendingUpdates.current.length === 0) return;

    const updates = [...pendingUpdates.current];
    pendingUpdates.current = [];

    setSaving(true);
    try {
      await api.updateItems(id, updates);
    } catch (err) {
      console.error('Sync failed:', err);
      // Re-add failed updates to queue
      pendingUpdates.current = [...updates, ...pendingUpdates.current];
    } finally {
      setSaving(false);
    }
  }, [id]);

  const schedulSync = useCallback(() => {
    if (syncTimeout.current) {
      clearTimeout(syncTimeout.current);
    }
    syncTimeout.current = setTimeout(syncToServer, 1000);
  }, [syncToServer]);

  const setItemStatus = useCallback((sectionId, subsectionId, itemIndex, status, note = null) => {
    // Optimistic update
    setInspection(prev => {
      if (!prev) return prev;
      const key = `${sectionId}-${subsectionId}-${itemIndex}`;
      return {
        ...prev,
        items: {
          ...prev.items,
          [key]: { status, note }
        }
      };
    });

    // Queue for server sync
    const update = { sectionId, subsectionId, itemIndex, status, note };

    // Remove any existing update for this item
    pendingUpdates.current = pendingUpdates.current.filter(u =>
      !(u.sectionId === sectionId && u.subsectionId === subsectionId && u.itemIndex === itemIndex)
    );
    pendingUpdates.current.push(update);

    schedulSync();
  }, [schedulSync]);

  const refresh = useCallback(async () => {
    if (!id) return;
    try {
      const data = await api.getInspection(id);
      setInspection(data);
    } catch (err) {
      console.error('Refresh failed:', err);
    }
  }, [id]);

  return {
    inspection,
    loading,
    error,
    saving,
    setItemStatus,
    refresh,
    hasPendingUpdates: pendingUpdates.current.length > 0
  };
}
