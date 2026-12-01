# Curiosity Engine

Learn one fascinating thing every day. Connect it with something completely unexpected.

Next.js 14 (App Router) · TypeScript · Tailwind · Framer Motion · MongoDB Atlas + Mongoose · Gemini · Wikipedia · YouTube · Web Speech API · Recharts

## 1. Quick start

```bash
npm install
cp .env.local.example .env.local     # then fill in the values (section 2)
npm run dev                          # http://localhost:3000
npm run check                        # in a 2nd terminal: tests every connection
```

Or open **http://localhost:3000/api/health**. It reports each connection (MongoDB, Gemini, Wikipedia, YouTube) with a plain-English fix. **If "Today" fails to load, start here.**

## 2. Setup (all free)

### MongoDB Atlas
1. Create a free account at https://www.mongodb.com/cloud/atlas and a free **M0** cluster.
2. **Database Access** > Add user (username + password; avoid special characters in the password, or URL-encode them).
3. **Network Access** > Add IP address. For local dev choose "Allow access from anywhere" (`0.0.0.0/0`); Vercel needs this too.
4. **Database** > Connect > Drivers > copy the connection string.
5. Put it in `.env.local` as `MONGODB_URI`, replacing `<password>` and adding the db name: `...mongodb.net/curiosity-engine?retryWrites=true&w=majority`.
Collections (`topics`, `journalentries`, `settings`) are created automatically.

### Gemini (free)
1. https://aistudio.google.com/app/apikey > Create API key > `GEMINI_API_KEY`.
2. Default model is `gemini-2.5-flash`; override with `GEMINI_MODEL`. The old `gemini-1.5-*` models are retired and return 404.

### YouTube (free, optional)
1. https://console.cloud.google.com > create project > APIs & Services > Library > enable **YouTube Data API v3**.
2. Credentials > Create credentials > API key > `YOUTUBE_API_KEY`.
Without it the app still works; the video panel shows a search link.

## 3. Architecture

```
src/app/                 pages + API route handlers
  api/topic/today        get-or-create today's topic
  api/topic, /[id]       list / fetch topics (History)
  api/journal, /[id]     search, create/upsert, edit, delete
  api/analytics/*        summary + heatmap
  api/settings           preferences
  api/wikipedia|youtube  proxies
  api/health             connection diagnostics
src/lib/db               Mongo connection (lazy singleton) + models
src/lib/ai               Gemini JSON helper + prompts
src/lib/external         Wikipedia + YouTube clients (never throw)
src/lib/services/topic   the daily-topic pipeline
src/lib/analytics        stats + heatmap
src/components, hooks    UI, speech recognition hook
```

### How "today's topic" works
1. `GET /api/topic/today` looks for a topic whose `dateAssigned` is today (UTC).
2. If none, Gemini generates one, prompted with your last 150 titles to avoid. The title is also checked against the full DB; on collision it retries up to 4 times.
3. In parallel: random connection, 5 questions, rabbit hole (Gemini), Wikipedia summary + image, YouTube video. Questions, rabbit hole, Wikipedia and YouTube failures degrade gracefully.
4. It is saved once. Unique indexes on `dateAssigned` and `titleNormalized` prevent duplicates, even with simultaneous requests.

### Design decisions
- Single user: one `Settings` document (`singletonKey`) holds preferences and streak.
- Bookmarks are a flag on `JournalEntry`. One journal entry per topic (saving again updates it).
- The streak increments when you save a journal entry (same day = unchanged, next day = +1, gap = reset).
- "Day" is UTC. Env vars are read at request time, so missing keys give readable errors instead of crashing.

## 4. API reference
| Method | Route | Purpose |
|---|---|---|
| GET | `/api/topic/today` | get/generate today's topic |
| GET | `/api/topic`, `/api/topic/:id` | history list / one topic |
| GET | `/api/journal?q=&tag=&favorite=true&bookmarked=true&mood=&topicId=` | search |
| POST | `/api/journal` | create/update entry for `topicId` (updates streak) |
| GET/PATCH/DELETE | `/api/journal/:id` | read / edit / delete |
| GET | `/api/analytics/summary`, `/api/analytics/heatmap` | stats |
| GET/PATCH | `/api/settings` | preferences |
| GET | `/api/wikipedia?title=`, `/api/youtube?query=` | proxies |
| GET | `/api/health` | diagnostics |

## 5. Troubleshooting
| Symptom | Cause / fix |
|---|---|
| "Today's topic couldn't be loaded" + `MONGODB_URI is not set` | Create `.env.local` and **restart** `npm run dev`. |
| `Could not connect to MongoDB` | Wrong password, or your IP isn't in Atlas Network Access. |
| `Gemini request failed ... 404` | Model retired; set `GEMINI_MODEL=gemini-2.5-flash`. |
| `... 429` / quota | Free-tier rate limit; wait a minute and retry. |
| `API key not valid` | Re-create the key; no quotes or spaces in `.env.local`. |
| `Could not generate a unique topic` | Transient Gemini problem; click "Try again". |
| No video | Key missing, API not enabled, or the 100 searches/day quota is used. |
| Mic button does nothing | Needs Chrome/Edge/Safari, HTTPS or localhost, and mic permission. Firefox is unsupported. |
| Still showing yesterday's topic | Days roll over at 00:00 UTC. |
| `E11000 duplicate key` in logs | Harmless: two requests raced; the winner is returned. |

## 6. Deploy (Vercel)
1. Push to GitHub and import the repo in Vercel.
2. Add `MONGODB_URI`, `GEMINI_API_KEY`, `YOUTUBE_API_KEY` (optionally `GEMINI_MODEL`) as Environment Variables.
3. Atlas Network Access must allow `0.0.0.0/0`.
4. Deploy, then open `/api/health` on the live URL.

The first visit of a day takes 10-20 s while a topic is generated. `maxDuration = 60` is set on that route, but plans with a lower function limit may time out; if so, reload once.

**There is no login. Anyone with the URL can read and edit your journal. Keep the URL private or add auth before sharing.**
