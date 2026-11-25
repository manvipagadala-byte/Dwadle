'use client';

import { useState, useEffect } from 'react';
import { JournalCard } from '@/components/journal/JournalCard';
import { JournalStats } from '@/components/journal/JournalStats';
import { JournalFilters } from '@/components/journal/JournalFilters';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, ArrowRight } from 'lucide-react';
import { JournalEntry } from '@/types';

export default function JournalPage() {
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [stats, setStats] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  
  // Filter states
  const [filters, setFilters] = useState({
    search: '',
    category: '',
    mood: '',
    favorites: false,
    sort: 'newest',
  });

  const [availableCategories, setAvailableCategories] = useState<string[]>([]);

  useEffect(() => {
    loadJournalData();
  }, []);

  const loadJournalData = async () => {
    try {
      setIsLoading(true);
      
      // Load entries
      const entriesResponse = await fetch('/api/journal');
      const entriesData = await entriesResponse.json();
      
      if (entriesData.success) {
        setEntries(entriesData.entries);
        
        // Extract unique categories
        const categories = Array.from(
          new Set(entriesData.entries.map((entry: JournalEntry) => entry.topic.category))
        );
        setAvailableCategories(categories);
      }
      
      // Load stats
      const statsResponse = await fetch('/api/journal/stats');
      const statsData = await statsResponse.json();
      
      if (statsData.success) {
        setStats(statsData.stats);
      }
    } catch (error) {
      console.error('Error loading journal data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFilterChange = (key: string, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const handleToggleFavorite = async (id: string, isFavorite: boolean) => {
    try {
      const response = await fetch(`/api/journal/${id}/favorite`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isFavorite }),
      });
      
      if (response.ok) {
        // Optimistic update
        setEntries(prev => 
          prev.map(entry => 
            entry._id === id ? { ...entry, isFavorite } : entry
          )
        );
        
        // Reload stats
        loadJournalData();
      }
    } catch (error) {
      console.error('Error toggling favorite:', error);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const response = await fetch(`/api/journal/${id}`, {
        method: 'DELETE',
      });
      
      if (response.ok) {
        setEntries(prev => prev.filter(entry => entry._id !== id));
        loadJournalData();
      }
    } catch (error) {
      console.error('Error deleting entry:', error);
    }
  };

  const handleViewEntry = (id: string) => {
    console.log('View entry:', id);
    // TODO: Implement entry detail view
  };

  // Apply filters client-side
  const filteredEntries = entries.filter(entry => {
    // Search filter
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      const matchesSearch = 
        entry.topic.title.toLowerCase().includes(searchLower) ||
        entry.topic.subtitle?.toLowerCase().includes(searchLower) ||
        entry.reflection.toLowerCase().includes(searchLower) ||
        entry.tags.some(tag => tag.toLowerCase().includes(searchLower)) ||
        entry.topic.wikipedia?.pageTitle?.toLowerCase().includes(searchLower);
      
      if (!matchesSearch) return false;
    }
    
    // Category filter
    if (filters.category && entry.topic.category !== filters.category) {
      return false;
    }
    
    // Mood filter
    if (filters.mood && entry.mood !== filters.mood) {
      return false;
    }
    
    // Favorites filter
    if (filters.favorites && !entry.isFavorite) {
      return false;
    }
    
    return true;
  }).sort((a, b) => {
    switch (filters.sort) {
      case 'newest':
        return new Date(b.date).getTime() - new Date(a.date).getTime();
      case 'oldest':
        return new Date(a.date).getTime() - new Date(b.date).getTime();
      case 'mostTime':
        return b.timeSpentLearning - a.timeSpentLearning;
      case 'alphabetical':
        return a.topic.title.localeCompare(b.topic.title);
      default:
        return 0;
    }
  });

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="animate-pulse space-y-4">
            <div className="h-8 bg-stone-200 rounded w-1/3" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-24 bg-stone-200 rounded" />
              ))}
            </div>
            <div className="h-32 bg-stone-200 rounded" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-stone-900">Your Learning Journal</h1>
            <p className="text-muted-foreground mt-1">Track your curiosity journey</p>
          </div>
        </div>

        {/* Statistics */}
        {stats && <JournalStats stats={stats} />}

        {/* Filters */}
        <JournalFilters
          onSearchChange={(value) => handleFilterChange('search', value)}
          onCategoryChange={(value) => handleFilterChange('category', value)}
          onMoodChange={(value) => handleFilterChange('mood', value)}
          onFavoritesChange={(value) => handleFilterChange('favorites', value)}
          onSortChange={(value) => handleFilterChange('sort', value)}
          availableCategories={availableCategories}
          currentFilters={filters}
        />

        {/* Entries */}
        <div className="space-y-4">
          {filteredEntries.length === 0 ? (
            <EmptyState />
          ) : (
            <div className="grid gap-4">
              <AnimatePresence>
                {filteredEntries.map((entry) => (
                  <JournalCard
                    key={entry._id}
                    entry={entry}
                    onView={handleViewEntry}
                    onToggleFavorite={handleToggleFavorite}
                    onDelete={handleDelete}
                  />
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function EmptyState() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-center py-16"
    >
      <Card className="max-w-md mx-auto">
        <CardContent className="p-8 space-y-4">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
            <BookOpen className="h-8 w-8 text-blue-600" />
          </div>
          <div>
            <h3 className="text-xl font-semibold text-stone-900 mb-2">
              Your learning journey begins here
            </h3>
            <p className="text-muted-foreground">
              Start exploring fascinating topics and capture your learning reflections.
            </p>
          </div>
          <Button asChild className="w-full">
            <a href="/">
              <Sparkles className="h-4 w-4 mr-2" />
              Generate Today's Topic
              <ArrowRight className="h-4 w-4 ml-2" />
            </a>
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );
}
