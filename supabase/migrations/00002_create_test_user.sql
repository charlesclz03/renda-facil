-- Create Test User Migration
-- This creates a test landlord user for development

-- Note: Supabase Auth users must be created through the Auth API or Dashboard
-- This migration creates the profile entry that will be linked when the user signs up

-- First, let's make sure we have the necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create a function to safely insert test data
CREATE OR REPLACE FUNCTION create_test_user_profile()
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  test_user_id uuid;
BEGIN
  -- Generate a deterministic UUID for the test user
  -- This will be the same UUID every time, making it predictable
  test_user_id := '00000000-0000-0000-0000-000000000001'::uuid;
  
  -- Insert or update the profile (upsert)
  INSERT INTO public.profiles (
    id,
    full_name,
    role,
    created_at,
    updated_at
  )
  VALUES (
    test_user_id,
    'Test Landlord',
    'landlord',
    NOW(),
    NOW()
  )
  ON CONFLICT (id) 
  DO UPDATE SET
    full_name = EXCLUDED.full_name,
    role = EXCLUDED.role,
    updated_at = NOW();
  
  RAISE NOTICE 'Test user profile created/updated with ID: %', test_user_id;
  RAISE NOTICE 'To complete setup, create user in Supabase Dashboard:';
  RAISE NOTICE 'Email: landlord@rendafacil.com';
  RAISE NOTICE 'Password: password123';
  RAISE NOTICE 'Make sure to use the same UUID: %', test_user_id;
END;
$$;

-- Execute the function
SELECT create_test_user_profile();

-- Create some sample legal clauses for testing
INSERT INTO public.legal_clauses (clause_key, clause_text, type, category, is_mandatory, description)
VALUES 
  (
    'RENT_PAYMENT_V1',
    'O arrendatário obriga-se a pagar a renda até ao dia {payment_day} de cada mês, por transferência bancária para o IBAN indicado.',
    'residential',
    'payment',
    true,
    'Standard rent payment clause'
  ),
  (
    'DEPOSIT_V1',
    'Foi prestada uma caução no valor de {deposit_amount}€, a qual será devolvida no termo do contrato, deduzidas eventuais dívidas ou danos no imóvel.',
    'residential',
    'deposit',
    true,
    'Security deposit clause'
  ),
  (
    'DURATION_V1',
    'O presente contrato vigora pelo prazo de {duration_months} meses, com início em {start_date}.',
    'residential',
    'duration',
    true,
    'Contract duration clause'
  ),
  (
    'MAINTENANCE_V1',
    'O arrendatário compromete-se a manter o imóvel em bom estado de conservação, realizando as reparações necessárias decorrentes do uso normal.',
    'residential',
    'maintenance',
    true,
    'Property maintenance clause'
  ),
  (
    'SUBLETTING_V1',
    'É expressamente proibido o subarrendamento total ou parcial do imóvel sem autorização prévia e por escrito do senhorio.',
    'residential',
    'restrictions',
    false,
    'Subletting restriction clause'
  ),
  (
    'EARLY_TERMINATION_V1',
    'Qualquer das partes pode denunciar o contrato com uma antecedência mínima de {notice_days} dias, mediante comunicação por escrito.',
    'residential',
    'termination',
    false,
    'Early termination clause'
  )
ON CONFLICT (clause_key) DO NOTHING;

-- Add helpful comments
COMMENT ON FUNCTION create_test_user_profile IS 'Creates a test user profile for development. The actual Auth user must be created in Supabase Dashboard.';

-- Instructions for manual user creation in Supabase Dashboard
DO $$
BEGIN
  RAISE NOTICE '';
  RAISE NOTICE '========================================';
  RAISE NOTICE 'TEST USER SETUP INSTRUCTIONS';
  RAISE NOTICE '========================================';
  RAISE NOTICE '';
  RAISE NOTICE '1. Go to: https://supabase.com/dashboard/project/mgemkiebtwtcjeywkimu/auth/users';
  RAISE NOTICE '2. Click "Add user" → "Create new user"';
  RAISE NOTICE '3. Enter:';
  RAISE NOTICE '   - Email: landlord@rendafacil.com';
  RAISE NOTICE '   - Password: password123';
  RAISE NOTICE '   - User UID: 00000000-0000-0000-0000-000000000001';
  RAISE NOTICE '   - Auto Confirm User: ✓ (checked)';
  RAISE NOTICE '4. Click "Create user"';
  RAISE NOTICE '';
  RAISE NOTICE 'Profile entry has been created and will link automatically!';
  RAISE NOTICE '========================================';
END $$;
