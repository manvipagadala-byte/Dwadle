import mongoose from "mongoose";

interface Cache { conn: typeof mongoose | null; promise: Promise<typeof mongoose> | null }
declare global {
  // eslint-disable-next-line no-var
  var _mongooseCache: Cache | undefined;
}
const cache: Cache = global._mongooseCache ?? { conn: null, promise: null };
global._mongooseCache = cache;

/** Lazy: reads the env at request time, so a missing var gives a readable API error, not an import crash. */
export async function connectDB(): Promise<typeof mongoose> {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is not set. Add it to .env.local (see .env.local.example).");
  if (cache.conn) return cache.conn;
  if (!cache.promise) {
    cache.promise = mongoose.connect(uri, { bufferCommands: false, serverSelectionTimeoutMS: 8000 });
  }
  try {
    cache.conn = await cache.promise;
  } catch (err) {
    cache.promise = null;
    throw new Error(
      "Could not connect to MongoDB. Check the password in MONGODB_URI and that your IP is allowed in Atlas > Network Access. Details: " +
        (err as Error).message
    );
  }
  return cache.conn;
}
