---
updated: 2025-11-27
summary: Phase 1 MVP deployed and stable! Recent updates - UI consistency (modern buttons globally), logo dark mode fix, landing page header redesign (AppBar-style), complete feature documentation, simplified deployment guide. Production ready at https://rendafacil.vercel.app
---
# **RendaFacil: Technical Blueprint & Development Plan**

## **1\. Core Mission & Product Vision**

Project: RendaFacil  
Mission: To build an AI-powered, Software-as-a-Service (SaaS) platform that radically simplifies and de-risks the entire lifecycle of Portuguese rental contracts.  
Core Value Proposition: A "fire-and-forget" digital workflow that guides users from contract creation and legally-binding digital signing to automated tax registration and recurring monthly compliance, all while ensuring 100% compliance with Portugal's Novo Regime do Arrendamento Urbano (NRAU).  
**Target Personas:**

1. **Individual Landlords (Senhorios):** Need simplicity, security, and a low-friction way to be compliant.  
2. **Real Estate Agencies (Agências Imobiliárias):** Need efficiency, standardization, scalability, and multi-user (team) support to manage large portfolios.  
3. **Legal Professionals (Profissionais Jurídicos):** Need a reliable, expert tool that enhances their productivity and ensures ironclad compliance for their clients.

## **2\. Platform & Technical Architecture**

Platform Strategy: Web-First, Responsive.  
The MVP will be a responsive web application. The primary B2B (Agency/Legal) users work on desktops. A native mobile app is a post-MVP companion app (for notifications, status checks) and not part of the initial build.  
**Recommended Tech Stack:**

* **Frontend (Web App):** **Next.js (React)**. This provides a robust, responsive, and fast user experience. Its server-side capabilities are ideal for handling user sessions and pre-rendering.  
* **Backend (BaaS):** **Supabase**. This will provide our PostgreSQL Database, Authentication (Supabase Auth), and Serverless Backend Logic (Supabase Edge Functions). This replaces the need for a separate NestJS/AWS backend.  
* **Database:** **PostgreSQL** (Managed via Supabase).  
* **Authentication:** **Supabase Auth** (Handles user registration, login, JWTs, and third-party logins like Google).  
* **Deployment:** Vercel (for Next.js, with deep Supabase integration) and Supabase (for the backend).

**Design Note:** The UI/UX will be based on designs from **Framer** or **Tempo**. The Next.js frontend should be built to pixel-perfectly implement these designs.

## **3\. Core Technical Components (Service-Oriented Backend via Supabase)**

### **3.1. Authentication & User Service**

* Handles user registration (email/password, Google OAuth) via **Supabase Auth**.  
* Manages user profiles (NIF, contact details) in a profiles table linked to auth.users.  
* **Key Post-MVP Feature:** Will be expanded to include "Organizations" (for Agencies) and Role-Based Access Control (RBAC) using Supabase's Row Level Security (RLS).

### **3.2. Legal Expert System (Deterministic "AI")**

* **CRITICAL:** This is **NOT** a generative LLM (like GPT) for the MVP. The risk of legal errors ("hallucinations") is too high.  
* **Implementation:** This is a **deterministic expert system** (a sophisticated rules engine).  
* **Database Schema:** Requires a legal\_clauses table in Supabase containing pre-written, pre-vetted (by our internal legal team / external legal counsel) clauses, tagged by type (residential, commercial), duration (fixed, undetermined), condition (e.g., requires\_pet\_clause), etc.  
* **Logic:** The "AI Guided Questionnaire" frontend will send a JSON object of user choices to a **Supabase Edge Function**. This function will query the legal\_clauses table and assemble the required clauses.  
* **Output:** Assembles a final, compliant contract string (e.g., HTML, Markdown) from these deterministic clauses.

### **3.3. Contracts Service**

* Manages the lifecycle of a contract (draft, awaiting\_signature, active, expired) in a contracts table.  
* Stores contract details (parties, property info, rent, dates).  
* Interfaces with the Legal Expert System (Edge Function) to generate the contract document.  
* Generates a PDF of the final contract for signing (can be done via an Edge Function using a library like pdf-lib).

