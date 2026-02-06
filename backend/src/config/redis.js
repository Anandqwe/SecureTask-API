/**
 * src/config/redis.js
 * Optional Redis client for caching.
 * Gracefully degrades if Redis is unavailable.
 */

const { createClient } = require('redis');
const config = require('./index');
const logger = require('../utils/logger');

let redisClient = null;

/**
 * Initialize Redis connection (non-blocking).
 * The app works without Redis — caching is a performance enhancement.
 */
const connectRedis = async () => {
  try {
    redisClient = createClient({
      url: config.redisUrl,
      socket: { reconnectStrategy: false }, // Disable auto-reconnection
    });

    redisClient.on('error', (err) => {
      logger.warn(`Redis connection error: ${err.message}. Caching disabled.`);
    });

    redisClient.on('connect', () => {
      logger.info('✅ Redis connected');
    });

    // Try connecting with a timeout
    const connectPromise = redisClient.connect();
    const timeoutPromise = new Promise((_, reject) =>
      setTimeout(() => reject(new Error('Connection timeout')), 2000)
    );

    await Promise.race([connectPromise, timeoutPromise]);
  } catch (error) {
    logger.warn(`Redis unavailable: ${error.message}. Running without cache.`);
    redisClient = null;
  }
};

/**
 * Get value from Redis cache.
 * @param {string} key
 * @returns {string|null}
 */
const getCache = async (key) => {
  if (!redisClient) return null;
  try {
    return await redisClient.get(key);
  } catch {
    return null;
  }
};

/**
 * Set value in Redis cache.
 * @param {string} key
 * @param {string} value
 * @param {number} ttl — Time to live in seconds (default 300 = 5 min)
 */
const setCache = async (key, value, ttl = 300) => {
  if (!redisClient) return;
  try {
    await redisClient.setEx(key, ttl, value);
  } catch {
    // Silently fail — caching is optional
  }
};

/**
 * Delete a key from Redis cache.
 * @param {string} key
 */
const deleteCache = async (key) => {
  if (!redisClient) return;
  try {
    await redisClient.del(key);
  } catch {
    // Silently fail
  }
};

/**
 * Delete all keys matching a pattern.
 * @param {string} pattern — e.g. "tasks:*"
 */
const deleteCachePattern = async (pattern) => {
  if (!redisClient) return;
  try {
    const keys = await redisClient.keys(pattern);
    if (keys.length > 0) {
      await redisClient.del(keys);
    }
  } catch {
    // Silently fail
  }
};

module.exports = {
  connectRedis,
  getCache,
  setCache,
  deleteCache,
  deleteCachePattern,
};
