import { createClient } from 'redis';

const client = createClient({
  url: process.env.REDIS_URL || 'redis://localhost:6379',
});

client.connect();

client.on('error', (err) => console.error('Redis Client Error:', err));

// Returns true if allowed, false if rate limited
export async function checkRateLimit(
  userId: string,
  channel: string
): Promise<boolean> {
  const key = `rate_limit:${userId}:${channel}`;
  const now = Date.now();
  const windowMs = 60 * 1000; // 1 minute window
  const maxRequests = 5;       // max 5 notifications per user per channel per minute

  // Sliding window logic
  await client.zRemRangeByScore(key, 0, now - windowMs); // purane entries remove karo
  const count = await client.zCard(key);                  // current window mein kitne hain

  if (count >= maxRequests) {
    return false; // rate limited
  }

  await client.zAdd(key, { score: now, value: `${now}` }); // naya entry add karo
  await client.expire(key, 60);                             // key 60s baad expire

  return true; // allowed
}