import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'
import Stripe from 'https://esm.sh/stripe@13.0.0'
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const stripe = new Stripe(Deno.env.get('STRIPE_SECRET_KEY')!, {
  apiVersion: '2023-10-16',
})

const supabaseUrl = Deno.env.get('SUPABASE_URL')!
const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
const supabase = createClient(supabaseUrl, supabaseServiceKey)

serve(async (req) => {
  const signature = req.headers.get('stripe-signature')!
  const body = await req.text()
  
  let event
  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      Deno.env.get('STRIPE_WEBHOOK_SECRET')!
    )
  } catch (err) {
    console.error(`Webhook signature verification failed: ${err.message}`)
    return new Response(err.message, { status: 400 })
  }

  try {
    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object
        
        // Handle successful payment/subscription
        // You might want to update a 'subscriptions' table or 'users' table here
        // For example:
        if (session.metadata?.userId) {
             await supabase.from('subscriptions').upsert({
                 user_id: session.metadata.userId,
                 stripe_customer_id: session.customer,
                 stripe_subscription_id: session.subscription,
                 status: 'active',
                 tier: session.metadata?.tier || 'pro', // You can pass tier in metadata
                 updated_at: new Date().toISOString()
             })
        }
        break
      }
      
      case 'customer.subscription.updated': {
        const subscription = event.data.object
        // Update subscription status
         await supabase.from('subscriptions').update({
             status: subscription.status,
             updated_at: new Date().toISOString()
         }).eq('stripe_subscription_id', subscription.id)
        break
      }

      case 'customer.subscription.deleted': {
        const subscription = event.data.object
        // Mark subscription as cancelled/expired
         await supabase.from('subscriptions').update({
             status: 'canceled',
             updated_at: new Date().toISOString()
         }).eq('stripe_subscription_id', subscription.id)
        break
      }
    }

    return new Response(JSON.stringify({ received: true }), {
      headers: { 'Content-Type': 'application/json' },
    })
  } catch (error) {
    console.error(`Webhook handler failed: ${error.message}`)
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    )
  }
})
