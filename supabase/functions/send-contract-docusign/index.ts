import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { create, getNumericDate } from "https://deno.land/x/djwt@v2.8/mod.ts"

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

function pemToBinary(pem: string) {
  const base64 = pem
    .replace(/-----BEGIN PRIVATE KEY-----/, '')
    .replace(/-----END PRIVATE KEY-----/, '')
    .replace(/\s/g, '');
  return Uint8Array.from(atob(base64), c => c.charCodeAt(0));
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const { contract, pdfBase64 } = await req.json()

    if (!contract || !pdfBase64) {
      throw new Error('Contract data and PDF are required')
    }

    // 1. Get Access Token via JWT Grant
    const accessToken = await getDocuSignAccessToken();

    // 2. Create Envelope Definition
    const envelopeDefinition = {
      emailSubject: "Por favor assine o seu Contrato de Arrendamento - Renda Fácil",
      documents: [
        {
          documentBase64: pdfBase64,
          name: "Contrato de Arrendamento",
          fileExtension: "pdf",
          documentId: "1"
        }
      ],
      recipients: {
        signers: [
          {
            email: contract.landlord.email,
            name: contract.landlord.name,
            recipientId: "1",
            routingOrder: "1",
            tabs: {
              signHereTabs: [
                {
                  anchorString: "(Senhorio)",
                  anchorYOffset: "-10",
                  anchorUnits: "pixels",
                  anchorXOffset: "20"
                }
              ]
            }
          },
          {
            email: contract.tenants[0].email,
            name: contract.tenants[0].name,
            recipientId: "2",
            routingOrder: "2",
            tabs: {
              signHereTabs: [
                {
                  anchorString: "(Inquilino)",
                  anchorYOffset: "-10",
                  anchorUnits: "pixels",
                  anchorXOffset: "20"
                }
              ]
            }
          }
        ]
      },
      status: "sent"
    };

    // 3. Send Envelope
    const accountId = Deno.env.get('DOCUSIGN_API_ACCOUNT_ID');
    const response = await fetch(`https://demo.docusign.net/restapi/v2.1/accounts/${accountId}/envelopes`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(envelopeDefinition)
    });

    const data = await response.json();

    if (!response.ok) {
      console.error('DocuSign API Error:', data);
      throw new Error(`DocuSign API Error: ${data.errorCode} - ${data.message}`);
    }

    return new Response(
      JSON.stringify({ envelopeId: data.envelopeId, status: data.status }),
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

async function getDocuSignAccessToken() {
  const integrationKey = Deno.env.get('DOCUSIGN_INTEGRATION_KEY');
  const userId = Deno.env.get('DOCUSIGN_USER_ID');
  const rsaKeyPem = Deno.env.get('DOCUSIGN_RSA_PRIVATE_KEY')?.replace(/\\n/g, '\n');
  
  if (!integrationKey || !userId || !rsaKeyPem) {
    // Return mock token if configured for testing
    if (Deno.env.get('MOCK_DOCUSIGN') === 'true') {
      return 'mock_access_token';
    }
    throw new Error('Missing DocuSign configuration');
  }

  try {
    const binaryKey = pemToBinary(rsaKeyPem);
    
    const key = await crypto.subtle.importKey(
      "pkcs8",
      binaryKey,
      {
        name: "RSASSA-PKCS1-v1_5",
        hash: "SHA-256",
      },
      true,
      ["sign"]
    );

    const jwt = await create(
      { alg: "RS256", typ: "JWT" },
      {
        iss: integrationKey,
        sub: userId,
        aud: "account-d.docusign.com",
        iat: getNumericDate(0),
        exp: getNumericDate(60 * 60),
        scope: "signature impersonation"
      },
      key
    );

    const response = await fetch('https://account-d.docusign.com/oauth/token', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body: `grant_type=urn:ietf:params:oauth:grant-type:jwt-bearer&assertion=${jwt}`
    });

    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(`Auth Error: ${data.error_description}`);
    }

    return data.access_token;

  } catch (e) {
    console.error("JWT Signing Error:", e);
    throw new Error(`Failed to generate DocuSign token: ${e.message}`);
  }
}
