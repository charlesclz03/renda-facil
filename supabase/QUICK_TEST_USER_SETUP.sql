-- ============================================
-- QUICK TEST USER SETUP
-- Run this in Supabase SQL Editor
-- ============================================

-- This script prepares everything for the test user
-- You still need to create the Auth user in the dashboard

-- 1. Create the profile entry first
INSERT INTO public.profiles (
  id,
  full_name,
  role,
  created_at,
  updated_at
)
VALUES (
  '00000000-0000-0000-0000-000000000001'::uuid,
  'Test Landlord',
  'landlord',
  NOW(),
  NOW()
)
ON CONFLICT (id) DO UPDATE SET
  full_name = EXCLUDED.full_name,
  role = EXCLUDED.role,
  updated_at = NOW();

-- 2. Insert sample legal clauses
INSERT INTO public.legal_clauses (clause_key, clause_text, type, category, is_mandatory, description)
VALUES 
  ('RENT_PAYMENT_V1', 'O arrendatário obriga-se a pagar a renda até ao dia {payment_day} de cada mês.', 'residential', 'payment', true, 'Standard rent payment clause'),
  ('DEPOSIT_V1', 'Foi prestada uma caução no valor de {deposit_amount}€.', 'residential', 'deposit', true, 'Security deposit clause'),
  ('DURATION_V1', 'O contrato vigora pelo prazo de {duration_months} meses.', 'residential', 'duration', true, 'Contract duration clause')
ON CONFLICT (clause_key) DO NOTHING;

-- 3. Show success message
SELECT 'Setup complete! Now create Auth user in Dashboard' AS status;

-- ============================================
-- NEXT STEP: Create Auth user in Supabase Dashboard
-- ============================================
-- Go to: https://supabase.com/dashboard/project/mgemkiebtwtcjeywkimu/auth/users
-- Click: "Add user" → "Create new user"
-- Fill in:
--   Email: landlord@rendafacil.com
--   Password: password123
--   User UID: 00000000-0000-0000-0000-000000000001
--   Auto Confirm: ✓ (IMPORTANT - check this box!)
-- ============================================
