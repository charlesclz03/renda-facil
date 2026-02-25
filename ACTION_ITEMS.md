# 📝 User Action Items (Pre-Launch)

These items require your input, keys, or specific business decisions.

### 📞 Contact Info
- [ ] **WhatsApp Number:** Update the placeholder `351912345678` in `src/components/WhatsAppWidget.tsx` with your real support number.

### 🔑 API Keys (Set these in your Dashboards)
- [x] **Sentry DSN:** ✅ Configured locally and in Vercel.
- [x] **Resend API Key:** ✅ Added to Supabase Secrets.
- [x] **Marketing Code:** ✅ Created `LANCAMENTO50`.
- [x] **Stripe Price IDs:** ✅ Updated in `PricingPlans.tsx`.
- [ ] **Supabase:** Verify `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` are correct in Vercel.

### ⏰ Cron Jobs (Supabase)
- [ ] **Rent Updates:** Enable `check-rent-updates` extension/function in Supabase (runs daily).
- [ ] **Renewals:** Enable `check-renewals` extension/function in Supabase (runs daily).

### 🚀 Launch & Deployment
- [ ] **Deploy:** Run `vercel --prod` or push to main.
- [ ] **DNS:** Purchase/Map `rendafacil.pt` in Vercel.
