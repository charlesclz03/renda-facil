-- Update existing profiles to set default role
UPDATE public.profiles
SET role = 'landlord'
WHERE role IS NULL;

-- Verify the update
SELECT id, full_name, role, created_at FROM public.profiles;
