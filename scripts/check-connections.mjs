// Usage: npm run dev (in one terminal), then `npm run check` in another.
const base = process.env.APP_URL || "http://localhost:3000";
const res = await fetch(base + "/api/health").catch((e) => { console.error("App not reachable at", base, "-", e.message); process.exit(1); });
const data = await res.json();
console.log("Environment variables set:", data.env);
for (const [name, c] of Object.entries(data.checks)) console.log(`${c.status === "ok" ? "✅" : "❌"} ${name}: ${c.detail}`);
process.exit(data.healthy ? 0 : 1);
