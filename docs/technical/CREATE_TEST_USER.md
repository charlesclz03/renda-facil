---
updated: 2025-11-21
summary: Implemented PDF generation, expanded wizard forms, fixed build errors, updated Supabase types, and completed final build.
---
# 🚀 Create Test User - Complete Guide

## Option 1: Use the Register Page (EASIEST) ✅

1. Open your browser: http://localhost:3000/register
2. Fill in the form:
   - **Nome Completo**: Test Landlord
   - **Email**: landlord@rendafacil.com
   - **Palavra-passe**: password1223
   - **Confirmar Palavra-passe**: password1223
3. Click **"Criar Conta"**
4. Done! You can now login.

---

## Option 2: Supabase Dashboard (MANUAL)

### Step 1: Run SQL Migration
1. Go to: https://supabase.com/dashboard/project/mgemkiebtwtcjeywkimu/editor
2. Open SQL Editor
3. Copy and paste this:

```sql
-- Run migration
\i supabase/migrations/00002_create_test_user.sql
```

OR manually run the SQL from `supabase/QUICK_TEST_USER_SETUP.sql`

### Step 2: Create Auth User
1. Go to: https://supabase.com/dashboard/project/mgemkiebtwtcjeywkimu/auth/users
2. Click **"Add user"** → **"Create new user"**
3. Fill in:
   - **Email**: `landlord@rendafacil.com`
   - **Password**: `password1223`
   - **User UID**: `00000000-0000-0000-0000-000000000001`
   - **Auto Confirm User**: ✅ **MUST CHECK THIS!**
4. Click **"Create user"**

### Step 3: Test Login
1. Go to: http://localhost:3000/login
2. Login with:
   - Email: `landlord@rendafacil.com`
   - Password: `password1223`

---

## Why Two Steps?

- **Supabase Auth** stores users in `auth.users` (encrypted passwords)
- **Profile Table** stores user metadata in `public.profiles`
- The migration creates the profile, but Auth users need proper password hashing
- That's why we use the dashboard or register page for Auth users

---

## Troubleshooting

**Error: "Invalid login credentials"**
- User doesn't exist → Use register page or create in dashboard
- Password is wrong → Make sure it's exactly `password1223`
- Email not confirmed → Check "Auto Confirm User" in dashboard

**Error: "Email already registered"**
- User already exists! Just use the login page

---

## Recommended: Use the Register Page (Option 1)
It's the easiest and most realistic way to test! 🎯
