"use client";

import { ArrowUp, Loader2, Mic } from "lucide-react";
import { forwardRef, type FormEvent } from "react";
import { askAnatomy } from "@/services/ai/client";
import { useAnatomyStore } from "@/store/useAnatomyStore";
import { AudioVisualizer } from "./AudioVisualizer";
import { PANEL, useT } from "./primitives";

type Props = { listening: boolean; onMicDown: () => void; onMicUp: () => void; onFocus: () => void };

/** Bottom bar: hold-to-talk mic (language detected automatically), live voice meter, question input, send. */
export const ChatBar = forwardRef<HTMLInputElement, Props>(function ChatBar({ listening, onMicDown, onMicUp, onFocus }, ref) {
  const t = useT();
  const query = useAnatomyStore((s) => s.query);
  const busy = useAnatomyStore((s) => s.busy);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    void askAnatomy(query);
  };
  return (
    <form onSubmit={submit} className={`${PANEL} absolute bottom-5 left-1/2 flex h-14 w-[min(600px,calc(100%-2rem))] -translate-x-1/2 items-center gap-2 px-2`}>
      <button
        type="button"
        aria-label={listening ? t.listening : t.holdToTalk}
        aria-keyshortcuts="V"
        title={`${t.holdToTalk} (V)`}
        onPointerDown={onMicDown}
        onPointerUp={onMicUp}
        onPointerLeave={() => listening && onMicUp()}
        className={`flex h-10 w-10 items-center justify-center rounded-md border transition-colors ${
          listening ? "border-accent bg-accent text-white" : "border-line text-ink-2 hover:border-ink"
        }`}
      >
        <Mic size={17} />
      </button>
      <AudioVisualizer className="mx-1 shrink-0" />
      <input
        ref={ref}
        value={query}
        onChange={(e) => useAnatomyStore.setState({ query: e.target.value })}
        onFocus={onFocus}
        onKeyDown={(e) => e.key === "Escape" && e.currentTarget.blur()}
        placeholder={t.placeholder}
        aria-label={t.question}
        className="h-10 min-w-0 flex-1 bg-transparent px-1 text-[14px] text-ink placeholder:text-muted focus:outline-none"
      />
      <button
        type="submit"
        disabled={busy || !query.trim()}
        aria-label={t.send}
        className="flex h-10 w-10 items-center justify-center rounded-md bg-ink text-white transition-opacity hover:bg-ink-2 disabled:opacity-30"
      >
        {busy ? <Loader2 size={17} className="animate-spin" /> : <ArrowUp size={17} />}
      </button>
    </form>
  );
});
