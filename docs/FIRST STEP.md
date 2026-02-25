---
updated: 2025-11-21
summary: Implemented PDF generation, expanded wizard forms, fixed build errors, updated Supabase types, and completed final build.
---
# **RendaFacil: All-in-One Project Setup Files**

This document contains the complete starter content for the essential configuration, database, and type-safety files for your RendaFacil project.

## **1\. Environment Variables Template (.env.example)**

**(Copy this content into a new file named .env.example in your project's root folder)**

\# \-----------------------------------------------------------------------------  
\# RendaFacil Environment Variables Template  
\#  
\# Create a copy of this file named .env.local for development  
\# DO NOT commit .env.local to Git.  
\# \-----------------------------------------------------------------------------

\# Supabase  
\# Get these from your Supabase project settings  
NEXT\_PUBLIC\_SUPABASE\_URL=""  
NEXT\_PUBLIC\_SUPABASE\_ANON\_KEY=""  
SUPABASE\_SERVICE\_ROLE\_KEY=""

\# Stripe  
\# Get these from your Stripe dashboard  
NEXT\_PUBLIC\_STRIPE\_PUBLISHABLE\_KEY=""  
STRIPE\_SECRET\_KEY=""  
STRIPE\_WEBHOOK\_SECRET=""

\# QES Provider (e.g., DocuSign)  
\# Get these from your DocuSign eSignature Admin settings  
DOCUSIGN\_ACCOUNT\_ID=""  
DOCUSIGN\_INTEGRATION\_KEY=""  
DOCUSIGN\_USER\_ID=""  
\# Add any other keys required by your chosen DocuSign auth flow (e.g., private key path)

\# Validation APIs (Example)  
\# Add keys for any third-party NIF/IBAN validation services  
NIF\_VALIDATION\_API\_KEY=""

## **2\. Git Ignore (.gitignore)**

**(Copy this content into a new file named .gitignore in your project's root folder)**

\# Local environment variables  
.env.local

\# Node.js dependencies  
node\_modules/

\# Next.js build output  
.next/  
out/

\# Vercel  
.vercel/

\# TypeScript  
\*.tsbuildinfo

\# Operating System files  
.DS\_Store  
\*.swp

\# Supabase local development  
supabase/.branches  
supabase/.temp

## **3\. TypeScript Configuration (tsconfig.json)**

**(Copy this content into a new file named tsconfig.json in your project's root folder)**

{  
  "compilerOptions": {  
    "target": "es5",  
    "lib": \["dom", "dom.iterable", "esnext"\],  
    "allowJs": true,  
    "skipLibCheck": true,  
    "strict": true,  
    "forceConsistentCasingInFileNames": true,  
    "noEmit": true,  
    "esModuleInterop": true,  
    "module": "esnext",  
    "moduleResolution": "node",  
    "resolveJsonModule": true,  
    "isolatedModules": true,  
    "jsx": "preserve",  
    "incremental": true,  
    "baseUrl": ".",  
    "paths": {  
      "@/components/\*": \["src/components/\*"\],  
      "@/lib/\*": \["src/lib/\*"\],  
      "@/hooks/\*": \["src/hooks/\*"\],  
      "@/styles/\*": \["src/styles/\*"\],  
      "@/types/\*": \["src/types/\*"\],  
      "@/app/\*": \["src/app/\*"\]  
    },  
    "plugins": \[  
      {  
        "name": "next"  
      }  
    \]  
  },  
  "include": \[  
    "next-env.d.ts",  
    "\*\*/\*.ts",  
    "\*\*/\*.tsx",  
    ".next/types/\*\*/\*.ts"  
  \],  
  "exclude": \["node\_modules"\]  
}

## **4\. Initial Database Schema (supabase/migrations/00001\_initial\_schema.sql)**

**(Create a supabase folder, then a migrations folder inside it. Copy this content into a new file named 00001\_initial\_schema.sql inside that folder)**

\-- RendaFacil Initial Schema v1  
\-- This migration sets up the core tables for users, contracts, and the legal expert system.

\-- 1\. Create Profiles Table (to extend auth.users)  
CREATE TABLE public.profiles (  
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,  
  full\_name TEXT,  
  nif TEXT, \-- Portuguese Tax ID  
  phone TEXT,  
  updated\_at TIMESTAMPTZ DEFAULT now()  
);

\-- Function to create a profile when a new user signs up  
CREATE OR REPLACE FUNCTION public.handle\_new\_user()  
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

\-- Trigger to run the function on new user creation  
CREATE TRIGGER on\_auth\_user\_created  
  AFTER INSERT ON auth.users  
  FOR EACH ROW EXECUTE PROCEDURE public.handle\_new\_user();

\-- Enable RLS for profiles  
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;  
\-- Policies for profiles: Users can see/edit their own profile  
CREATE POLICY "Users can view their own profile"  
  ON public.profiles FOR SELECT  
  USING (auth.uid() \= id);

CREATE POLICY "Users can update their own profile"  
  ON public.profiles FOR UPDATE  
  USING (auth.uid() \= id);

\-- 2\. Create Legal Clauses Table (The "Expert System" data)  
CREATE TABLE public.legal\_clauses (  
  id UUID PRIMARY KEY DEFAULT gen\_random\_uuid(),  
  clause\_key TEXT NOT NULL UNIQUE, \-- e.g., 'RESIDENTIAL\_BASE', 'PETS\_ALLOWED\_V1'  
  clause\_text TEXT NOT NULL,  
  type TEXT NOT NULL, \-- 'residential', 'commercial'  
  category TEXT NOT NULL, \-- 'base', 'duration', 'pets', 'renewal'  
  is\_mandatory BOOLEAN DEFAULT false,  
  description TEXT \-- Internal note on what this clause does  
);

\-- Enable RLS for legal\_clauses  
ALTER TABLE public.legal\_clauses ENABLE ROW LEVEL SECURITY;  
\-- Policies for legal\_clauses: All authenticated users can read. Nobody can write (except service\_role).  
CREATE POLICY "Allow authenticated users to read clauses"  
  ON public.legal\_clauses FOR SELECT  
  USING (auth.role() \= 'authenticated');

\-- 3\. Create Contracts Table  
CREATE TABLE public.contracts (  
  id UUID PRIMARY KEY DEFAULT gen\_random\_uuid(),  
  user\_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,  
  status TEXT NOT NULL DEFAULT 'draft', \-- 'draft', 'awaiting\_signature', 'active', 'expired'  
  contract\_type TEXT NOT NULL, \-- 'residential', 'commercial'  
  property\_address TEXT,  
  rent\_amount NUMERIC(10, 2),  
  created\_at TIMESTAMPTZ DEFAULT now(),  
  signed\_at TIMESTAMPTZ,  
    
  \-- Store the data that generated the contract  
  landlord\_details JSONB,  
  tenant\_details JSONB,  
  contract\_terms JSONB, \-- e.g., { duration: 3, allowsPets: true }

  \-- QES provider details  
  qes\_provider TEXT, \-- e.g., 'docusign'  
  qes\_envelope\_id TEXT  
);

\-- Enable RLS for contracts  
ALTER TABLE public.contracts ENABLE ROW LEVEL SECURITY;  
\-- Policies for contracts: Users can manage their own contracts  
CREATE POLICY "Users can view their own contracts"  
  ON public.contracts FOR SELECT  
  USING (auth.uid() \= user\_id);

CREATE POLICY "Users can create their own contracts"  
  ON public.contracts FOR INSERT  
  WITH CHECK (auth.uid() \= user\_id);

CREATE POLICY "Users can update their own contracts"  
  ON public.contracts FOR UPDATE  
  USING (auth.uid() \= user\_id);

\-- 4\. Create Subscriptions Table (for Stripe)  
CREATE TABLE public.subscriptions (  
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,  
  stripe\_customer\_id TEXT UNIQUE,  
  stripe\_subscription\_id TEXT UNIQUE,  
  status TEXT, \-- 'active', 'trialing', 'past\_due', 'canceled'  
  plan\_tier TEXT, \-- 'basic', 'profissional', 'agencia'  
  current\_period\_end TIMESTAMPTZ  
);

\-- Enable RLS for subscriptions  
ALTER TABLE public.subscriptions ENABLE ROW LEVEL SECURITY;  
\-- Policies for subscriptions: Users can see their own subscription  
CREATE POLICY "Users can view their own subscription"  
  ON public.subscriptions FOR SELECT  
  USING (auth.uid() \= id);

\-- Insert public data (clauses)  
\-- THIS IS JUST AN EXAMPLE. POPULATE WITH REAL, VETTED LEGAL TEXT.  
INSERT INTO public.legal\_clauses (clause\_key, clause\_text, type, category, is\_mandatory, description)  
VALUES  
  ('RES\_BASE\_V1', 'Este contrato rege-se pelo Novo Regime do Arrendamento Urbano (NRAU)...', 'residential', 'base', true, 'Base legal framework clause'),  
  ('COM\_BASE\_V1', 'Este contrato de arrendamento comercial rege-se pelo... (diferente)', 'commercial', 'base', true, 'Base commercial framework'),  
  ('PETS\_NOT\_ALLOWED\_V1', 'Não é permitida a permanência de quaisquer animais de estimação no locado.', 'residential', 'pets', false, 'Standard no pets clause');

## **5\. Generated Database Types (src/types/database.types.ts)**

**(This file will be auto-generated. Create an empty file at src/types/database.types.ts for now. You will run the command below to populate it.)**

// This file is auto-generated by the Supabase CLI.  
// Do not edit this file manually.  
//  
// To update this file, run the following command in your terminal:  
// npx supabase gen types typescript \--project-id \[YOUR\_PROJECT\_ID\] \--schema public \> src/types/database.types.ts  
//  
// (Replace \[YOUR\_PROJECT\_ID\] with your actual Supabase project ID)

export type Json \=  
  | string  
  | number  
  | boolean  
  | null  
  | { \[key: string\]: Json | undefined }  
  | Json\[\]

export interface Database {  
  // ... This will be filled by the Supabase CLI  
}

## **6\. Custom API Types (src/types/api.types.ts)**

**(Create a new file at src/types/api.types.ts and paste this content. This defines the "contracts" for your own API functions.)**

// These types define the expected Request & Response shapes for  
// your Supabase Edge Functions (your internal API).

// \--- NIF Validation \---  
// POST /api/validate-nif  
export interface ValidateNifRequest {  
  nif: string;  
}

export interface ValidateNifResponse {  
  isValid: boolean;  
  name?: string;  
  error?: string;  
}

// \--- IBAN Validation \---  
// POST /api/validate-iban  
export interface ValidateIbanRequest {  
  iban: string;  
}

export interface ValidateIbanResponse {  
  isValid: boolean;  
  bankName?: string;  
  error?: string;  
}

// \--- Contract Generation (Expert System) \---  
// POST /api/generate-contract  
export interface GenerateContractRequest {  
  contractType: 'residential' | 'commercial';  
  landlord: { name: string; nif: string; address: string };  
  tenants: { name: string; nif: string; address: string }\[\];  
  property: { address: string; /\* ...other property details... \*/ };  
  terms: {  
    rentAmount: number;  
    durationYears: number;  
    startDate: string; // ISO 8601  
    allowsPets: boolean;  
    // ... other quiz answers  
  };  
}

export interface GenerateContractResponse {  
  contractId: string; // The ID of the new 'draft' contract  
  unsignedPdfUrl: string; // A temporary URL to the generated PDF for review  
  error?: string;  
}

// \--- QES Signing \---  
// POST /api/start-signing  
export interface StartSigningRequest {  
  contractId: string; // The contract to send for signing  
}

export interface StartSigningResponse {  
  qesEnvelopeId: string; // The ID from DocuSign  
  status: 'sent';  
  error?: string;  
}

## **7\. Developer Guidelines (CONTRIBUTING.md)**

**(Copy this content into a new file named CONTRIBUTING.md in your project's root folder)**

\# How to Contribute to RendaFacil

Thank you for contributing\! This document provides the guidelines for getting the project set up and contributing code.

\#\# 1\. Project Setup

1\.  \*\*Clone the repository:\*\*  
    \`\`\`bash  
    git clone \[your-repo-url\]  
    cd rendafacil-app  
    \`\`\`

2\.  \*\*Install dependencies:\*\*  
    \`\`\`bash  
    npm install  
    \`\`\`

3\.  \*\*Set up Supabase (Local Dev):\*\*  
    \* Install the Supabase CLI: \`npm install supabase \--save-dev\`  
    \* Start the local Supabase services: \`npx supabase start\`  
    \* This will output your local API URL and keys.

4\.  \*\*Set up Environment Variables:\*\*  
    \* Copy the example file: \`cp .env.example .env.local\`  
    \* Get the local Supabase keys from the previous step and fill them into \`.env.local\`.  
    \* Add your other keys (Stripe, DocuSign, etc.) to \`.env.local\` for testing.

5\.  \*\*Run the App:\*\*  
    \`\`\`bash  
    npm run dev  
    \`\`\`  
    The app will be available at \`http://localhost:3000\`.

\#\# 2\. Branching & Commits

\* \*\*Main Branch:\*\* \`main\` (This is the production branch. Do not commit directly.)  
\* \*\*Development Branch:\*\* \`develop\` (This is the primary branch for merging features.)  
\* \*\*Feature Branches:\*\* Create all new branches from \`develop\`.  
    \* \*\*Naming:\*\* Use \`feat/feature-name\` (e.g., \`feat/login-page\`), \`fix/bug-name\` (e.g., \`fix/nif-validation\`), or \`chore/task-name\` (e.g., \`chore/update-readme\`).  
\* \*\*Pull Requests (PRs):\*\* All code must be merged into \`develop\` via a PR.

\#\# 3\. Code Style

\* \*\*Linter:\*\* We use \*\*ESLint\*\* (configured in Next.js).  
\* \*\*Formatter:\*\* We use \*\*Prettier\*\*.  
\* \*\*Before Committing:\*\* Please run the lint and format scripts:  
    \`\`\`bash  
    npm run lint  
    npm run format  
    \`\`\`

\#\# 4\. Database Migrations

\* \*\*DO NOT\*\* change the database schema via the Supabase UI (except for testing).  
\* All schema changes \*\*MUST\*\* be done via a new migration file.  
\* \*\*Create a new migration:\*\*  
    \`\`\`bash  
    npx supabase migration new your\_migration\_name  
    \`\`\`  
\* Add your SQL to the new file in \`supabase/migrations/\`.  
\* \*\*Apply migrations locally:\*\*  
    \`\`\`bash  
    npx supabase db push  
    \`\`\`  
