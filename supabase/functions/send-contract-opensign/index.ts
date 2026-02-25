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
    const { contractId, contract, pdfBase64 } = await req.json()

    if (!contract || !pdfBase64) {
      throw new Error('Contract data and PDF are required')
    }

    // Use the provided Sandbox token or fallback to env var
    // In production, this should ALWAYS be an env var
    const apiToken = Deno.env.get('OPENSIGN_API_TOKEN') || 'test.4qmn1JUHnSVK98aLFOsxVn';

    // 1. Upload PDF to OpenSign
    // We need to convert base64 to a file/blob for FormData
    const pdfBlob = Uint8Array.from(atob(pdfBase64), c => c.charCodeAt(0));
    const formData = new FormData();
    formData.append('file', new Blob([pdfBlob], { type: 'application/pdf' }), 'contrato.pdf');
    formData.append('title', 'Contrato de Arrendamento - Renda Fácil');
    
    // Add signers
    // OpenSign expects signers as a JSON string in the form data
    const signers = [
      {
        email: contract.landlord.email,
        name: contract.landlord.name,
        role: 'Landlord'
      },
      {
        email: contract.tenants[0].email,
        name: contract.tenants[0].name,
        role: 'Tenant'
      }
    ];
    formData.append('signers', JSON.stringify(signers));

    // Upload Document
    console.log('Uploading document to OpenSign...');
    const uploadResponse = await fetch('https://sandbox.opensignlabs.com/api/v1/document', {
      method: 'POST',
      headers: {
        'x-api-token': apiToken
      },
      body: formData
    });

    const uploadData = await uploadResponse.json();

    if (!uploadResponse.ok) {
      console.error('OpenSign Upload Error:', uploadData);
      throw new Error(`OpenSign Upload Failed: ${JSON.stringify(uploadData)}`);
    }

    const documentId = uploadData._id || uploadData.id; // Check API response structure
    console.log('Document uploaded, ID:', documentId);

    // 2. Update Supabase Contract Record
    if (contractId) {
      const supabaseClient = createClient(
        Deno.env.get('SUPABASE_URL') ?? '',
        Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
      )
      
      const { error: updateError } = await supabaseClient
        .from('contracts')
        .update({ 
          qes_envelope_id: documentId,
          status: 'sent',
          qes_provider: 'opensign'
        })
        .eq('id', contractId)

      if (updateError) {
        console.error('Failed to update contract status:', updateError);
        // We don't throw here to avoid failing the whole request if just the DB update fails,
        // but in a real app we might want to handle this better.
      }
    }

    return new Response(
      JSON.stringify({ 
        success: true, 
        documentId: documentId,
        message: 'Contract sent via OpenSign'
      }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200,
      }
    )
  } catch (error) {
    console.error('Function Error:', error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 400,
      }
    )
  }
})
