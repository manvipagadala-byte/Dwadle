"use client";
import { useCallback, useEffect, useRef, useState } from "react";

/* Minimal typings: the Web Speech API isn't in TypeScript's DOM lib. */
interface SRResult { 0: { transcript: string }; isFinal: boolean; length: number }
interface SREvent { resultIndex: number; results: ArrayLike<SRResult> }
interface SRInstance {
  continuous: boolean; interimResults: boolean; lang: string;
  onresult: ((e: SREvent) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
  start(): void; stop(): void;
}
type SRConstructor = new () => SRInstance;

const ERRORS: Record<string, string> = {
  "not-allowed": "Microphone permission was denied. Allow mic access in your browser's address bar and try again.",
  "service-not-allowed": "Speech recognition is blocked in this browser.",
  "no-speech": "No speech detected. Try again and speak closer to the microphone.",
  "audio-capture": "No microphone found.",
  network: "Speech recognition needs an internet connection.",
};

export function useSpeechRecognition(onFinalText: (text: string) => void) {
  const [supported, setSupported] = useState(true);
  const [listening, setListening] = useState(false);
  const [interim, setInterim] = useState("");
  const [error, setError] = useState<string | null>(null);
  const ref = useRef<SRInstance | null>(null);
  const cb = useRef(onFinalText);
  cb.current = onFinalText;

  useEffect(() => {
    const w = window as unknown as { SpeechRecognition?: SRConstructor; webkitSpeechRecognition?: SRConstructor };
    const Ctor = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!Ctor) { setSupported(false); return; }
    const r = new Ctor();
    r.continuous = true;
    r.interimResults = true;
    r.lang = navigator.language || "en-US";
    r.onresult = (e) => {
      let live = "";
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const res = e.results[i];
        if (res.isFinal) cb.current(res[0].transcript.trim());
        else live += res[0].transcript;
      }
      setInterim(live);
    };
    r.onerror = (e) => setError(ERRORS[e.error] || `Speech error: ${e.error}`);
    r.onend = () => { setListening(false); setInterim(""); };
    ref.current = r;
    return () => { try { r.stop(); } catch { /* already stopped */ } };
  }, []);

  const start = useCallback(() => {
    setError(null);
    try { ref.current?.start(); setListening(true); } catch { /* already started */ }
  }, []);
  const stop = useCallback(() => { ref.current?.stop(); }, []);

  return { supported, listening, interim, error, start, stop };
}
