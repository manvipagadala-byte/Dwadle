export const metadata = { title: "About · Curiosity Engine" };
export default function About() {
  return (
    <article className="max-w-2xl space-y-6 text-lg leading-relaxed">
      <p className="eyebrow">About</p>
      <h1 className="text-5xl">Not productivity. Curiosity.</h1>
      <p>Curiosity Engine isn't a task manager. It exists to grow curiosity, creativity, critical thinking, pattern recognition and interdisciplinary thinking.</p>
      <h2 className="text-2xl">How a day works</h2>
      <p>You get one topic, drawn from over forty fields and never repeated. You read a little, watch a little, then meet a random unrelated thing and try to connect the two. There's no right answer, only interesting ones. Then you write, or speak, a reflection.</p>
      <h2 className="text-2xl">Your data</h2>
      <p>Everything lives in your own MongoDB database. Topics are generated with Google's Gemini, and summaries and images come from Wikipedia.</p>
    </article>
  );
}
