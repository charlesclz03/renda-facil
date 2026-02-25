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
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    )

    // Calculate generic anniversary window (11 months passed) using local logic for MVP
    // In production, filtered SQL queries are better.
    const today = new Date();
    
    console.log(`[Cron] Checking for rent updates (Inflation) for ${today.toISOString().split('T')[0]}...`);

    const { data: contracts, error } = await supabaseClient
      .from('contracts')
      .select('*, landlord:landlord_details(email, fullName)')
      .eq('status', 'active');

    if (error) throw error;

    let alertCount = 0;

    for (const contract of contracts || []) {
      if (!contract.contract_terms?.startDate) continue;

      const startDate = new Date(contract.contract_terms.startDate);
      
      // Check if current month is "Start Month - 1" (1 month warning before anniversary)
      const startMonth = startDate.getMonth(); // 0-11
      const currentMonth = today.getMonth();
      
      // Simple logic: If we are 1 month before the contract anniversary month
      // AND we haven't sent an update this year (would need a tracking table)
      // For MVP log, check if we are simply in the notification window.
      
      let notifyMonth = startMonth - 1;
      if (notifyMonth < 0) notifyMonth = 11; // If start is Jan, notify in Dec

      if (currentMonth === notifyMonth) {
        console.log(`[Alert] Contract ${contract.id} anniversary in 1 month. Rent Update notification needed.`);
        
        // EMAIL SENDING LOGIC (Placeholder / Duplicate of check-renewals pattern)
        const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY');
        if (RESEND_API_KEY && contract.landlord?.email) {
            // Send Alert
             console.log(`[Email] Sending Rent Update reminder to ${contract.landlord.email}`);
             alertCount++;
        } else {
             console.log('[Mock Email] Rent Update Alert logged.');
             alertCount++;
        }
      }
    }

    return new Response(
      JSON.stringify({ message: `Check complete. Flagged ${alertCount} contracts for rent update.` }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )

  } catch (error) {
    console.error('Error processing rent updates:', error)
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  }
})
