---
updated: 2025-11-21
summary: Implemented PDF generation, expanded wizard forms, fixed build errors, updated Supabase types, and completed final build.
---
# **RendaFacil: Design Blueprint & UI Kit**

This document translates the RendaFacil brand strategy (based on the "Logo Research" file) into a concrete design blueprint for the web application. This is the single source of truth for all UI/UX development.

## **1\. Core Design Philosophy**

The UI must balance two core concepts: **Authoritative Trust** and **Digital Efficiency**. The brand name "RendaFacil" ("Easy Income") must be felt on every screen.

* **Core Mandate:** Be like **Rádio Renascença (RR)**, not like **Comboios de Portugal (CP)**.  
  * **DO (RR):** Feel institutional, secure, stable, modern, and trustworthy. The user is interfacing with a reliable, bank-like entity.  
  * **DON'T (CP):** Feel like a "track" or "wizard" that just moves you along. Avoid feelings of bureaucracy, linear-only paths, or inefficiency. The user must feel in control of their stable assets.  
* **Central Metaphor:** The app is a **"Secure Digital Vault"** or a **"Perfectly Organized Ledger"**. This is inspired by the **Azulejo (Tile)** — structured, modular, and precise. It is *not* a "fast-moving train" (CP).

**Brand Attributes to Embody:**

* **Trust & Stability:** Secure, authoritative, reliable, solid, permanent.  
* **Efficiency & Ease:** Fluid, modern, streamlined, clear, intuitive, "Fácil".  
* **Cultural Resonance:** Portuguese identity (Azulejo, Andorinha) used as subtle, structural inspiration, not as decoration.

## **2\. Color Palette (Design System Tokens)**

The palette is designed to build trust (Teal) while signaling growth and ease of use (Green).

| Role | Name | Hex | Usage |
| :---- | :---- | :---- | :---- |
| **Primary** | primary-brand | \#007788 | (Deep Teal) Main navbars, sidebars, page titles, primary text, "structural" elements. Conveys trust. |
| **Accent (CTA)** | accent-cta | \#00B066 | (Vibrant Green) All primary action buttons (Create, Sign, Save, Next), financial growth indicators. Conveys "Income" & "Go". |
| **Accent (Premium)** | accent-premium | \#B8860B | (Muted Gold) Secondary accent for premium features, "Upgrade" buttons, or highlighting asset value. |
| **Neutral** | bg-primary | \#FFFFFF | (Pristine White) Main background for content areas. Creates high contrast and clarity. |
| **Neutral** | bg-secondary | \#F8F9FA | A very light grey for subtle background differentiation (e.g., alternating table rows). |
| **Text** | text-primary | \#212529 | (Near Black) Primary body text, headlines. High readability. |
| **Text** | text-secondary | \#6C757D | (Medium Grey) Helper text, secondary info, disabled states. |
| **Borders** | border-primary | \#DEE2E6 | Standard border for cards, inputs, and dividers. Defines the "Azulejo" structure. |
| **Status** | status-error | \#DC3545 | (Red) For critical errors and destructive actions (e.g., Delete). Use *sparingly*. |
| **Status** | status-warning | \#FFC107 | (Yellow/Amber) For non-critical warnings or pending states. |

## **3\. Typography**

The typography must be clean, highly legible, and authoritative, matching the "geometric sans-serif" guidance.

* **Primary UI Font:** **Inter**. (Load from Google Fonts). It's geometric, modern, and has excellent readability at all sizes.  
* **Wordmark ("RendaFacil"):** The official logo font (to be finalized), used only as a graphic/logo. Do not use it for UI text.

### **Type Scale (8pt System)**

| Element | Font Size (rem) | Font Size (px) | Font Weight | Letter Spacing | Usage |
| :---- | :---- | :---- | :---- | :---- | :---- |
| **Display** | 3.5rem | 56px | 700 (Bold) | \-0.02em | Hero titles on marketing pages. |
| **Heading 1** | 2.5rem | 40px | 700 (Bold) | \-0.015em | Main Page Titles (e.g., "Dashboard"). |
| **Heading 2** | 2rem | 32px | 700 (Bold) | \-0.01em | Section Titles (e.g., "My Contracts"). |
| **Heading 3** | 1.5rem | 24px | 600 (SemiBold) | 0em | Card Titles, Modal Titles. |
| **Heading 4** | 1.25rem | 20px | 600 (SemiBold) | 0em | Sub-sections. |
| **Body (p)** | 1rem | 16px | 400 (Regular) | 0em | All primary paragraph and body text. |
| **Small** | 0.875rem | 14px | 400 (Regular) | 0.01em | Helper text, captions, secondary info. |
| **Button** | 1rem | 16px | 600 (SemiBold) | 0.01em | Text inside all buttons. |

## **4\. Logo & Iconography**

### **Logo**

* **Concept:** Use the recommended **"Pillar 3: The Connected Unit (Azulejo Grid Monogram)"**.  
* **Description:** A circular monogram of the letters 'R' and 'F'. The letters are not formed by a single continuous line (which risks the "CP" association), but are built from a structured, geometric, modular grid (the "Azulejo" concept).  
* **App Icon:** The circular monogram itself, on a primary-brand (Teal) or bg-primary (White) background for high contrast.

