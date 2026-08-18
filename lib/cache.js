import { Redis } from '@upstash/redis';

let redisClient = null;
const isConfigured = Boolean(
  (process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN) ||
  (process.env.KV_REST_API_URL && process.env.KV_REST_API_TOKEN)
);

if (isConfigured) {
  try {
    redisClient = new Redis({
      url: process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL,
      token: process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN,
    });
  } catch (err) {
    console.error('[cache] Failed to initialize Upstash Redis:', err.message);
  }
}

// In-memory fallback cache (used when Redis parameters are not set or fail)
const memoryCache = new Map();

export async function getCache(key) {
  if (redisClient) {
    try {
      const data = await redisClient.get(key);
      if (data) {
        // Upstash client parses json automatically if it is set as object
        return typeof data === 'string' ? JSON.parse(data) : data;
      }
    } catch (err) {
      console.warn('[cache] Redis read error for key:', key, '-', err.message);
    }
  }

  const item = memoryCache.get(key);
  if (item) {
    if (Date.now() < item.expiry) {
      return item.value;
    }
    memoryCache.delete(key);
  }
  return null;
}

export async function setCache(key, value, ttlSeconds = 3600) {
  if (redisClient) {
    try {
      await redisClient.set(key, JSON.stringify(value), { ex: ttlSeconds });
      return;
    } catch (err) {
      console.warn('[cache] Redis write error for key:', key, '-', err.message);
    }
  }

  memoryCache.set(key, {
    value,
    expiry: Date.now() + ttlSeconds * 1000,
  });
}

export async function invalidateCache(key) {
  if (redisClient) {
    try {
      await redisClient.del(key);
    } catch (err) {
      console.warn('[cache] Redis delete error for key:', key, '-', err.message);
    }
  }
  memoryCache.delete(key);
}

export async function invalidateAllPublicCache() {
  if (redisClient) {
    try {
      // In Upstash REST client, scan or keys can find keys
      // Since it's free-tier, we can run a simple flushdb or match keys
      const keys = await redisClient.keys('public:*');
      if (keys && keys.length > 0) {
        await redisClient.del(...keys);
      }
    } catch (err) {
      console.warn('[cache] Redis bulk invalidate error:', err.message);
    }
  }
  memoryCache.clear();
}
