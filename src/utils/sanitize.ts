/**
 * Input Sanitization Utilities
 * 
 * Basic sanitization functions to clean user input and prevent XSS attacks.
 * These are lightweight alternatives to DOMPurify for server-side and simple client-side use.
 */

/**
 * Sanitize a general string by removing HTML tags and trimming whitespace
 * @param input - The string to sanitize
 * @returns Sanitized string
 */
export function sanitizeString(input: string): string {
  if (!input || typeof input !== 'string') {
    return '';
  }
  
  // Remove HTML tags
  let sanitized = input.replace(/<[^>]*>/g, '');
  
  // Remove script content
  sanitized = sanitized.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');
  
  // Decode HTML entities (basic ones)
  sanitized = sanitized
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'")
    .replace(/&amp;/g, '&');
  
  // Remove any remaining potentially dangerous characters
  sanitized = sanitized.replace(/[<>]/g, '');
  
  // Trim whitespace
  return sanitized.trim();
}

/**
 * Sanitize email address
 * @param email - Email address to sanitize
 * @returns Sanitized email in lowercase, trimmed
 */
export function sanitizeEmail(email: string): string {
  if (!email || typeof email !== 'string') {
    return '';
  }
  
  // Convert to lowercase and trim
  let sanitized = email.toLowerCase().trim();
  
  // Remove any whitespace
  sanitized = sanitized.replace(/\s/g, '');
  
  // Basic validation pattern - only allow valid email characters
  sanitized = sanitized.replace(/[^a-z0-9@._+-]/g, '');
  
  return sanitized;
}

/**
 * Sanitize Portuguese NIF (Número de Identificação Fiscal)
 * Keeps only digits, removes spaces and other characters
 * @param nif - NIF to sanitize
 * @returns Sanitized NIF (9 digits)
 */
export function sanitizeNIF(nif: string): string {
  if (!nif || typeof nif !== 'string') {
    return '';
  }
  
  // Remove all non-digit characters
  const sanitized = nif.replace(/\D/g, '');
  
  // Ensure it's max 9 digits
  return sanitized.slice(0, 9);
}

/**
 * Sanitize phone number
 * Keeps only digits, spaces, dashes, and plus sign
 * @param phone - Phone number to sanitize
 * @returns Sanitized phone number
 */
export function sanitizePhone(phone: string): string {
  if (!phone || typeof phone !== 'string') {
    return '';
  }
  
  // Allow only valid phone characters: digits, spaces, dashes, plus, and parentheses
  const sanitized = phone.replace(/[^0-9\s\-+()]/g, '');
  
  return sanitized.trim();
}

/**
 * Sanitize Portuguese IBAN
 * Removes spaces and converts to uppercase
 * @param iban - IBAN to sanitize
 * @returns Sanitized IBAN
 */
export function sanitizeIBAN(iban: string): string {
  if (!iban || typeof iban !== 'string') {
    return '';
  }
  
  // Remove spaces and convert to uppercase
  let sanitized = iban.replace(/\s/g, '').toUpperCase();
  
  // Keep only alphanumeric characters
  sanitized = sanitized.replace(/[^A-Z0-9]/g, '');
  
  return sanitized;
}

/**
 * Sanitize numeric input
 * @param input - String representation of a number
 * @param allowDecimals - Whether to allow decimal points (default: true)
 * @returns Sanitized numeric string
 */
export function sanitizeNumeric(input: string, allowDecimals: boolean = true): string {
  if (!input || typeof input !== 'string') {
    return '';
  }
  
  // Remove all non-numeric characters except decimal point and minus sign
  let sanitized = input.replace(/[^0-9.\-]/g, '');
  
  if (!allowDecimals) {
    sanitized = sanitized.replace(/\./g, '');
  } else {
    // Ensure only one decimal point
    const parts = sanitized.split('.');
    if (parts.length > 2) {
      sanitized = parts[0] + '.' + parts.slice(1).join('');
    }
  }
  
  // Ensure only one minus sign at the start
  if (sanitized.includes('-')) {
    const isNegative = sanitized.startsWith('-');
    sanitized = sanitized.replace(/-/g, '');
    if (isNegative) {
      sanitized = '-' + sanitized;
    }
  }
  
  return sanitized;
}

/**
 * Sanitize URL
 * @param url - URL to sanitize
 * @returns Sanitized URL or empty string if invalid
 */
export function sanitizeURL(url: string): string {
  if (!url || typeof url !== 'string') {
    return '';
  }
  
  const sanitized = url.trim();
  
  // Check if it starts with a safe protocol
  const safeProtocols = ['http://', 'https://', 'mailto:', 'tel:'];
  const isSafe = safeProtocols.some(protocol => sanitized.toLowerCase().startsWith(protocol));
  
  if (!isSafe && !sanitized.startsWith('/')) {
    // If no protocol and not a relative path, assume https
    return '';
  }
  
  // Remove javascript: and data: protocols
  if (/^(javascript|data):/i.test(sanitized)) {
    return '';
  }
  
  return sanitized;
}

/**
 * Sanitize filename
 * Removes potentially dangerous characters from filenames
 * @param filename - Filename to sanitize
 * @returns Sanitized filename
 */
export function sanitizeFilename(filename: string): string {
  if (!filename || typeof filename !== 'string') {
    return '';
  }
  
  // Remove path separators and dangerous characters
  let sanitized = filename.replace(/[/\\:*?"<>|]/g, '');
  
  // Remove leading dots (hidden files)
  sanitized = sanitized.replace(/^\.+/, '');
  
  // Limit length
  if (sanitized.length > 255) {
    const ext = sanitized.split('.').pop() || '';
    const nameLength = 255 - ext.length - 1;
    sanitized = sanitized.slice(0, nameLength) + '.' + ext;
  }
  
  return sanitized.trim();
}

/**
 * Sanitize address
 * Allows alphanumeric, spaces, commas, periods, and hyphens
 * @param address - Address to sanitize
 * @returns Sanitized address
 */
export function sanitizeAddress(address: string): string {
  if (!address || typeof address !== 'string') {
    return '';
  }
  
  // Allow letters, numbers, spaces, commas, periods, hyphens, and common address characters
  let sanitized = address.replace(/[^\w\s,.\-ºª°]/g, '');
  
  // Remove multiple spaces
  sanitized = sanitized.replace(/\s+/g, ' ');
  
  return sanitized.trim();
}

/**
 * Escape HTML special characters
 * Use this before displaying user input in HTML
 * @param text - Text to escape
 * @returns HTML-safe text
 */
export function escapeHTML(text: string): string {
  if (!text || typeof text !== 'string') {
    return '';
  }
  
  const htmlEscapes: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#x27;',
    '/': '&#x2F;',
  };
  
  return text.replace(/[&<>"'/]/g, (char) => htmlEscapes[char] || char);
}

