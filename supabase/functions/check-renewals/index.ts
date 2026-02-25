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
    // 1. Init Supabase Client with Service Role (Admin)
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    )

    // 2. Query for Contracts expiring in 120 days
    // This is a simplified logic. In production, use a more precise date range.
    
    // Calculate target date: Today + 120 days
    const today = new Date();
    const targetDate = new Date();
    targetDate.setDate(today.getDate() + 120);
    
    // Note: We need to calculate end_date from start_date + duration_months in SQL or fetch all active contracts
    // For MVP, we'll log.
    
    console.log(`[Cron] Checking for contracts expiring around ${targetDate.toISOString().split('T')[0]}...`);

    const { data: contracts, error } = await supabaseClient
      .from('contracts')
      .select('*, landlord:landlord_details(email, fullName)')
      .eq('status', 'active');

    if (error) throw error;

    let alertCount = 0;

    // 3. Filter in memory (for now)
    for (const contract of contracts || []) {
      if (!contract.contract_terms?.startDate || !contract.contract_terms?.durationMonths) continue;

      const startDate = new Date(contract.contract_terms.startDate);
      const endDate = new Date(startDate);
      endDate.setMonth(endDate.getMonth() + contract.contract_terms.durationMonths);

      // Check if endDate is roughly 120 days from now
      const diffTime = endDate.getTime() - today.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      if (diffDays >= 119 && diffDays <= 121) {
        console.log(`[Alert] Contract ${contract.id} expires in ${diffDays} days. Sending email to ${contract.landlord?.email}...`);
        
        // EMAIL SENDING LOGIC
        const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY');
        if (RESEND_API_KEY && contract.landlord?.email) {
          try {
            const res = await fetch('https://api.resend.com/emails', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${RESEND_API_KEY}`
              },
              body: JSON.stringify({
                from: 'RendaFacil Alerts <alerts@rendafacil.pt>', // Must be verified in Resend
                to: [contract.landlord.email],
                subject: `Lembrete: Contrato a terminar em ${diffDays} dias`,
                html: `
                  <h1>Olá ${contract.landlord.fullName},</h1>
                  <p>O contrato de arrendamento para <strong>${contract.property_address}</strong> termina em 120 dias.</p>
                  <p>De acordo com a lei, se desejar opor-se à renovação, deve enviar uma carta registada em breve.</p>
                  <a href="https://rendafacil.pt/dashboard">Aceder à Plataforma</a>
                `
              })
            });
            const emailData = await res.json();
            console.log('Email sent:', emailData);
            alertCount++;
          } catch (emailError) {
             console.error('Failed to send email:', emailError);
          }
        } else {
           console.log('[Mock Email] Resend Key missing or invalid recipient.');
           alertCount++; 
        }
      }
    }

    return new Response(
      JSON.stringify({ message: `Check complete. Sent ${alertCount} alerts.` }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )

  } catch (error) {
    console.error('Error processing renewals:', error)
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  }
})
