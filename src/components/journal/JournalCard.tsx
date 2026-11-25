'use client';

import { JournalEntry as JournalEntryType } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Heart, Calendar, Clock, Tag, ExternalLink, Trash2, Star } from 'lucide-react';
import { format } from 'date-fns';
import { motion } from 'framer-motion';

interface JournalCardProps {
  entry: JournalEntryType;
  onView: (id: string) => void;
  onToggleFavorite: (id: string, isFavorite: boolean) => void;
  onDelete: (id: string) => void;
}

const MOOD_EMOJIS: Record<string, string> = {
  curious: '😀',
  amazed: '🤯',
  thoughtful: '🤔',
  inspired: '😄',
  calm: '😌',
  confused: '😵',
};

export function JournalCard({ entry, onView, onToggleFavorite, onDelete }: JournalCardProps) {
  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleFavorite(entry._id!, !entry.isFavorite);
  };

  const handleDeleteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm('Are you sure you want to delete this journal entry?')) {
      onDelete(entry._id!);
    }
  };

  const reflectionPreview = entry.reflection.length > 150
    ? entry.reflection.substring(0, 150) + '...'
    : entry.reflection;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="hover:shadow-lg transition-shadow cursor-pointer group">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <div className="flex-1" onClick={() => onView(entry._id!)}>
              <CardTitle className="text-xl mb-1">{entry.topic.title}</CardTitle>
              {entry.topic.subtitle && (
                <p className="text-sm text-muted-foreground mb-2">{entry.topic.subtitle}</p>
              )}
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  {format(new Date(entry.date), 'MMM d, yyyy')}
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  {entry.timeSpentLearning} min
                </div>
                {entry.mood && (
                  <div className="flex items-center gap-1">
                    <span className="text-lg">{MOOD_EMOJIS[entry.mood]}</span>
                  </div>
                )}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={handleFavoriteClick}
                className={entry.isFavorite ? 'text-red-500' : ''}
              >
                <motion.div
                  whileTap={{ scale: 0.8 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                >
                  <Star className={`h-5 w-5 ${entry.isFavorite ? 'fill-current' : ''}`} />
                </motion.div>
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleDeleteClick}
                className="text-stone-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <Trash2 className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent onClick={() => onView(entry._id!)}>
          <div className="space-y-3">
            <div className="flex items-center gap-2 flex-wrap">
              <Badge variant="secondary">{entry.topic.category}</Badge>
              <Badge variant="outline">{entry.creativeConnection.concept}</Badge>
            </div>
            
            <p className="text-sm text-stone-600 line-clamp-3">{reflectionPreview}</p>
            
            {entry.tags.length > 0 && (
              <div className="flex items-center gap-2 flex-wrap">
                <Tag className="h-3 w-3 text-muted-foreground" />
                {entry.tags.slice(0, 3).map((tag, index) => (
                  <span key={index} className="text-xs text-muted-foreground">
                    #{tag}
                  </span>
                ))}
                {entry.tags.length > 3 && (
                  <span className="text-xs text-muted-foreground">+{entry.tags.length - 3}</span>
                )}
              </div>
            )}
            
            {entry.topic.wikipedia?.canonicalUrl && (
              <a
                href={entry.topic.wikipedia.canonicalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs text-blue-600 hover:text-blue-700 hover:underline"
                onClick={(e) => e.stopPropagation()}
              >
                <ExternalLink className="h-3 w-3" />
                Wikipedia
              </a>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
