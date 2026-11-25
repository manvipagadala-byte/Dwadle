'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Search, Filter, X, SortAsc } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface JournalFiltersProps {
  onSearchChange: (search: string) => void;
  onCategoryChange: (category: string) => void;
  onMoodChange: (mood: string) => void;
  onFavoritesChange: (favorites: boolean) => void;
  onSortChange: (sort: string) => void;
  availableCategories: string[];
  currentFilters: {
    search: string;
    category: string;
    mood: string;
    favorites: boolean;
    sort: string;
  };
}

const MOODS = ['curious', 'amazed', 'thoughtful', 'inspired', 'calm', 'confused'];
const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest' },
  { value: 'oldest', label: 'Oldest' },
  { value: 'mostTime', label: 'Most Time' },
  { value: 'alphabetical', label: 'Alphabetical' },
];

export function JournalFilters({
  onSearchChange,
  onCategoryChange,
  onMoodChange,
  onFavoritesChange,
  onSortChange,
  availableCategories,
  currentFilters,
}: JournalFiltersProps) {
  const [showFilters, setShowFilters] = useState(false);
  const [localSearch, setLocalSearch] = useState(currentFilters.search);

  const handleSearchChange = (value: string) => {
    setLocalSearch(value);
    onSearchChange(value);
  };

  const clearAllFilters = () => {
    handleSearchChange('');
    onCategoryChange('');
    onMoodChange('');
    onFavoritesChange(false);
    onSortChange('newest');
  };

  const hasActiveFilters = 
    currentFilters.search ||
    currentFilters.category ||
    currentFilters.mood ||
    currentFilters.favorites ||
    currentFilters.sort !== 'newest';

  return (
    <div className="space-y-4">
      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-stone-400" />
        <Input
          type="text"
          placeholder="Search entries..."
          value={localSearch}
          onChange={(e) => handleSearchChange(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Filter Toggle */}
      <div className="flex items-center justify-between">
        <Button
          variant="outline"
          onClick={() => setShowFilters(!showFilters)}
          className="w-full justify-start"
        >
          <Filter className="h-4 w-4 mr-2" />
          Filters
          {hasActiveFilters && (
            <Badge variant="secondary" className="ml-2">
              Active
            </Badge>
          )}
        </Button>
        
        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={clearAllFilters}
            className="text-stone-600"
          >
            <X className="h-4 w-4 mr-1" />
            Clear All
          </Button>
        )}
      </div>

      {/* Expanded Filters */}
      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="space-y-4 p-4 bg-stone-50 rounded-lg"
          >
            {/* Category Filter */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-stone-700">Category</label>
              <div className="flex flex-wrap gap-2">
                <Button
                  variant={currentFilters.category === '' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => onCategoryChange('')}
                >
                  All
                </Button>
                {availableCategories.map((category) => (
                  <Button
                    key={category}
                    variant={currentFilters.category === category ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => onCategoryChange(category)}
                  >
                    {category}
                  </Button>
                ))}
              </div>
            </div>

            {/* Mood Filter */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-stone-700">Mood</label>
              <div className="flex flex-wrap gap-2">
                <Button
                  variant={currentFilters.mood === '' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => onMoodChange('')}
                >
                  All
                </Button>
                {MOODS.map((mood) => (
                  <Button
                    key={mood}
                    variant={currentFilters.mood === mood ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => onMoodChange(mood)}
                  >
                    {mood.charAt(0).toUpperCase() + mood.slice(1)}
                  </Button>
                ))}
              </div>
            </div>

            {/* Favorites Filter */}
            <div className="flex items-center gap-2">
              <Button
                variant={currentFilters.favorites ? 'default' : 'outline'}
                size="sm"
                onClick={() => onFavoritesChange(!currentFilters.favorites)}
              >
                ❤️ Favorites Only
              </Button>
            </div>

            {/* Sort Filter */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-stone-700 flex items-center gap-2">
                <SortAsc className="h-4 w-4" />
                Sort By
              </label>
              <div className="flex flex-wrap gap-2">
                {SORT_OPTIONS.map((option) => (
                  <Button
                    key={option.value}
                    variant={currentFilters.sort === option.value ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => onSortChange(option.value)}
                  >
                    {option.label}
                  </Button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
