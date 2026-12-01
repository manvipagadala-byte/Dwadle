# How this was built

1. **Architecture**: single-user, singleton settings, server-side keys, one topic per UTC day.
2. **Scaffold**: Next 14 + TS + Tailwind with the warm palette (warm white/cream/beige/brown, forest accents, blue only for interactive items), Fraunces / Public Sans / IBM Plex Mono.
3. **Data layer**: lazy cached `connect.ts`; `Topic`, `JournalEntry`, `Settings` models; unique indexes enforce the no-repeat rule.
4. **AI layer**: one `generateJSON` helper (JSON mime type, fence stripping) and prompts for topic, connection, questions, rabbit hole.
5. **External**: Wikipedia (direct title, then search fallback) and YouTube; both return empty results instead of throwing.
6. **Service**: `getOrCreateTodayTopic` (check, generate, dedupe, enrich in parallel, race-safe save).
7. **API routes** plus `/api/health`.
8. **UI**: navbar/theme, TopicView ("museum placard"), journal form with voice input, journal search, history, analytics (Recharts + heatmap), settings.
9. **Verification**: `tsc --noEmit` clean; `next build` clean with no env vars; all 8 pages return 200; every API route returns structured JSON errors.

## Fixes vs. the first draft
- Missing env vars threw at import and crashed every route; they are now read lazily.
- `gemini-1.5-flash` is retired; default is `gemini-2.5-flash`.
- Simultaneous first loads are handled (duplicate-key recovery).
- Google Fonts load via `<link>`, so builds don't need network access.
