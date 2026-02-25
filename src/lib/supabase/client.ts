/**
 * Supabase Client Configuration
 * 
 * This file initializes the Supabase client for use throughout the application.
 * It uses the public environment variables for client-side operations.
 * 
 * @see README.md for technical architecture details
 */

import { createClient, SupabaseClient } from '@supabase/supabase-js';
import type { Database } from '@/types/database.types';
import { ENV } from '@/config/env';
import { logger } from '@/lib/logger';

/**
 * Supabase client instance
 * This client uses the anonymous key and is safe for client-side use.
 * Row Level Security (RLS) policies will restrict access appropriately.
 */
let supabaseInstance: SupabaseClient<Database> | null = null;

export const getSupabaseClient = (): SupabaseClient<Database> => {
  if (supabaseInstance) {
    return supabaseInstance;
  }

  // ENV validation happens at module init; values are guaranteed here
  supabaseInstance = createClient<Database>(ENV.SUPABASE_URL, ENV.SUPABASE_ANON_KEY, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
      storageKey: 'rendafacil-auth',
      storage: typeof window !== 'undefined' ? window.localStorage : undefined,
    },
  });
  logger.info('Supabase client initialized');
  
  return supabaseInstance;
};

// Export the supabase client - will be initialized on first use
export const supabase = typeof window !== 'undefined' ? getSupabaseClient() : (null as any);
