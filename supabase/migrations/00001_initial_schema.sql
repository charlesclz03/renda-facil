-- RendaFacil Initial Schema v1
-- This migration sets up the core tables for users, contracts, and the legal expert system.

-- 1. Create Profiles Table (to extend auth.users)
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT,
  nif TEXT, -- Portuguese Tax ID
  phone TEXT,
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Function to create a profile when a new user signs up
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  INSERT INTO public.profiles (id)
  VALUES (new.id);
  RETURN new;
END;
$$;

-- Trigger to run the function on new user creation
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();

-- Enable RLS for profiles
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
-- Policies for profiles: Users can see/edit their own profile
CREATE POLICY "Users can view their own profile"
  ON public.profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id);

-- 2. Create Legal Clauses Table (The "Expert System" data)
CREATE TABLE public.legal_clauses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  clause_key TEXT NOT NULL UNIQUE, -- e.g., 'RESIDENTIAL_BASE', 'PETS_ALLOWED_V1'
  clause_text TEXT NOT NULL,
  type TEXT NOT NULL, -- 'residential', 'commercial'
  category TEXT NOT NULL, -- 'base', 'duration', 'pets', 'renewal'
  is_mandatory BOOLEAN DEFAULT false,
  description TEXT -- Internal note on what this clause does
);

-- Enable RLS for legal_clauses
ALTER TABLE public.legal_clauses ENABLE ROW LEVEL SECURITY;
-- Policies for legal_clauses: All authenticated users can read. Nobody can write (except service_role).
CREATE POLICY "Allow authenticated users to read clauses"
  ON public.legal_clauses FOR SELECT
  USING (auth.role() = 'authenticated');

-- 3. Create Contracts Table
CREATE TABLE public.contracts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'draft', -- 'draft', 'awaiting_signature', 'active', 'expired'
  contract_type TEXT NOT NULL, -- 'residential', 'commercial'
  property_address TEXT,
  rent_amount NUMERIC(10, 2),
  created_at TIMESTAMPTZ DEFAULT now(),
  signed_at TIMESTAMPTZ,
  
  -- Store the data that generated the contract
  landlord_details JSONB,
  tenant_details JSONB,
  contract_terms JSONB, -- e.g., { duration: 3, allowsPets: true }

  -- QES provider details
  qes_provider TEXT, -- e.g., 'docusign'
  qes_envelope_id TEXT
);

-- Indexes for performance
CREATE INDEX idx_contracts_user_id ON public.contracts(user_id);
CREATE INDEX idx_contracts_created_at ON public.contracts(created_at DESC);
CREATE INDEX idx_contracts_status ON public.contracts(status);

-- Enable RLS for contracts
ALTER TABLE public.contracts ENABLE ROW LEVEL SECURITY;
-- Policies for contracts: Users can manage their own contracts
CREATE POLICY "Users can view their own contracts"
  ON public.contracts FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own contracts"
  ON public.contracts FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own contracts"
  ON public.contracts FOR UPDATE
  USING (auth.uid() = user_id);

-- 4. Create Subscriptions Table (for Stripe)
CREATE TABLE public.subscriptions (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  stripe_customer_id TEXT UNIQUE,
  stripe_subscription_id TEXT UNIQUE,
  status TEXT, -- 'active', 'trialing', 'past_due', 'canceled'
  plan_tier TEXT, -- 'basic', 'profissional', 'agencia'
  current_period_end TIMESTAMPTZ
);

-- Enable RLS for subscriptions
ALTER TABLE public.subscriptions ENABLE ROW LEVEL SECURITY;
-- Policies for subscriptions: Users can see their own subscription
CREATE POLICY "Users can view their own subscription"
  ON public.subscriptions FOR SELECT
  USING (auth.uid() = id);

-- Insert sample legal clauses
-- THIS IS JUST AN EXAMPLE. POPULATE WITH REAL, VETTED LEGAL TEXT.
INSERT INTO public.legal_clauses (clause_key, clause_text, type, category, is_mandatory, description)
VALUES
  ('RES_BASE_V1', 'Este contrato rege-se pelo Novo Regime do Arrendamento Urbano (NRAU)...', 'residential', 'base', true, 'Base legal framework clause'),
  ('COM_BASE_V1', 'Este contrato de arrendamento comercial rege-se pelo... (diferente)', 'commercial', 'base', true, 'Base commercial framework'),
  ('PETS_NOT_ALLOWED_V1', 'Não é permitida a permanência de quaisquer animais de estimação no locado.', 'residential', 'pets', false, 'Standard no pets clause');
