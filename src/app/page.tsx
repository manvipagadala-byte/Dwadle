import Link from "next/link";

export default function Landing() {
  return (
    <div className="py-10 sm:py-20">
      <p className="eyebrow">A daily museum for your mind</p>
      <h1 className="mt-5 max-w-3xl text-5xl leading-[1.05] sm:text-7xl">
        Learn one fascinating thing every day.
        <span className="mt-2 block italic text-forest dark:text-forest-light">Connect it with something unexpected.</span>
      </h1>
      <p className="mt-8 max-w-xl text-lg leading-relaxed">
        Each morning, one topic from anywhere in human knowledge, paired with one unrelated thing. Your only job is to find the thread between them.
      </p>
      <div className="mt-10 flex flex-wrap gap-3">
        <Link href="/today" className="btn-primary">Open today's topic</Link>
        <Link href="/about" className="btn-outline">How it works</Link>
      </div>
      <div className="mt-20 grid gap-6 sm:grid-cols-3">
        {[
          ["Curiosity", "A new topic every day, never repeated."],
          ["Creativity", "A random connection challenge to stretch your thinking."],
          ["Memory", "A journal you can search and a streak you can keep."],
        ].map(([t, d]) => (
          <div key={t} className="card">
            <h2 className="text-xl">{t}</h2>
            <p className="mt-2 text-sm">{d}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
