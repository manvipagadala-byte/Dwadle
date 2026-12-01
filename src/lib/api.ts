import { NextResponse } from "next/server";
export const ok = <T,>(data: T, status = 200) => NextResponse.json(data, { status });
export function fail(err: unknown, status = 500) {
  const message = err instanceof Error ? err.message : String(err);
  console.error("[api error]", message);
  return NextResponse.json({ error: message }, { status });
}