### **UI Icons**

* **Icon Set:** **Phosphor Icons** or **Bootstrap Icons**.  
* **Style:** Use the **Solid (Fill)** or **Bold** style.  
* **Rationale:** We must avoid thin, wispy, linear icons, which feel flimsy and evoke the "CP" (transit/track) aesthetic. Solid, bold icons feel structural, authoritative, and stable, matching the **Azulejo** and **RR** (institutional) brand goals.

## **5\. Layout, Spacing & The "Azulejo Grid"**

This is the most critical part of the design. The "Azulejo" metaphor translates to a **structured, modular, grid-based layout**.

* **Spacing:** Use a **modular 8-point spacing system**. All padding, margins, and gaps must be multiples of 8px (e.g., 8, 16, 24, 32, 40, 48). This creates a rhythmic, organized, and precise layout.  
* **Layout:** The main app is a **Left Sidebar \+ Main Content** layout.  
  * **Sidebar:** Fixed, primary-brand (Teal) background. This is the "institutional" anchor.  
  * **Main Content:** bg-primary (White) background.  
* **Containers:** All content must live inside clearly defined containers. **No "floating" elements.**  
* **The "Tile" Component:** The primary container for all content is a **\<Card\> component**. This is the literal implementation of the "Azulejo" tile.  
  * **Card Style:** bg-primary (White) background, a clearly defined border-primary (\#DEE2E6), and subtle box-shadow. Rounded corners should be moderate (e.g., rounded-lg or 8px).

## **6\. Core Component Design (UI Kit)**

### **Buttons**

* **Primary (CTA):**  
  * **Background:** accent-cta (Green)  
  * **Text:** bg-primary (White)  
  * **Style:** Solid, bold, no border.  
  * **Usage:** "Create Contract," "Next Step," "Sign," "Save."  
* **Secondary:**  
  * **Background:** bg-primary (White)  
  * **Text:** primary-brand (Teal)  
  * **Border:** primary-brand (Teal)  
  * **Usage:** "Cancel," "Back," "View Details."  
* **Premium:**  
  * **Background:** accent-premium (Gold)  
  * **Text:** bg-primary (White)  
  * **Style:** Solid.  
  * **Usage:** "Upgrade to Pro," "Unlock Feature."

### **Input Fields**

* **Style:** Must feel **secure and solid**.  
* **Default:** bg-primary (White) background, solid border-primary (\#DEE2E6).  
* **Focus:** Border becomes 2px and changes to primary-brand (Teal).  
* **Labels:** Use clear, text-primary labels *above* the input field.  
* **Helper Text:** Use small typography underneath, text-secondary.

## **7\. Key Screen Blueprints**

### **1\. Login / Register Page**

* **Layout:** Centered, 2-column layout.  
  * **Left Column:** primary-brand (Teal) background. Features the "RendaFacil" logo and a brand promise (e.g., "A sua renda, segura e fácil."). This pattern should be used as a background texture on this panel.  
  * **Right Column:** bg-primary (White) background.  
* **Content (Right):** A clean \<Card\>-like container holding the "Login" (h3) title, Email/Password fields, and the primary CTA button.  
* **CTA Button:** "Entrar" (Login) button is **full-width** and **accent-cta (Green)**.

### **2\. Main Dashboard (Logged In)**

* **Layout:** 2-column: Fixed Left Sidebar \+ Main Content Area.  
* **Left Sidebar:**  
  * **Background:** primary-brand (Teal).  
  * **Content:** RendaFacil logo at the top. Vertical navigation links (e.g., "Dashboard," "Contracts," "Properties," "Settings") with **solid Phosphor icons** and White text.  
* **Main Content Area:**  
  * **Background:** bg-primary (White).  
  * **Header:** h1 Title ("Dashboard") with a primary CTA button ("+ New Contract") in **accent-cta (Green)**.  
  * **Body:** A modular **grid of \<Card\> components**.  
    * **Card 1:** "At-a-Glance" (e.g., "Active Contracts: 5", "Pending Signatures: 1").  
    * **Card 2:** "Monthly Income" (Can use accent-premium (Gold) for the numbers).  
    * **Card 3:** "My Contracts List" (This card contains a table or list of contracts, with "View" (secondary button) and "Sign" (primary button) actions).

### **3\. "AI" Contract Questionnaire (The "Quiz")**

* **Feel:** This is the "Fácil" (Easy) part, but it must still feel **secure and structured** (not flimsy).  
* **Layout:** A multi-step stepper component at the top (e.g., "Step 1: Parties," "Step 2: Terms"). The active step is primary-brand (Teal).  
* **Content:** The entire quiz is contained within a large \<Card\>. This reinforces the "structured vault" metaphor.  
* **Form:** Clean, stacked input fields with clear labels and helper text.  
* **Navigation:** "Next Step" button is **accent-cta (Green)**. "Back" button is **Secondary (Teal outline)**.  
* **Data Validation:** Real-time validation errors are shown with status-error (Red) text.  
* **Summary Page:** Before signing, a "Review Your Contract" page presents all data in a read-only, structured list.