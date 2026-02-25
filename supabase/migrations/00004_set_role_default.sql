-- Fix the role column to have a default value
ALTER TABLE public.profiles 
ALTER COLUMN role SET DEFAULT 'landlord';

-- Update existing NULL roles
UPDATE public.profiles
SET role = 'landlord'
WHERE role IS NULL;

-- Verify the changes
SELECT id, full_name, role, created_at FROM public.profiles;
