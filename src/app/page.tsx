'use client';

import { useState } from 'react';
import { TopicDisplay } from '@/components/topic/TopicDisplay';
import { ConnectionCard } from '@/components/connection/ConnectionCard';
import { ChallengeCard } from '@/components/challenge/ChallengeCard';
import { JournalForm } from '@/components/journal/JournalForm';
import { Button } from '@/components/ui/button';
import { useDailyTopic } from '@/hooks/useDailyTopic';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, RefreshCw, Loader2 } from 'lucide-react';

export default function Home() {
  const [showJournalForm, setShowJournalForm] = useState(false);
  const { topic, connection, challenge, loading, error, regenerateTopic } = useDailyTopic();

  const handleSaveJournal = (entry: any) => {
    console.log('Saving journal entry:', entry);
    // TODO: Connect to actual API
    setShowJournalForm(false);
  };

  const handleRegenerate = async () => {
    await regenerateTopic();
  };

  if (loading) {
    return (
      <motion.main 
        className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-amber-100 flex items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin text-amber-600 mx-auto mb-4" />
          <p className="text-stone-600">Loading today's discovery...</p>
        </div>
      </motion.main>
    );
  }

  if (error || !topic) {
    return (
      <motion.main 
        className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-amber-100 flex items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <div className="text-center">
          <p className="text-red-600 mb-4">{error || 'Failed to load topic'}</p>
          <Button onClick={handleRegenerate} variant="outline">
            <RefreshCw className="h-4 w-4 mr-2" />
            Try Again
          </Button>
        </div>
      </motion.main>
    );
  }

  return (
    <motion.main 
      className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-amber-100"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <motion.div 
          className="text-center mb-12 pt-8"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <h1 className="text-4xl font-bold text-stone-900">
              Today's Discovery
            </h1>
            <Button
              onClick={handleRegenerate}
              variant="outline"
              size="sm"
              disabled={loading}
              className="gap-2"
            >
              <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
              {loading ? 'Generating...' : 'New Topic'}
            </Button>
          </div>
          <p className="text-lg text-stone-700 max-w-2xl mx-auto">
            Learn one fascinating thing every day. Then connect it with something completely unexpected.
          </p>
        </motion.div>

        <div className="space-y-8">
          <TopicDisplay topic={topic} />
          <ConnectionCard connection={connection} topicTitle={topic.title} />
          <ChallengeCard challenge={challenge} />
          
          <AnimatePresence>
            {showJournalForm ? (
              <JournalForm
                topic={topic}
                creativeConnection={connection}
                creationChallenge={challenge}
                onSave={handleSaveJournal}
                onCancel={() => setShowJournalForm(false)}
              />
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="flex justify-center"
              >
                <Button
                  onClick={() => setShowJournalForm(true)}
                  size="lg"
                  className="gap-2"
                >
                  <BookOpen className="h-5 w-5" />
                  Save Today's Learning
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.main>
  );
}
