import { useState, useEffect } from 'react';
import { Topic } from '@/types';

interface UseDailyTopicReturn {
  topic: Topic | null;
  connection: any;
  challenge: any;
  loading: boolean;
  error: string |null;
  regenerateTopic: () => Promise<void>;
}

export function useDailyTopic(): UseDailyTopicReturn {
  const [topic, setTopic] = useState<Topic | null>(null);
  const [connection, setConnection] = useState<any>(null);
  const [challenge, setChallenge] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchDailyContent = async () => {
    try {
      setLoading(true);
      setError(null);

      // ---------------------------
      // Generate Topic
      // ---------------------------
      const topicResponse = await fetch("/api/topics/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          previousTopics: [],
        }),
      });

      if (!topicResponse.ok) {
        throw new Error("Failed to generate topic");
      }

      const topicData = await topicResponse.json();

      setTopic(topicData.topic);

      // ---------------------------
      // Generate Creative Connection
      // ---------------------------
      const connectionResponse = await fetch("/api/connection/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          topicTitle: topicData.topic.title,
        }),
      });

      if (!connectionResponse.ok) {
        throw new Error("Failed to generate connection");
      }

      const connectionData = await connectionResponse.json();

      setConnection(connectionData.connection);

      // ---------------------------
      // Generate Challenge
      // ---------------------------
      const challengeResponse = await fetch("/api/challenge/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          topicTitle: topicData.topic.title,
          connectionConcept: connectionData.connection.concept,
        }),
      });

      if (!challengeResponse.ok) {
        throw new Error("Failed to generate challenge");
      }

      const challengeData = await challengeResponse.json();

      setChallenge(challengeData.challenge);

    } catch (err) {
      console.error(err);
      setError("Failed to load daily content");
    } finally {
      setLoading(false);
    }
  };

  const regenerateTopic = async () => {
    await fetchDailyContent();
  };

  useEffect(() => {
    fetchDailyContent();
  }, []);

  return {
    topic,
    connection,
    challenge,
    loading,
    error,
    regenerateTopic,
  };
}