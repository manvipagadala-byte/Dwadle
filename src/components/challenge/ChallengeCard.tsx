'use client';

import { CreationChallenge } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PenTool, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

interface ChallengeCardProps {
  challenge: CreationChallenge;
}

export function ChallengeCard({ challenge }: ChallengeCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <Card className="border-2 border-dashed border-green-400 bg-gradient-to-br from-green-50 to-emerald-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-xl">
            <PenTool className="h-6 w-6 text-green-600" />
            Daily Creation Challenge
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span>Take 15 minutes to complete this challenge</span>
          </div>

          <div className="bg-white rounded-lg p-6">
            <p className="text-sm font-medium text-stone-500 mb-2 uppercase tracking-wide">
              {challenge.type}
            </p>
            <p className="text-lg font-medium text-stone-800 leading-relaxed">
              {challenge.description}
            </p>
          </div>

          <div className="text-center text-sm text-muted-foreground">
            <p>This exercise strengthens your creative thinking muscles!</p>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
