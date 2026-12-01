"use client";
import { useSpeechRecognition } from "@/hooks/useSpeechRecognition";

export default function VoiceRecorder({ onText }: { onText: (text: string) => void }) {
  const { supported, listening, interim, error, start, stop } = useSpeechRecognition(onText);

  if (!supported) {
    return <p className="text-xs text-warm-gray">Voice input isn't supported in this browser. Try Chrome, Edge or Safari; you can still type.</p>;
  }
  return (
    <div className="flex flex-col gap-2">
      <button type="button" onClick={listening ? stop : start} aria-pressed={listening}
        className={`btn w-fit ${listening ? "bg-red-700/90 text-white" : "btn-outline"}`}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>
        {listening ? "Stop recording" : "Speak your reflection"}
      </button>
      {listening && <p className="text-xs text-warm-gray">Listening… {interim && <em className="text-muted-brown dark:text-beige">{interim}</em>}</p>}
      {error && <p role="alert" className="text-xs text-red-700 dark:text-red-400">{error}</p>}
    </div>
  );
}