### **3.4. Third-Party Integrations Service (The "Compliance Hub")**

This will be a set of Supabase Edge Functions dedicated to managing all external APIs.

1. **Identity/Bank Validators:**  
   * **API:** Connect to a service like **NIF.pt** (or similar) and an **IBAN validation API**.  
   * **Function:** Provides real-time validation endpoints (as Edge Functions) for the frontend quiz.  
2. **Qualified Electronic Signature (QES) Provider:**  
   * **API:** Integrate with **DocuSign** (which is eIDAS-compliant for QES) or another certified Portuguese provider.  
   * **Function:**  
     * Takes a finalized PDF contract and party details (email, NIF).  
     * Initiates the signing ceremony via the DocuSign API.  
     * **Crucial Validation:** Must confirm the DocuSign plan/API offers a seamless workflow for users signing with *Cartão de Cidadão* (Citizen Card) or *Chave Móvel Digital* (Digital Mobile Key).  
     * Provides a webhook endpoint (as an Edge Function) to listen for DocuSign events and update the contract status from awaiting\_signature to active.  
3. **Autoridade Tributária (AT) / Portal das Finanças:**  
   * **MVP SCOPE:** Full automation is **POST-MVP**.  
   * **Function 1 (Contract Registration \- MVP):** Generate a pre-filled **"Declaração Modelo 2"** (Stamp Duty declaration) as a PDF for the user to **download and manually submit** to the Portal das Finanças.  
   * **Function 2 (Monthly Receipting \- MVP):** A feature that generates a pre-filled monthly rent receipt PDF for the user to **download and manually submit**.  
   * **POST-MVP GOAL:** To replace this manual step with full API automation.

### **3.5. Payments & Subscriptions Service**

* **API:** Integrate with **Stripe** (which integrates well with Supabase) to handle all payments and subscriptions.  
* **Logic:**  
  * Manages the three pricing tiers: "Básico" (Pay-Per-Use), "Profissional" (per-property/month), and "Agência" (volume-based tiers).  
  * Uses Supabase RLS and a subscriptions table (synced with Stripe webhooks) to provide subscription-gating logic (e.g., canUserAccessProFeatures(userId)).

## **4\. Phased Development Plan**

### **Phase 1: The Minimum Viable Product (MVP)**

**Goal:** Deliver the complete, unbroken "fire-and-forget" workflow for a single landlord, *with manual AT submission*. Establishes core value and trust.

**Feature Checklist:**

*   **[x] User Onboarding (Supabase):**  
    *   [x] User registration (email/pass) and login.  
    *   [x] Simple user profile page (profiles table).  
*   **[x] Core "Create Contract" Workflow:**  
    *   [x] Start new contract "Guided Questionnaire" (Frontend).  
    *   [x] Step 1: Landlord, Tenant(s), and Property Details.  
    *   **[x] Integrated Validation:** Real-time calls to Supabase Edge Functions to validate NIF/NIPC and IBAN.  
    *   [x] Step 2: Contract Terms (Rent amount, payment date, duration, renewal rules, etc.).  
    *   [x] Step 3: Review & Confirm.  
*   **[x] Legal & Compliance Engine:**  
    *   [x] Legal Expert System (Edge Function) builds the contract based on quiz answers.  
    *   [x] Generate a read-only PDF of the final contract.  
    *   [x] **QES Signing:** Integrate OpenSign. Send the contract to all parties.  
    *   [x] **Webhook:** (Edge Function) Listen for signing confirmation.  
    *   [ ] **AT Registration (Manual):** Generate pre-filled *Modelo 2* PDF *(Moved to Phase 2)*.  
    *   [ ] **AT Monthly Receipting (Manual):** Generate pre-filled monthly receipt PDF *(Moved to Phase 2)*.  
    *   [x] A simple dashboard (Supabase query) showing contract status (Draft, Awaiting Signature, Active).  
