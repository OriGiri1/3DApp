# Heart Explorer 3D

Read @AGENTS.md first: Next.js 16 differs from training data; check `node_modules/next/dist/docs/`.

**Stack:** Next.js 16 App Router (`cacheComponents`), React 19, R3F 9 + drei + three 0.187, Zustand 5, Tailwind 4, Zod 4. `.env.local`: LLM + Whisper = Groq (`GROQ_API_KEY`; free 8K tokens/min per model) else OpenRouter; TTS = Azure Speech (`AZURE_SPEECH_KEY`/`_REGION`), `msedge-tts` backup.

**Layout:**
- `src/store/useAnatomyStore.ts`: single source of state; frame loops use `anatomy()` / `setState`.
- `src/components/canvas/`: `OrbitRig` (free cursor) and `Player` (first-person) must never both write the camera.
- `src/app/api/`: `ask` (retrieval → LLM → guards; knowledge-base fallback in the question's language), `transcribe` (Whisper, auto vi/en), `tts`.
- `data/`: 34 parts + 9 topics, Vietnamese fields plus `en`.

**Rules:**
- The 3D model's source is `scripts/heart_refined.blend`; export `heart_root` to `public/models/model.glb`. Mesh names must equal `data/knowledge.json` ids.
- Verify with `npx tsc --noEmit`, `npx eslint src`, `npm run selfcheck`.
- Read `docs/TTS_API_DIAGNOSTIC.md` before touching TTS.
