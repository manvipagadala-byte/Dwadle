'use client';

import { useState } from 'react';
import { Topic } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Clock, BookOpen, Lightbulb } from 'lucide-react';
import { motion } from 'framer-motion';

interface TopicDisplayProps {
  topic: Topic;
}

export function TopicDisplay({ topic }: TopicDisplayProps) {
  const [imageError, setImageError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const fallbackImage = "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=800&auto=format&fit=crop";

  const handleImageError = () => {
    setImageError(true);
  };

  const handleImageLoad = () => {
    setImageLoaded(true);
  };

  const displayImageUrl = imageError ? fallbackImage : topic.imageUrl;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
        {(topic.imageUrl || imageError) && (
          <div className="relative h-64 w-full overflow-hidden bg-stone-100">
            {!imageLoaded && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="animate-pulse bg-stone-200 w-full h-full" />
              </div>
            )}
            <motion.img
              src={displayImageUrl}
              alt={topic.title}
              className="h-full w-full object-cover"
              initial={{ scale: 1.1 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.7 }}
              onLoad={handleImageLoad}
              onError={handleImageError}
              style={{ opacity: imageLoaded ? 1 : 0 }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4">
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <Badge className="mb-2 bg-white/20 text-white backdrop-blur-sm">
                  {topic.category}
                </Badge>
                <h2 className="text-3xl font-bold text-white">{topic.title}</h2>
                {topic.subtitle && (
                  <p className="text-lg text-white/90 mt-1">{topic.subtitle}</p>
                )}
              </motion.div>
            </div>
          </div>
        )}
        
        <CardHeader>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              <span>{topic.readingTime} min read</span>
            </div>
            <div className="flex items-center gap-1">
              <BookOpen className="h-4 w-4" />
              <span className="capitalize">{topic.difficulty}</span>
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <h3 className="text-lg font-semibold mb-2">What is it?</h3>
            <p className="text-muted-foreground leading-relaxed">{topic.explanation}</p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
              <Lightbulb className="h-5 w-5 text-yellow-500" />
              Why it matters
            </h3>
            <p className="text-muted-foreground leading-relaxed">{topic.whyItMatters}</p>
          </motion.div>
          
          <motion.div
            className="bg-amber-50 border-l-4 border-amber-400 p-4 rounded-r"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <p className="italic text-stone-700">"{topic.quote}"</p>
          </motion.div>
          
          {topic.wikipedia?.canonicalUrl && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.7 }}
            >
              <a
                href={topic.wikipedia.canonicalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium hover:underline"
              >
                Read more on Wikipedia →
              </a>
            </motion.div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