*   **[x] Monetization (MVP Tiers):**  
    *   [x] Integrate Stripe Checkout.  
    *   [x] **"Básico" (Pay-Per-Use) Plan:** User pays a one-time fee to activate the "Sign & Register" workflow.  
    *   [x] **"Profissional" (Subscription) Plan:** User subscribes (per property/month).  
*   **[x] Landing Page & Internationalization (Nov 26):**
    *   [x] Landing page design with Hero, Features, Pricing, FAQ
    *   [x] Full Portuguese and English translation support
    *   [x] Authentication-aware header (Dashboard link for logged-in users)
    *   [x] Language selector with flag icons
    *   [x] Dark mode theme toggle
    *   [x] Logo visibility fixes for dark mode
*   **[x] Production Deployment (Nov 25):**
    *   [x] Deploy to Vercel (https://rendafacil.vercel.app)
    *   [x] Configure Supabase production URLs
    *   [x] Verify Stripe integration
    *   [x] Complete end-to-end testing

**MVP Status**: ✅ **100% COMPLETE**

### **Phase 2: Beta & Growth (Trust & Compliance)**

**Goal:** Establish trust through ironclad legal compliance and implement the "Commitment" business model.

**Feature Checklist:**

*   **[ ] Trust & Branding ("The Bible"):**
    *   [ ] **Rebranding:** Update copy to "PropTech SaaS" positioning.
    *   [ ] **Legal Safeguards:** Implement Waiver of Excussion, Spouse Signature, Joint Liability.
    *   [ ] **Crisis Protocols:** WhatsApp Support Widget, Admin "Force Generate".
*   **[ ] Business Model:**
    *   [ ] **Commitment Pricing:** Implement Yearly/Quarterly billing logic.
    *   [ ] **Retention Hooks:** "Peace of Mind" alerts (Rent Updates, Renewals).
*   **[ ] B2B/Agency Dashboard:**
    *   [ ] **Organizations:** Implement logic for "Agencies" in Supabase.
    *   [ ] **Team Management & RLS:** Secure data access for teams.
    *   [ ] **Custom Branding:** White-labeling for agencies.
*   **[ ] Automation:**
    *   [ ] **AT Integration:** Research Portal das Finanças API.
    *   [ ] **Auto-Receipts:** Automated monthly receipt generation.

### **Phase 3: Scale & Ecosystem Integration (Future Vision)**

**Goal:** Become the indispensable backbone of the Portuguese rental ecosystem.

* **\[ \] Native Mobile Companion App:**  
  * \[ \] Build a React Native or Flutter app (can connect directly to Supabase).  
  * \[ \] Focus on **notifications** (contract signed, receipt issued), **status monitoring**, and quick info retrieval.  
* **\[ \] Advanced Features:**  
  * \[ \] **Analytics & Reporting Dashboard:** For agencies (rent roll, vacancy rates, etc.).  
  * \[ \] **True AI Clause Analysis:** (A true "Phase 3" feature) Use a fine-tuned LLM to analyze *user-submitted custom clauses* and flag potential conflicts with NRAU statutes.  
* **\[ \] Ecosystem Integrations:**  
  * \[ \] Develop a public API.  
  * \[ \] Integrate with accounting software (Sage, etc.) and property management platforms.

## **5\. Critical Assumptions & Technical Risks**

* **RISK 1: AT / Portal das Finanças API Access (Post-MVP):** The MVP de-risks this by providing pre-filled documents for manual submission. However, the *full* "fire-and-forget" value proposition depends on future API automation. This remains the **\#1 technical risk for the 'Pro' and 'Agency' features**.  
* **RISK 2: QES Provider Integration:** The cost, reliability, and UX of the third-party QES provider (e.g., DocuSign) are critical. The chosen provider **must** offer a smooth, low-friction UX for Portuguese users signing with *Chave Móvel Digital* / *Cartão de Cidadão*.  
* **RISK 3: Legal Template Accuracy & Maintenance:** The expert system is only as good as its legal data. The initial templates **must be** 100% compliant with Portuguese law. A formal process for *monitoring legislation* and *updating* these templates is a critical, ongoing operational dependency.