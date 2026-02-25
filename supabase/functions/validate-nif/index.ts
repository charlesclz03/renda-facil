import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

/**
 * Validates Portuguese NIF (Tax Identification Number)
 * Uses NIF.PT API if available, falls back to checksum validation
 */
serve(async (req) => {
  // Handle CORS preflight
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const { nif } = await req.json()

    if (!nif) {
      return new Response(
        JSON.stringify({ valid: false, error: 'NIF is required' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    // 1. Client-side checksum validation
    const checksumValidation = validateNIFChecksum(nif)
    
    if (!checksumValidation.valid) {
      return new Response(
        JSON.stringify({
          valid: false,
          error: checksumValidation.error,
          checksumOnly: true
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    // 2. Try NIF.PT API if key is available
    const nifApiKey = Deno.env.get('NIF_PT_API_KEY')
    
    if (nifApiKey) {
      try {
        // Use the correct query-param based endpoint provided by user
        const response = await fetch(`http://www.nif.pt/?json=1&q=${nif}&key=${nifApiKey}`, {
          signal: AbortSignal.timeout(5000) // 5 second timeout
        })

        if (response.ok) {
          const data = await response.json()
          
          // Check if result is success and record exists
          if (data.result === 'success' && data.records && data.records[nif]) {
            const record = data.records[nif]
            
            return new Response(
              JSON.stringify({
                valid: true, // API confirmed it's valid
                name: record.title || record.name || null,
                type: getEntityType(nif), // We can still derive type from number, or map 'structure.nature'
                activity: record.activity,
                address: record.address,
                status: record.status, // 'active', etc.
                source: 'api'
              }),
              { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
            )
          }
        }
      } catch (apiError) {
        console.warn('NIF.PT API unavailable/error, falling back to checksum validation:', apiError)
        // Fall through to checksum-only response
      }
    }

    // 3. Fallback: Return checksum validation only
    return new Response(
      JSON.stringify({
        valid: true,
        type: getEntityType(nif),
        checksumOnly: true,
        source: 'checksum'
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )

  } catch (error) {
    console.error('NIF validation error:', error)
    return new Response(
      JSON.stringify({ valid: false, error: 'Internal server error' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  }
})

/**
 * Validates NIF checksum using Portuguese algorithm
 */
function validateNIFChecksum(nif: string): { valid: boolean; error?: string } {
  // Remove spaces and non-digits
  const cleanNif = nif.replace(/\s/g, '').replace(/\D/g, '')

  // Must be exactly 9 digits
  if (!/^\d{9}$/.test(cleanNif)) {
    return { valid: false, error: 'NIF must be exactly 9 digits' }
  }

  // First digit must be valid (1, 2, 3 for individuals; 5, 6, 8, 9 for entities)
  const validFirstDigits = ['1', '2', '3', '5', '6', '8', '9']
  if (!validFirstDigits.includes(cleanNif[0])) {
    return { valid: false, error: 'Invalid NIF format (first digit)' }
  }

  // Calculate checksum
  const checkDigit = parseInt(cleanNif[8])
  const sum = cleanNif.slice(0, 8).split('').reduce((acc, digit, i) => {
    return acc + parseInt(digit) * (9 - i)
  }, 0)

  const remainder = sum % 11
  const expectedCheckDigit = remainder < 2 ? 0 : 11 - remainder

  if (checkDigit !== expectedCheckDigit) {
    return { valid: false, error: 'Invalid NIF checksum' }
  }

  return { valid: true }
}

/**
 * Determines entity type based on first digit
 */
function getEntityType(nif: string): string {
  const firstDigit = nif[0]
  
  switch (firstDigit) {
    case '1':
    case '2':
    case '3':
      return 'individual'
    case '5':
      return 'legal_person'
    case '6':
      return 'public_administration'
    case '8':
      return 'sole_proprietor'
    case '9':
      return 'irregular_collective' // Condomínios, heranças indivisas, etc.
    default:
      return 'unknown'
  }
}
