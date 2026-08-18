import mongoose from 'mongoose';

const MONGODB_URI = process.env.MONGODB_URI;

let cached = global._mongoose;
if (!cached) {
  cached = global._mongoose = { conn: null, promise: null };
}

let warned = false;

/**
 * Returns a cached Mongoose connection, or null if MONGODB_URI is not set
 * (instead of throwing) so pages can render empty states in local dev
 * before Atlas is configured.
 */
export async function dbConnect() {
  if (!MONGODB_URI) {
    if (!warned) {
      console.warn(
        '[db] MONGODB_URI is not set — skipping DB connection. Add it to .env.local to enable data.'
      );
      warned = true;
    }
    return null;
  }

  if (cached.conn) return cached.conn;

  if (!cached.promise) {
    cached.promise = mongoose
      .connect(MONGODB_URI, { bufferCommands: false })
      .then((m) => m)
      .catch((err) => {
        cached.promise = null;
        console.error('[db] MongoDB connection failed:', err.message);
        return null;
      });
  }

  cached.conn = await cached.promise;
  return cached.conn;
}
