'use client';

import { CreativeConnection } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Link2, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

interface ConnectionCardProps {
  connection: CreativeConnection;
  topicTitle: string;
}

export function ConnectionCard({ connection, topicTitle }: ConnectionCardProps) {
  const promptQuestions = [
    "What similarities exist between these concepts?",
    "What principles overlap?",
    "Can one inspire the other?",
    "What invention could combine both?",
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="border-2 border-dashed border-amber-300 bg-gradient-to-br from-amber-50 to-orange-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-xl">
            <Sparkles className="h-6 w-6 text-amber-500" />
            Creative Connection Challenge
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-center gap-4 py-4">
            <div className="text-center">
              <p className="font-semibold text-lg">{topicTitle}</p>
              <Badge variant="secondary" className="mt-1">Today's Topic</Badge>
            </div>
            <Link2 className="h-8 w-8 text-amber-500" />
            <div className="text-center">
              <p className="font-semibold text-lg">{connection.concept}</p>
              <Badge variant="secondary" className="mt-1">{connection.category}</Badge>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 space-y-3">
            <p className="font-medium text-stone-800">Make the connection:</p>
            <ul className="space-y-2 text-sm text-stone-600">
              {promptQuestions.map((question, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="text-amber-500 mt-1">•</span>
                  {question}
                </li>
              ))}
            </ul>
          </div>

          <div className="text-center text-sm text-muted-foreground">
            <p>Remember: The goal is creativity, not correctness!</p>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
