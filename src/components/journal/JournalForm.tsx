'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { MoodSelector } from './MoodSelector';
import { TagsInput } from './TagsInput';
import { Save, X, CheckCircle, AlertCircle, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

interface JournalFormProps {
  topic: {
    title: string;
    subtitle: string;
    category: string;
    difficulty: string;
    readingTime: number;
    wikipedia?: {
      canonicalUrl?: string;
    };
  };
  creativeConnection: {
    concept: string;
    category: string;
  };
  creationChallenge: {
    type: string;
    description: string;
  };
  onSave: (entry: any) => void;
  onCancel: () => void;
  initialData?: any;
}

const LEARNING_TIME_OPTIONS = [5, 10, 15, 30, 45, 60];

export function JournalForm({ 
  topic, 
  creativeConnection, 
  creationChallenge, 
  onSave, 
  onCancel,
  initialData 
}: JournalFormProps) {
  const [reflection, setReflection] = useState(initialData?.reflection || '');
  const [mood, setMood] = useState(initialData?.mood || '');
  const [tags, setTags] = useState<string[]>(initialData?.tags || []);
  const [timeSpentLearning, setTimeSpentLearning] = useState(initialData?.timeSpentLearning || 15);
  const [connectionResponse, setConnectionResponse] = useState(initialData?.creativeConnection?.userReflection || '');
  const [challengeResponse, setChallengeResponse] = useState(initialData?.creationChallenge?.userResponse || '');
  
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');
  const [isDirty, setIsDirty] = useState(false);

  // Auto-save every 5 seconds if dirty
  useEffect(() => {
    let timeoutId: NodeJS.Timeout;
    
    if (isDirty) {
      timeoutId = setTimeout(() => {
        handleAutoSave();
      }, 5000);
    }
    
    return () => clearTimeout(timeoutId);
  }, [isDirty, reflection, mood, tags, timeSpentLearning, connectionResponse, challengeResponse]);

  const handleAutoSave = async () => {
    if (!isDirty) return;
    
    setSaveStatus('saving');
    
    try {
      // Simulate auto-save (in production, this would call an API)
      await new Promise(resolve => setTimeout(resolve, 500));
      setSaveStatus('saved');
      setIsDirty(false);
      
      setTimeout(() => setSaveStatus('idle'), 2000);
    } catch (error) {
      setSaveStatus('error');
      setTimeout(() => setSaveStatus('idle'), 2000);
    }
  };

  const handleSave = async () => {
    setSaveStatus('saving');
    
    try {
      const journalEntry = {
        date: new Date(),
        topic: {
          ...topic,
          explanation: 'Auto-populated from topic generation',
          whyItMatters: 'Auto-populated from topic generation',
          quote: 'Auto-populated from topic generation',
          imageUrl: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=800',
          wikipedia: topic.wikipedia || null,
        },
        creativeConnection: {
          ...creativeConnection,
          userReflection: connectionResponse,
        },
        creationChallenge: {
          ...creationChallenge,
          userResponse: challengeResponse,
        },
        reflection,
        mood,
        tags,
        isFavorite: false,
        timeSpentLearning,
      };

      await onSave(journalEntry);
      setSaveStatus('saved');
      setIsDirty(false);
    } catch (error) {
      setSaveStatus('error');
    }
  };

  const handleFieldChange = (setter: (value: any) => void, value: any) => {
    setter(value);
    setIsDirty(true);
    setSaveStatus('idle');
  };

  const getSaveIndicator = () => {
    switch (saveStatus) {
      case 'saving':
        return (
          <div className="flex items-center gap-2 text-sm text-blue-600">
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600" />
            Saving...
          </div>
        );
      case 'saved':
        return (
          <div className="flex items-center gap-2 text-sm text-green-600">
            <CheckCircle className="h-4 w-4" />
            Saved
          </div>
        );
      case 'error':
        return (
          <div className="flex items-center gap-2 text-sm text-red-600">
            <AlertCircle className="h-4 w-4" />
            Save failed
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="w-full max-w-4xl mx-auto">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-2xl">Your Learning Reflection</CardTitle>
            <div className="flex items-center gap-2">
              {getSaveIndicator()}
              <Button variant="ghost" size="icon" onClick={onCancel}>
                <X className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-6">
          {/* Topic Information */}
          <div className="bg-stone-50 p-4 rounded-lg space-y-2">
            <div className="flex items-center gap-2">
              <Badge variant="secondary">{topic.category}</Badge>
              <Badge variant="outline">{topic.difficulty}</Badge>
            </div>
            <h3 className="text-xl font-semibold">{topic.title}</h3>
            {topic.subtitle && (
              <p className="text-muted-foreground">{topic.subtitle}</p>
            )}
            {topic.wikipedia?.canonicalUrl && (
              <a 
                href={topic.wikipedia.canonicalUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-sm text-blue-600 hover:underline"
              >
                Read on Wikipedia →
              </a>
            )}
          </div>

          {/* Creative Connection */}
          <div className="bg-amber-50 p-4 rounded-lg space-y-2">
            <h4 className="font-semibold flex items-center gap-2">
              <span className="text-lg">🔗</span>
              Creative Connection: {creativeConnection.concept}
            </h4>
            <Input
              placeholder="How does this connect to your topic?"
              value={connectionResponse}
              onChange={(e) => handleFieldChange(setConnectionResponse, e.target.value)}
              className="bg-white"
            />
          </div>

          {/* Creation Challenge */}
          <div className="bg-purple-50 p-4 rounded-lg space-y-2">
            <h4 className="font-semibold flex items-center gap-2">
              <span className="text-lg">🎯</span>
              Challenge: {creationChallenge.type}
            </h4>
            <p className="text-sm text-muted-foreground">{creationChallenge.description}</p>
            <Input
              placeholder="Your creative response..."
              value={challengeResponse}
              onChange={(e) => handleFieldChange(setChallengeResponse, e.target.value)}
              className="bg-white"
            />
          </div>

          {/* Main Reflection */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-stone-700">Your Reflection</label>
            <textarea
              value={reflection}
              onChange={(e) => handleFieldChange(setReflection, e.target.value)}
              placeholder="What surprised you today? What new idea changed your thinking? How could today's topic connect to your own life?"
              className="w-full min-h-[200px] p-4 border border-stone-200 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
          </div>

          {/* Mood and Time */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <MoodSelector value={mood} onChange={(value) => handleFieldChange(setMood, value)} />
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-stone-700 flex items-center gap-2">
                <Clock className="h-4 w-4" />
                Time Spent Learning (minutes)
              </label>
              <div className="flex flex-wrap gap-2">
                {LEARNING_TIME_OPTIONS.map((time) => (
                  <button
                    key={time}
                    onClick={() => handleFieldChange(setTimeSpentLearning, time)}
                    className={`px-4 py-2 rounded-lg border-2 transition-all ${
                      timeSpentLearning === time
                        ? 'border-blue-500 bg-blue-50 text-blue-700'
                        : 'border-stone-200 hover:border-stone-300 bg-white'
                    }`}
                  >
                    {time}m
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Tags */}
          <TagsInput value={tags} onChange={(value) => handleFieldChange(setTags, value)} />

          {/* Action Buttons */}
          <div className="flex justify-end gap-3 pt-4 border-t">
            <Button variant="outline" onClick={onCancel}>
              Cancel
            </Button>
            <Button onClick={handleSave} disabled={saveStatus === 'saving'}>
              <Save className="h-4 w-4 mr-2" />
              Save to Journal
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
