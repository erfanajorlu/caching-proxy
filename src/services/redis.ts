import { createClient, type RedisClientType } from 'redis';

const REDIS_URL = process.env.REDIS_URL ?? 'redis://localhost:6379';

const client: RedisClientType = createClient({ url: REDIS_URL });

client.on('error', (err) => {
  console.error('Redis client error:', err);
});

export async function initRedis(): Promise<void> {
  if (client.isOpen) return;
  await client.connect();
  console.log('Connected to Redis');
}

export async function getKey(key: string): Promise<string | null> {
  return client.get(key);
}

export async function setKey(key: string, value: string, ttlSeconds?: number): Promise<void> {
    await client.set(key, value);
}