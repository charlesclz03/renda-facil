# Deployment Guide for Renda Fácil

This guide outlines how to deploy the **Renda Fácil** application. The project is built with **Next.js**, making **Vercel** the recommended deployment platform for the best performance and easiest setup.

## Prerequisites

- **Node.js** (v18 or higher)
- **npm** (installed with Node.js)
- A **GitHub**, **GitLab**, or **Bitbucket** account (recommended for CI/CD)
- A **Vercel** account (for Vercel deployment)

## ✅ Pre-Deployment Checklist (Critical)

Before pushing to production, verify:
1.  **Build Pass:** Run `npm run build` locally. Must pass with Exit Code 0.
2.  **Environment Variables:** Ensure `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` are set in Vercel.
3.  **Strict Mode:** `env.ts` enforces HTTPS protocol for Supabase URL.
4.  **Localization:** `pt.ts` is the default locale.

---

## Option 1: Deploy to Vercel (Recommended & Easiest)

Vercel is the creators of Next.js and provides zero-configuration deployment.

### Method A: Using `npx` (No installation required)

This is the fastest way. It runs the Vercel CLI without needing to install it globally.

1.  **Deploy to Production:**
    Run this command in your terminal:
    ```bash
    npx vercel --prod
    ```

2.  **Follow the Prompts:**
    - If asked to install `vercel`, type `y`.
    - If asked to log in, follow the browser instructions.
    - Accept default settings (just press Enter) for most questions.
    - **Environment Variables:** Vercel will automatically detect if you have a local `.env` file and may ask to upload them. Ensure your production environment variables are set in the Vercel Dashboard if they aren't uploaded automatically.

### Method B: Using Vercel CLI (Global Install)

1.  **Install Vercel CLI:**
    ```bash
    npm i -g vercel
    ```

2.  **Login & Deploy:**
    ```bash
    vercel login
    vercel --prod
    ```

### Method B: Using Git Integration (Best for CI/CD)

1.  **Push your code to a Git repository** (GitHub, GitLab, or Bitbucket).
    ```bash
    git init
    git add .
    git commit -m "Initial commit"
    # Add your remote origin
    git remote add origin <your-repo-url>
    git push -u origin main
    ```

2.  **Import Project in Vercel:**
    - Go to your [Vercel Dashboard](https://vercel.com/dashboard).
    - Click **"Add New..."** -> **"Project"**.
    - Import your Git repository.
    - Vercel will automatically detect Next.js.
    - Click **"Deploy"**.

3.  **Environment Variables:**
    - If your app uses Supabase or other secrets, make sure to add them in the **Settings > Environment Variables** section of your Vercel project.
    - Required variables (check your `.env.local`):
        - `NEXT_PUBLIC_SUPABASE_URL`
        - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
        - `NEXT_PUBLIC_APP_URL` (set to your Vercel domain)

---

## Option 2: Deploy to Netlify

1.  **Create a `netlify.toml` file** in the root directory (optional but recommended):
    ```toml
    [build]
      command = "npm run build"
      publish = ".next"

    [[plugins]]
      package = "@netlify/plugin-nextjs"
    ```

2.  **Push to Git** (as in Option 1, Method B).

3.  **Import in Netlify:**
    - Go to [Netlify](https://www.netlify.com/).
    - Click **"Add new site"** -> **"Import an existing project"**.
    - Connect your Git provider and select the repo.
    - Netlify should auto-detect Next.js settings.
    - Add your Environment Variables in **Site settings > Build & deploy > Environment variables**.
    - Click **"Deploy"**.

---

## Option 3: Manual / Self-Hosted

To run the application on a VPS or your own server:

1.  **Build the application:**
    ```bash
    npm run build
    ```

2.  **Start the production server:**
    ```bash
    npm run start
    ```
    The app will be available at `http://localhost:3000`.

3.  **Process Management (Optional):**
    Use a process manager like `pm2` to keep the app running:
    ```bash
    npm i -g pm2
    pm2 start npm --name "rendafacil" -- start
    ```

---

## Verification

After deployment, verify the following:
1.  **Navigation:** Click through all links (Dashboard, Pricing, Login, Register) to ensure routing works.
2.  **Assets:** Check that images (especially the new `LOGO.png`) load correctly.
3.  **Auth:** Try logging in and registering to ensure Supabase connection is working.
4.  **Styles:** Verify that the "Modern" button styles and fonts are applied correctly.
