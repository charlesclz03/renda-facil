-- Manually confirm email for test user
-- This bypasses email verification for development/testing

-- Confirm the email for your user
UPDATE auth.users
SET email_confirmed_at = now()
WHERE email = 'YOUR_EMAIL_HERE';

-- If you don't know the email, find it first:
SELECT id, email, email_confirmed_at 
FROM auth.users 
ORDER BY created_at DESC 
LIMIT 5;

-- After finding your email, run the UPDATE with your actual email
-- Example:
-- UPDATE auth.users
-- SET email_confirmed_at = now()
-- WHERE email = 'catarina@example.com';
