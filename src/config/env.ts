/**
 * Environment configuration
 * Single source of truth for required runtime variables with lightweight validation.
 */

export type LogLevel = 'debug' | 'info' | 'warn' | 'error';

function missing(keys: ReadonlyArray<string>): string {
  return (
    `❌ Missing required environment variables: ${keys.join(', ')}\n\n` +
    '📋 Setup Instructions:\n' +
    '1. Copy .env.example to .env.local: cp .env.example .env.local\n' +
    '2. Get your Supabase credentials from: https://supabase.com/dashboard/project/_/settings/api\n' +
    '3. Fill in NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY\n' +
    '4. Restart your dev server: npm run dev\n\n' +
    '📚 For detailed instructions, see: README.md or QUICK_START.md'
  );
}

function validateURL(url: string, name: string): void {
  try {
    const parsed = new URL(url);
    if (!['http:', 'https:'].includes(parsed.protocol)) {
      throw new Error(`${name} must use HTTP or HTTPS protocol`);
    }
  } catch {
    throw new Error(`${name} is not a valid URL: ${url}`);
  }
}

function validateKey(key: string, name: string, minLength: number = 20): void {
  if (key.length < minLength) {
    throw new Error(
      `${name} appears to be invalid (too short). ` +
      'Please check your Supabase dashboard for the correct key.'
    );
  }
}

export const ENV = (() => {
  // Explicitly check each variable because Next.js replaces process.env.VAR at build time.
  // Dynamic access (process.env[key]) does not work on the client side.
  const missingKeys: string[] = [];

  if (!process.env.NEXT_PUBLIC_SUPABASE_URL) missingKeys.push('NEXT_PUBLIC_SUPABASE_URL');
  if (!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) missingKeys.push('NEXT_PUBLIC_SUPABASE_ANON_KEY');

  if (missingKeys.length) {
    // Throw synchronously so issues are visible during development
    throw new Error(missing(missingKeys));
  }

  const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL as string;
  const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY as string;

  // Validate URL format
  if (SUPABASE_URL !== 'your_supabase_project_url') {
    validateURL(SUPABASE_URL, 'NEXT_PUBLIC_SUPABASE_URL');
  }

  // Validate key length
  if (SUPABASE_ANON_KEY !== 'your_supabase_anon_key') {
    validateKey(SUPABASE_ANON_KEY, 'NEXT_PUBLIC_SUPABASE_ANON_KEY', 40);
  }

  // Validate log level
  const LOG_LEVEL = (process.env.NEXT_PUBLIC_LOG_LEVEL || 'info') as LogLevel;
  const validLogLevels: LogLevel[] = ['debug', 'info', 'warn', 'error'];
  if (!validLogLevels.includes(LOG_LEVEL)) {
    console.warn(
      `⚠️  Invalid LOG_LEVEL: ${LOG_LEVEL}. Using 'info' as default. ` +
      `Valid values: ${validLogLevels.join(', ')}`
    );
  }

  // Server-side only variables (optional but validated if present)
  const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (SUPABASE_SERVICE_ROLE_KEY && SUPABASE_SERVICE_ROLE_KEY !== 'your_supabase_service_role_key') {
    validateKey(SUPABASE_SERVICE_ROLE_KEY, 'SUPABASE_SERVICE_ROLE_KEY', 40);
  }

  return {
    SUPABASE_URL,
    SUPABASE_ANON_KEY,
    SUPABASE_SERVICE_ROLE_KEY: SUPABASE_SERVICE_ROLE_KEY || null,
    LOG_LEVEL: validLogLevels.includes(LOG_LEVEL) ? LOG_LEVEL : 'info',
    IS_PRODUCTION: process.env.NODE_ENV === 'production',
    IS_DEVELOPMENT: process.env.NODE_ENV === 'development',
  } as const;
})();
