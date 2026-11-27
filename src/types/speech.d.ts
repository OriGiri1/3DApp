// Web Speech recognition is not in TypeScript's lib.dom; minimal surface used by the HUD.
export {};

declare global {
  interface SpeechRecognitionEventLite extends Event {
    readonly resultIndex: number;
    readonly results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal: boolean }>;
  }
  interface SpeechRecognitionLite extends EventTarget {
    lang: string;
    interimResults: boolean;
    continuous: boolean;
    start(): void;
    stop(): void;
    onresult: ((e: SpeechRecognitionEventLite) => void) | null;
    onend: (() => void) | null;
    onerror: ((e: Event & { error?: string }) => void) | null;
  }
  interface Window {
    SpeechRecognition?: new () => SpeechRecognitionLite;
    webkitSpeechRecognition?: new () => SpeechRecognitionLite;
  }
}
