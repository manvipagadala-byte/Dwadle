'use client';

import { useEffect, useState } from 'react';
import { useVoiceRecognition } from '@/hooks/useVoiceRecognition';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Mic, MicOff, RefreshCw } from 'lucide-react';
import { motion } from 'framer-motion';

interface VoiceRecorderProps {
  onTranscript: (transcript: string) => void;
  initialTranscript?: string;
}

export function VoiceRecorder({ onTranscript, initialTranscript = '' }: VoiceRecorderProps) {
  const [localTranscript, setLocalTranscript] = useState(initialTranscript);
  
  const {
    isListening,
    transcript: voiceTranscript,
    startListening,
    stopListening,
    resetTranscript,
    isSupported,
    error,
  } = useVoiceRecognition();

  // Update local transcript when voice transcript changes
  useEffect(() => {
    if (voiceTranscript) {
      setLocalTranscript(voiceTranscript);
      onTranscript(voiceTranscript);
    }
  }, [voiceTranscript, onTranscript]);

  if (!isSupported) {
    return (
      <Card className="border-amber-200 bg-amber-50">
        <CardContent className="p-4">
          <p className="text-sm text-amber-800">
            Speech recognition is not supported in your browser. Please use Chrome or Edge for voice features.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <Mic className="h-5 w-5 text-blue-500" />
          Voice Reflection
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-2">
          <Button
            onClick={isListening ? stopListening : startListening}
            variant={isListening ? 'destructive' : 'default'}
            className="flex-1"
          >
            {isListening ? (
              <>
                <MicOff className="h-4 w-4 mr-2" />
                Stop Recording
              </>
            ) : (
              <>
                <Mic className="h-4 w-4 mr-2" />
                Start Recording
              </>
            )}
          </Button>
          
          <Button
            onClick={() => {
              resetTranscript();
              setLocalTranscript('');
            }}
            variant="outline"
            disabled={!localTranscript}
          >
            <RefreshCw className="h-4 w-4" />
          </Button>
        </div>

        {isListening && (
          <motion.div
            className="flex items-center gap-2 text-sm text-blue-600"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
            Listening...
          </motion.div>
        )}

        {error && (
          <div className="text-sm text-red-600 bg-red-50 p-2 rounded">
            {error}
          </div>
        )}

        {localTranscript && (
          <div className="bg-stone-50 p-4 rounded-lg border border-stone-200">
            <p className="text-sm text-stone-700 leading-relaxed">{localTranscript}</p>
          </div>
        )}

        <p className="text-xs text-stone-500">
          Speak naturally to record your thoughts about today's topic and creative connection.
        </p>
      </CardContent>
    </Card>
  );
}
