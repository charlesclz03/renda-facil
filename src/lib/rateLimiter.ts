/**
 * In-Memory Rate Limiter
 * 
 * Simple rate limiting implementation for small-scale applications (up to 250 users).
 * Uses in-memory Map storage with automatic cleanup.
 * 
 * NOTE: This will be migrated to Redis (Upstash) after reaching 25 real users
 * for better performance and distributed rate limiting across multiple instances.
 */

import { logger } from './logger';

interface RateLimitEntry {
  count: number;
  resetTime: number;
}

interface RateLimitConfig {
  maxRequests: number;
  windowMs: number;
}

class RateLimiter {
  private storage = new Map<string, RateLimitEntry>();
  private cleanupInterval: NodeJS.Timeout | null = null;

  constructor() {
    // Run cleanup every 5 minutes to remove expired entries
    this.startCleanup();
  }

  private startCleanup() {
    if (typeof window === 'undefined') {
      // Only run cleanup on server-side
      this.cleanupInterval = setInterval(() => {
        this.cleanup();
      }, 5 * 60 * 1000); // 5 minutes
    }
  }

  private cleanup() {
    const now = Date.now();
    let removed = 0;

    for (const [key, entry] of this.storage.entries()) {
      if (entry.resetTime < now) {
        this.storage.delete(key);
        removed++;
      }
    }

    if (removed > 0) {
      logger.debug(`Rate limiter cleanup: removed ${removed} expired entries`);
    }
  }

  /**
   * Check if a request should be rate limited
   * @param key - Unique identifier (IP address, user ID, etc.)
   * @param config - Rate limit configuration
   * @returns Object with allowed status and remaining requests
   */
  check(
    key: string,
    config: RateLimitConfig
  ): { allowed: boolean; remaining: number; resetTime: number } {
    const now = Date.now();
    const entry = this.storage.get(key);

    // No entry or expired entry - allow and create new
    if (!entry || entry.resetTime < now) {
      const resetTime = now + config.windowMs;
      this.storage.set(key, {
        count: 1,
        resetTime,
      });

      return {
        allowed: true,
        remaining: config.maxRequests - 1,
        resetTime,
      };
    }

    // Entry exists and not expired
    if (entry.count >= config.maxRequests) {
      // Rate limit exceeded
      return {
        allowed: false,
        remaining: 0,
        resetTime: entry.resetTime,
      };
    }

    // Increment count
    entry.count++;
    this.storage.set(key, entry);

    return {
      allowed: true,
      remaining: config.maxRequests - entry.count,
      resetTime: entry.resetTime,
    };
  }

  /**
   * Reset rate limit for a specific key
   * @param key - Unique identifier to reset
   */
  reset(key: string): void {
    this.storage.delete(key);
  }

  /**
   * Get current stats for a key
   * @param key - Unique identifier
   */
  getStats(key: string): { count: number; resetTime: number } | null {
    const entry = this.storage.get(key);
    if (!entry || entry.resetTime < Date.now()) {
      return null;
    }
    return { count: entry.count, resetTime: entry.resetTime };
  }

  /**
   * Clear all rate limit data (use with caution)
   */
  clear(): void {
    this.storage.clear();
    logger.warn('Rate limiter: all data cleared');
  }

  /**
   * Stop the cleanup interval (for testing or shutdown)
   */
  stopCleanup(): void {
    if (this.cleanupInterval) {
      clearInterval(this.cleanupInterval);
      this.cleanupInterval = null;
    }
  }
}

// Singleton instance
const rateLimiterInstance = new RateLimiter();

/**
 * Predefined rate limit configurations for common use cases
 */
export const RATE_LIMITS = {
  // 5 login attempts per 15 minutes per IP
  LOGIN: {
    maxRequests: 5,
    windowMs: 15 * 60 * 1000, // 15 minutes
  },
  // 3 registration attempts per hour per IP
  REGISTER: {
    maxRequests: 3,
    windowMs: 60 * 60 * 1000, // 1 hour
  },
  // 10 contract creations per hour per user
  CONTRACT_CREATE: {
    maxRequests: 10,
    windowMs: 60 * 60 * 1000, // 1 hour
  },
  // 50 API calls per minute per user (general)
  API_GENERAL: {
    maxRequests: 50,
    windowMs: 60 * 1000, // 1 minute
  },
  // 5 password reset requests per hour per IP
  PASSWORD_RESET: {
    maxRequests: 5,
    windowMs: 60 * 60 * 1000, // 1 hour
  },
} as const;

/**
 * Check rate limit for a request
 * @param key - Unique identifier (IP, user ID, etc.)
 * @param config - Rate limit configuration
 * @returns Result object with allowed status
 */
export function checkRateLimit(
  key: string,
  config: RateLimitConfig
): { allowed: boolean; remaining: number; resetTime: number } {
  return rateLimiterInstance.check(key, config);
}

/**
 * Reset rate limit for a key
 * @param key - Unique identifier to reset
 */
export function resetRateLimit(key: string): void {
  rateLimiterInstance.reset(key);
}

/**
 * Get rate limit stats for a key
 * @param key - Unique identifier
 */
export function getRateLimitStats(key: string): { count: number; resetTime: number } | null {
  return rateLimiterInstance.getStats(key);
}

/**
 * Helper to extract client IP from Next.js request
 * @param headers - Request headers
 * @returns IP address or 'unknown'
 */
export function getClientIP(headers: Headers): string {
  // Try various headers that might contain the real IP
  const forwardedFor = headers.get('x-forwarded-for');
  if (forwardedFor) {
    // x-forwarded-for can be a comma-separated list
    return forwardedFor.split(',')[0]?.trim() || 'unknown';
  }

  const realIP = headers.get('x-real-ip');
  if (realIP) {
    return realIP.trim();
  }

  // Vercel-specific header
  const vercelIP = headers.get('x-vercel-forwarded-for');
  if (vercelIP) {
    return vercelIP.split(',')[0]?.trim() || 'unknown';
  }

  return 'unknown';
}

/**
 * Middleware wrapper for rate limiting API routes
 * 
 * @example
 * ```typescript
 * export async function POST(request: NextRequest) {
 *   const rateLimitResult = await withRateLimit(request, RATE_LIMITS.LOGIN);
 *   if (!rateLimitResult.allowed) {
 *     return new NextResponse('Too many requests', { status: 429 });
 *   }
 *   // ... rest of handler
 * }
 * ```
 */
export function withRateLimit(
  request: Request,
  config: RateLimitConfig,
  identifier?: string
): { allowed: boolean; remaining: number; resetTime: number } {
  const headers = request.headers;
  const ip = identifier || getClientIP(headers);
  const key = `${request.url}:${ip}`;

  const result = checkRateLimit(key, config);

  if (!result.allowed) {
    logger.warn(`Rate limit exceeded for ${request.url} from IP ${ip}`);
  }

  return result;
}

/**
 * Create rate limit response with appropriate headers
 * @param resetTime - When the rate limit resets (timestamp in ms)
 */
export function createRateLimitResponse(resetTime: number): Response {
  const retryAfter = Math.ceil((resetTime - Date.now()) / 1000);

  return new Response(
    JSON.stringify({
      error: 'Too many requests',
      message: 'You have exceeded the rate limit. Please try again later.',
      retryAfter,
    }),
    {
      status: 429,
      headers: {
        'Content-Type': 'application/json',
        'Retry-After': retryAfter.toString(),
        'X-RateLimit-Reset': new Date(resetTime).toISOString(),
      },
    }
  );
}

// Export the singleton for advanced use cases
export default rateLimiterInstance;

