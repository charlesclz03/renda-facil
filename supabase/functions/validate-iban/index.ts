import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

/**
 * Validates IBAN (International Bank Account Number)
 * Uses openiban.com free API
 */
serve(async (req) => {
  // Handle CORS preflight
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const { iban } = await req.json()

    if (!iban) {
      return new Response(
        JSON.stringify({ valid: false, error: 'IBAN is required' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    // Clean and format IBAN
    const cleanIban = iban.replace(/\s/g, '').toUpperCase()

    // Basic validation
    if (!/^[A-Z]{2}\d{2}[A-Z0-9]+$/.test(cleanIban)) {
      return new Response(
        JSON.stringify({
          valid: false,
          error: 'Invalid IBAN format. Should start with 2 letters, followed by 2 digits',
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    // Check removed to allow openiban to handle all validations
    // Portuguese IBANs must be 25 characters check is now handled by openiban or checksum fallback

    // Call openiban.com API
    try {
      const response = await fetch(
        `https://openiban.com/validate/${cleanIban}?getBIC=true&validateBankCode=true`,
        {
          headers: {
            'Accept': 'application/json',
          },
          signal: AbortSignal.timeout(10000) // 10 second timeout
        }
      )

      if (!response.ok) {
        throw new Error(`openiban API returned ${response.status}`)
      }

      const data = await response.json()

      // openiban returns validation result
      return new Response(
        JSON.stringify({
          valid: data.valid || false,
          iban: cleanIban,
          bankData: data.bankData || null,
          checkResults: data.checkResults || null,
          messages: data.messages || [],
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )

    } catch (apiError) {
      console.error('openiban API error:', apiError)
      
      // Fallback to basic checksum validation
      const isValid = validateIBANChecksum(cleanIban)
      
      return new Response(
        JSON.stringify({
          valid: isValid,
          iban: cleanIban,
          checksumOnly: true,
          error: isValid ? null : 'IBAN checksum validation failed',
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

  } catch (error) {
    console.error('IBAN validation error:', error)
    return new Response(
      JSON.stringify({ valid: false, error: 'Internal server error' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  }
})

/**
 * Validates IBAN checksum using mod-97 algorithm
 */
function validateIBANChecksum(iban: string): boolean {
  // Move first 4 characters to end
  const rearranged = iban.slice(4) + iban.slice(0, 4)
  
  // Replace letters with numbers (A=10, B=11, ..., Z=35)
  const numericString = rearranged
    .split('')
    .map(char => {
      const code = char.charCodeAt(0)
      if (code >= 65 && code <= 90) { // A-Z
        return (code - 55).toString()
      }
      return char
    })
    .join('')

  // Calculate mod 97
  let remainder = 0
  for (let i = 0; i < numericString.length; i++) {
    remainder = (remainder * 10 + parseInt(numericString[i])) % 97
  }

  return remainder === 1
}
