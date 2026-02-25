import type { LogLevel } from '@/config/env';
import { ENV } from '@/config/env';

// Simple level-checked logger; defaults to 'info'.
const LEVEL_ORDER: Record<LogLevel, number> = {
  debug: 10,
  info: 20,
  warn: 30,
  error: 40,
};

function shouldLog(level: LogLevel): boolean {
  return LEVEL_ORDER[level] >= LEVEL_ORDER[ENV.LOG_LEVEL];
}

function format(level: LogLevel, message: unknown, ...args: unknown[]) {
  const ts = new Date().toISOString();
  return [`[RendaFacil][${level.toUpperCase()}][${ts}]`, message, ...args];
}

export const logger = {
  debug: (message: unknown, ...args: unknown[]) => {
    if (shouldLog('debug')) console.debug(...format('debug', message, ...args));
  },
  info: (message: unknown, ...args: unknown[]) => {
    if (shouldLog('info')) console.info(...format('info', message, ...args));
  },
  warn: (message: unknown, ...args: unknown[]) => {
    if (shouldLog('warn')) console.warn(...format('warn', message, ...args));
  },
  error: (message: unknown, ...args: unknown[]) => {
    if (shouldLog('error')) console.error(...format('error', message, ...args));
  },
} as const;
