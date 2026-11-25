'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

interface MoodSelectorProps {
  value?: string;
  onChange: (mood: string) => void;
}

const MOODS = [
  { id: 'curious', emoji: '😀', label: 'Curious' },
  { id: 'amazed', emoji: '🤯', label: 'Amazed' },
  { id: 'thoughtful', emoji: '🤔', label: 'Thoughtful' },
  { id: 'inspired', emoji: '😄', label: 'Inspired' },
  { id: 'calm', emoji: '😌', label: 'Calm' },
  { id: 'confused', emoji: '😵', label: 'Confused' },
];

export function MoodSelector({ value, onChange }: MoodSelectorProps) {
  const [selectedMood, setSelectedMood] = useState(value || '');

  const handleMoodSelect = (moodId: string) => {
    setSelectedMood(moodId);
    onChange(moodId);
  };

  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-stone-700">How are you feeling?</label>
      <div className="flex flex-wrap gap-2">
        {MOODS.map((mood) => (
          <motion.button
            key={mood.id}
            onClick={() => handleMoodSelect(mood.id)}
            className={`relative px-4 py-2 rounded-lg border-2 transition-all ${
              selectedMood === mood.id
                ? 'border-blue-500 bg-blue-50'
                : 'border-stone-200 hover:border-stone-300 bg-white'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="text-2xl mr-2">{mood.emoji}</span>
            <span className="text-sm font-medium">{mood.label}</span>
            {selectedMood === mood.id && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-1 -right-1 w-3 h-3 bg-blue-500 rounded-full"
              />
            )}
          </motion.button>
        ))}
      </div>
    </div>
  );
}
