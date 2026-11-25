import { useState, useCallback } from 'react';
import { JournalEntry } from '@/types';

export function useJournal() {
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadEntries = useCallback(async (filters?: any) => {
    try {
      setIsLoading(true);
      setError(null);
      
      const queryParams = new URLSearchParams();
      if (filters?.search) queryParams.append('search', filters.search);
      if (filters?.category) queryParams.append('category', filters.category);
      if (filters?.mood) queryParams.append('mood', filters.mood);
      if (filters?.favorites) queryParams.append('favorites', 'true');
      if (filters?.sortBy) queryParams.append('sortBy', filters.sortBy);
      
      const response = await fetch(`/api/journal?${queryParams.toString()}`);
      const data = await response.json();
      
      if (data.success) {
        setEntries(data.entries);
        return data.entries;
      } else {
        throw new Error(data.error || 'Failed to load entries');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load entries');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const saveEntry = useCallback(async (entry: Partial<JournalEntry>) => {
    try {
      setIsLoading(true);
      setError(null);
      
      const response = await fetch('/api/journal', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(entry),
      });
      
      const data = await response.json();
      
      if (data.success) {
        setEntries(prev => [data.entry, ...prev]);
        return data.entry;
      } else {
        throw new Error(data.error || 'Failed to save entry');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save entry');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const updateEntry = useCallback(async (id: string, updates: Partial<JournalEntry>) => {
    try {
      setIsLoading(true);
      setError(null);
      
      const response = await fetch(`/api/journal/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates),
      });
      
      const data = await response.json();
      
      if (data.success) {
        setEntries(prev => prev.map(entry => 
          entry._id === id ? data.entry : entry
        ));
        return data.entry;
      } else {
        throw new Error(data.error || 'Failed to update entry');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update entry');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const deleteEntry = useCallback(async (id: string) => {
    try {
      setIsLoading(true);
      setError(null);
      
      const response = await fetch(`/api/journal/${id}`, {
        method: 'DELETE',
      });
      
      const data = await response.json();
      
      if (data.success) {
        setEntries(prev => prev.filter(entry => entry._id !== id));
        return true;
      } else {
        throw new Error(data.error || 'Failed to delete entry');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete entry');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const toggleFavorite = useCallback(async (id: string, isFavorite: boolean) => {
    try {
      setError(null);
      
      const response = await fetch(`/api/journal/${id}/favorite`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isFavorite }),
      });
      
      const data = await response.json();
      
      if (data.success) {
        setEntries(prev => prev.map(entry => 
          entry._id === id ? data.entry : entry
        ));
        return data.entry;
      } else {
        throw new Error(data.error || 'Failed to toggle favorite');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to toggle favorite');
      throw err;
    }
  }, []);

  return {
    entries,
    isLoading,
    error,
    loadEntries,
    saveEntry,
    updateEntry,
    deleteEntry,
    toggleFavorite,
  };
}
