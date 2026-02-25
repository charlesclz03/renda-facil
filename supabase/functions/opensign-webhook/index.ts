import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const payload = await req.json()
    console.log('Webhook received:', payload)

    // OpenSign Webhook Payload Structure
    // We check for event type or status
    const eventType = payload.event || payload.type;
    const documentId = payload.objectId || payload.documentId || payload.data?.id;
    const status = payload.status || payload.data?.status;

    if (!documentId) {
      throw new Error('No document ID found in payload')
    }

    // Initialize Supabase Client
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    )

    // Find the contract
    const { data: contract, error: findError } = await supabaseClient
      .from('contracts')
      .select('*')
      .eq('qes_envelope_id', documentId)
      .single()

    if (findError || !contract) {
      console.error('Contract not found for ID:', documentId)
      // Return 200 to acknowledge webhook even if we don't find it (to stop retries if it's junk data)
      return new Response(JSON.stringify({ message: 'Contract not found' }), { status: 200 })
    }

    // Check if completed
    if (eventType === 'document.completed' || status === 'completed') {
      console.log('Document completed. Downloading PDF...')
      
      const apiToken = Deno.env.get('OPENSIGN_API_TOKEN') || 'test.4qmn1JUHnSVK98aLFOsxVn';
      
      // Download PDF
      // Try generic download endpoint
      const downloadResponse = await fetch(`https://sandbox.opensignlabs.com/api/v1/document/${documentId}/download`, {
        headers: {
          'x-api-token': apiToken
        }
      });

      if (!downloadResponse.ok) {
        throw new Error('Failed to download PDF from OpenSign')
      }

      const pdfBlob = await downloadResponse.blob();

      // Upload to Supabase Storage
      const fileName = `signed/${contract.id}_signed.pdf`;
      const { data: uploadData, error: uploadError } = await supabaseClient
        .storage
        .from('contracts')
        .upload(fileName, pdfBlob, {
          contentType: 'application/pdf',
          upsert: true
        })

      if (uploadError) {
        throw new Error(`Failed to upload to storage: ${uploadError.message}`)
      }

      // Get Public URL
      const { data: { publicUrl } } = supabaseClient
        .storage
        .from('contracts')
        .getPublicUrl(fileName)

      // Update Contract
      const { error: updateError } = await supabaseClient
        .from('contracts')
        .update({
          status: 'signed',
          pdf_url: publicUrl,
          signed_at: new Date().toISOString()
        })
        .eq('id', contract.id)

      if (updateError) {
        throw new Error(`Failed to update contract: ${updateError.message}`)
      }

      console.log('Contract updated successfully')
    }

    return new Response(
      JSON.stringify({ success: true }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 200 }
    )

  } catch (error) {
    console.error('Webhook Error:', error)
    return new Response(
      JSON.stringify({ error: error.message }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 400 }
    )
  }
})
