---
updated: 2025-11-21
summary: Implemented PDF generation, expanded wizard forms, fixed build errors, updated Supabase types, and completed final build.
---
Generate a 4-page responsive website design for a SaaS app called **RendaFacil**. This is a secure, modern Legal & Compliance platform for Portuguese rental contracts. The application is in English.

**Critical Design System & Style Guide (Apply to ALL pages):**

* **Personality & Mood:** The style is "Authoritative Trust" and "Digital Efficiency." It must feel like a secure, institutional, modern digital vault.  
* **Layout Metaphor:** The entire layout is structured on a modular 8-point grid, like a Portuguese "Azulejo" tile. All content must be inside clean, defined cards.  
* **Color Palette (Strict):**  
  * **Primary (Structural):** \#007788 (Deep Teal). Use for sidebars, primary text, and borders.  
  * **Accent (CTA):** \#00B066 (Vibrant Green). Use for ALL primary call-to-action buttons.  
  * **Premium (Accent):** \#B8860B (Muted Gold). Use sparingly for highlights.  
  * **Backgrounds:** \#FFFFFF (Pristine White) and \#F8F9FA (Light Grey).  
  * **Text:** \#212529 (Near Black).  
  * **Borders:** \#DEE2E6 (Light Grey).  
* **Typography (Strict):**  
  * **Font:** Use **Inter** for all UI text.  
  * **Headings (H1, H2, H3):** Inter, Font-weight **700 (Bold)**.  
  * **Body Text:** Inter, Font-weight **400 (Regular)**.  
* **Buttons (Strict):**  
  * **Primary Button:** Solid background: \#00B066 (Vibrant Green). Text: White. Font-weight: **600 (SemiBold)**.  
  * **Secondary Button:** White background. Border: 1px solid \#007788 (Deep Teal). Text: \#007788 (Deep Teal).  
* **Icons (Strict):** ALL icons must be **Solid (Fill)** or **Bold** style. Do NOT use thin-line or outline icons.  
* **Cards (The "Azulejo" Tile):** The main content container is a Card with a \#FFFFFF background, a 1px solid \#DEE2E6 border, and a very subtle box shadow.

---

**Generate the following 4 pages:**

**Page 1: "Login Page"**

* **Layout:** A 2-column, full-height layout.  
* **Left Column:**  
  * Background: Solid **\#007788 (Deep Teal)**.  
  * Content: The RendaFacil Logo at the top. Below it, a brand promise headline like "A sua renda, segura e fácil." in White text. Add a subtle, monochrome Azulejo geometric pattern as a background texture.  
* **Right Column:**  
  * Background: **\#FFFFFF (White)**.  
  * Content: A centered Card containing a form.  
  * The form should have:  
    * Headline: "Entrar" (H3 size).  
    * Input field: "Email" (solid, secure-style).  
    * Input field: "Palavra-passe" (solid, secure-style).  
    * Button: A **full-width** Primary Button (solid **\#00B066 Green**) with the text "Entrar".

**Page 2: "Main Dashboard (App View)"**

* **Layout:** A 2-column app layout.  
* **Left Column (Fixed Sidebar):**  
  * Background: Solid **\#007788 (Deep Teal)**.  
  * Content: RendaFacil logo at the top. Below it, a vertical navigation list with **Solid Fill icons** and White text for "Dashboard," "Contracts," "Properties," and "Settings."  
* **Right Column (Main Content Area):**  
  * Background: **\#F8F9FA (Light Grey)**.  
  * Header: A main page title "Dashboard" (H1 size). Next to it, a Primary Button (solid **\#00B066 Green**) with text "+ New Contract".  
  * Content: A modular grid of **Card ("Azulejo") components**.  
    * **Card 1:** "At-a-Glance" \- Show 2-3 stats like "Active Contracts: 5" and "Pending Signatures: 1".  
    * **Card 2:** "Monthly Income" \- Show a large number for this month's income.  
    * **Card 3:** "My Contracts List" \- A Card containing a table or list of contracts. Each item has a Secondary Button ("View Details").

**Page 3: "Contract Creation Quiz"**

* **Layout:** Same 2-column app layout (Teal Sidebar \+ White Content Area).  
* **Main Content Area:**  
  * Header: A multi-step stepper component at the top: "Step 1: Parties," "Step 2: Terms" (active), "Step 3: Review".  
  * Content: One large **Card ("Azulejo") component** that contains the form.  
  * Form: Inside the card, show a clean, stacked form with clear labels:  
    * Section Title (H3): "Termos do Contrato"  
    * Input: "Valor da Renda (€)"  
    * Input: "Data de Início" (Date picker)  
    * Dropdown: "Duração do Contrato" (e.g., "1 ano", "3 anos")  
    * Checkbox: "Permite animais de estimação?"  
  * Navigation: At the bottom of the card, a "Back" (Secondary Button) and "Review Contract" (Primary **\#00B066 Green** Button).

**Page 4: "Contract Review & Send"**

* **Layout:** Same 2-column app layout (Teal Sidebar \+ White Content Area).  
* **Main Content Area:**  
  * Header: The stepper component from Page 3, with "Step 3: Review" now active in **\#007788 (Deep Teal)**.  
  * Page Title (H1): "Review & Send Contract for Signature"  
  * Content: A large, central content area split into two sections:  
    * **Section 1 (Main):** A large embedded **PDF Viewer component**. This should display the fully generated, multi-page legal contract for the user to scroll through and read.  
    * **Section 2 (Sidebar/Actions):** A Card or dedicated panel on the side that summarizes the signers (e.g., "Landlord: you@email.com", "Tenant: tenant@email.com").  
  * Navigation: Below the action panel, show:  
    * A "Make Changes" (Secondary Button) button that links back to Page 3\.  
    * A final, confident Primary Button (solid **\#00B066 Green**) with the text "Confirm & Send for Signature". This button should have a **Solid "send" or "lock" icon**."

