"use client";
import { motion } from "framer-motion";
import type { Topic } from "@/types";

const fade = (i = 0) => ({ initial: { opacity: 0, y: 8 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.35, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } });

export default function TopicView({ topic, children }: { topic: Topic; children?: React.ReactNode }) {
  const wiki = topic.wikipedia;
  const yt = topic.youtube;
  return (
    <div className="space-y-10">
      {/* Museum placard */}
      <motion.section {...fade(0)} className="card">
        <p className="eyebrow">{new Date(topic.dateAssigned).toLocaleDateString(undefined, { dateStyle: "long", timeZone: "UTC" })}</p>
        <h1 className="mt-3 text-4xl leading-tight sm:text-6xl">{topic.title}</h1>
        <div className="mt-5 flex flex-wrap items-center gap-2 text-xs">
          <span className="chip">{topic.category}</span>
          <span className="chip capitalize">{topic.difficulty}</span>
          <span className="font-mono text-warm-gray">{topic.readingTimeMinutes} min read</span>
        </div>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed">{topic.description}</p>
        <div className="mt-6 max-w-2xl border-l-2 border-forest/50 pl-4">
          <p className="eyebrow mb-1">Why it's interesting</p>
          <p>{topic.interestingReason}</p>
        </div>
        {topic.quote && (
          <blockquote className="mt-8 font-serif text-lg italic text-warm-gray">
            “{topic.quote}”{topic.quoteAuthor && <footer className="mt-1 text-sm not-italic">— {topic.quoteAuthor}</footer>}
          </blockquote>
        )}
      </motion.section>

      {/* Wikipedia + video */}
      <motion.section {...fade(1)} className="grid gap-6 md:grid-cols-2">
        <div className="card">
          <p className="eyebrow mb-3">From Wikipedia</p>
          {wiki?.imageUrl && /* eslint-disable-next-line @next/next/no-img-element */ <img src={wiki.imageUrl} alt={topic.title} className="mb-4 max-h-64 w-full rounded-xl object-cover" />}
          <p className="leading-relaxed">{wiki?.summary || "No Wikipedia summary available."}</p>
          {wiki?.articleUrl && <a href={wiki.articleUrl} target="_blank" rel="noreferrer" className="btn-ghost mt-4 -ml-3">Read the full article →</a>}
        </div>
        <div className="card">
          <p className="eyebrow mb-3">Watch</p>
          {yt?.videoId ? (
            <>
              <div className="aspect-video overflow-hidden rounded-xl">
                <iframe className="h-full w-full" src={`https://www.youtube-nocookie.com/embed/${yt.videoId}`} title={yt.title || "Video"} allowFullScreen loading="lazy" />
              </div>
              <p className="mt-3 text-sm">{yt.title}</p>
            </>
          ) : (
            <p className="text-sm text-warm-gray">No video found. Add a YOUTUBE_API_KEY to enable one, or{" "}
              <a className="text-clay underline dark:text-clay-light" target="_blank" rel="noreferrer" href={`https://www.youtube.com/results?search_query=${encodeURIComponent(topic.title + " explained")}`}>search YouTube</a>.
            </p>
          )}
        </div>
      </motion.section>

      {/* Creative connection challenge */}
      <motion.section {...fade(2)} className="card relative overflow-hidden border border-forest/30 bg-forest/5 dark:bg-forest/10">
        <p className="eyebrow">Creative connection challenge</p>
        <p className="mt-4 text-sm text-warm-gray">Connect “{topic.title}” with</p>
        <h2 className="mt-1 text-3xl sm:text-5xl">{topic.randomConnection.name}</h2>
        <p className="mt-2 text-sm text-warm-gray"><span className="chip mr-2">{topic.randomConnection.category}</span>{topic.randomConnection.blurb}</p>
        <ul className="mt-6 grid gap-1 text-sm sm:grid-cols-2">
          {["What similarities exist?", "What principles overlap?", "Can one inspire the other?", "Could one solve the other's problem?", "What invention combines both?"].map((q) => (
            <li key={q} className="before:mr-2 before:text-forest before:content-['—']">{q}</li>
          ))}
        </ul>
        <p className="mt-4 text-xs italic text-warm-gray">The point isn't being correct. It's being inventive.</p>
      </motion.section>

      {/* AI questions */}
      {topic.aiQuestions?.length > 0 && (
        <motion.section {...fade(3)} className="card">
          <p className="eyebrow mb-4">Questions to sit with</p>
          <ol className="space-y-4 font-serif text-lg text-ink-800 dark:text-cream">
            {topic.aiQuestions.map((q, i) => <li key={i}>{q}</li>)}
          </ol>
        </motion.section>
      )}

      {children}

      {/* Rabbit hole */}
      {topic.rabbitHole?.length > 0 && (
        <motion.section {...fade(5)} className="card">
          <p className="eyebrow mb-1">Down the rabbit hole</p>
          <h2 className="mb-5 text-2xl">What should I learn next?</h2>
          <ul className="divide-y divide-beige/70 dark:divide-ink-700">
            {topic.rabbitHole.map((r, i) => (
              <li key={i} className="flex flex-wrap items-baseline justify-between gap-2 py-3">
                <div>
                  <a className="font-serif text-lg text-ink-800 hover:text-clay dark:text-cream" target="_blank" rel="noreferrer" href={`https://en.wikipedia.org/wiki/Special:Search?search=${encodeURIComponent(r.title)}`}>{r.title}</a>
                  <p className="text-sm text-warm-gray">{r.reason}</p>
                </div>
                <span className="chip capitalize">{r.level}</span>
              </li>
            ))}
          </ul>
        </motion.section>
      )}
    </div>
  );
}
