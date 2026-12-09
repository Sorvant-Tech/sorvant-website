# Build a Premium RegTech SaaS Landing Page

Act as a senior product designer and frontend engineer specialising in enterprise SaaS, fintech, and RegTech platforms.

Build a polished, modern, responsive landing page for a Ghana-focused Regulatory Compliance Management SaaS platform.

The platform helps organisations across multiple regulated industries understand their regulatory obligations, monitor regulatory changes, assess compliance impact, manage remediation activities, organise evidence, and maintain audit-ready compliance records.

The landing page should communicate the product as a serious, enterprise-grade compliance operating system—not a generic SaaS template.

## 1. Technology Stack

Use the following technologies:

- **Framework:** Next.js (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **UI Components:** Base UI
- **UI SDK:** Use the available UI SDK for composing polished interface components and visual elements.
- **Icons:** Phosphur React (latest version)
- **Fonts:** Geist Sans or Inter
- **Charts:** Recharts, where visual charts are needed.

Use reusable React components, clean TypeScript interfaces, and a maintainable project structure.

Use Base UI primitives for accessible interactive elements such as dialogs, dropdowns, tooltips, and menus. Style them using Tailwind CSS.

Do not introduce unnecessary component libraries.

## 2. Brand Identity and Visual Direction

The visual identity should communicate:

- Trust
- Regulatory authority
- Accuracy
- Intelligence
- Security
- Operational efficiency
- Enterprise readiness

### Colour palette

Use only variations of blue, black, white, and grey.

Suggested palette:

| Colour       | Hex     | Usage                              |
| ------------ | ------- | ---------------------------------- |
| Primary blue | #2563EB | Primary actions, links, highlights |
| Deep blue    | #1D4ED8 | Hover states and emphasis          |
| Navy         | #0B1220 | Dark sections and footer           |
| Black        | #080B12 | Main headings and dark surfaces    |
| White        | #FFFFFF | Main backgrounds                   |
| Light grey   | #F8FAFC | Alternate section backgrounds      |
| Border grey  | #E2E8F0 | Dividers and card borders          |
| Muted grey   | #64748B | Secondary text                     |
| Dark grey    | #334155 | Body text                          |

Use blue sparingly and strategically. Avoid excessive gradients, excessive shadows, colourful illustrations, and unnecessary decorative elements.

The design should feel like a combination of a modern enterprise SaaS platform and a sophisticated financial technology product.

### Design references

Take visual inspiration from the clarity and product presentation of:

- Linear
- Stripe
- Vercel
- Ramp
- Mercury

Do not copy their designs. Establish an original visual identity.

## 3. Website Structure

Build the following sections.

### A. Navigation Bar

Create a clean, sticky navigation bar.

Left:

- Text-based logo with a simple abstract regulatory/shield-inspired icon.
- Product name placeholder: "Sorvant" (make the brand name configurable).

Middle navigation:

- Platform
- Solutions
- Industries
- Resources
- Pricing

Right:

- Sign in
- "Book a Demo" primary button

On mobile, use a responsive navigation menu with an accessible mobile drawer or dropdown.

### B. Hero Section

This is the most important section.

Headline:

**Regulatory compliance, under control.**

Supporting text:

"See every regulation that applies to you, every obligation it creates, and the evidence each one needs, in one place. Built for organisations in Ghana regulated by BoG, SEC, NCA, DPC, and CSA."

Primary CTA:
"Book a Demo"

Secondary CTA:
"Explore the Platform"

Add a small credibility statement:

"For regulated organisations in Ghana: banks, telcos, energy, mining, and more."

#### Hero visual

Do not use a generic stock image or abstract illustration.

Create a realistic, high-quality product dashboard mockup using React and Tailwind CSS.

The dashboard should look like an actual enterprise compliance application.

Include:

1. A sidebar with:
   - Overview
   - Regulatory Library
   - Compliance Register
   - Applicability
   - Tasks & Remediation
   - Evidence
   - Reports
   - Settings

2. A main dashboard area with:
   - Welcome heading
   - Organisation selector
   - Compliance overview
   - Total obligations
   - Applicable obligations
   - Pending reviews
   - Overdue tasks

3. A compliance status visualisation:
   - Compliant
   - Needs attention
   - Non-compliant
   - Under review

4. A recent regulatory updates panel:
   - Regulatory instrument title
   - Issuing regulator
   - Publication or effective date
   - Impact status

5. A remediation tasks panel:
   - Task title
   - Assigned owner
   - Due date
   - Status

Use realistic sample data, but do not imply the platform has real regulatory integrations or live regulatory monitoring unless implemented.

Make the dashboard mockup visually impressive and detailed enough to communicate the product immediately.

### C. Trust / Value Proposition Strip

A horizontal strip below the hero containing four short value propositions:

- Centralised regulatory intelligence
- Organisation-specific obligations
- Structured compliance workflows
- Audit-ready evidence management

Use subtle icons and restrained styling.

### D. Problem Section

Headline:

**Compliance shouldn't be managed across disconnected spreadsheets.**

Explain the problems organisations face:

1. Regulatory complexity
   - Directives and circulars come from BoG, SEC, NCA, DPC, CSA, and other regulators, each in its own format.

2. Unclear applicability
   - You have to work out which requirements apply to your licences and activities yourself.

3. Fragmented compliance operations
   - Obligations live in one spreadsheet, tasks in email, and evidence in shared drives. Nobody can see the full picture.

4. Limited visibility
   - Leadership cannot see, in one place, what is compliant, what is late, and what is still open.

Use a clean four-card layout with subtle icons.

### E. Platform Overview

Headline:

**One register for obligations, tasks, and evidence.**

Create six feature cards:

**1. Regulatory Intelligence**
Maintain a structured library of regulatory instruments, requirements, circulars, directives, and guidelines.

**2. Obligation Management**
Convert regulatory requirements into a structured compliance register with traceable sources.

**3. Applicability Assessment**
Evaluate requirements against an organisation's industries, legal entities, licences, activities, and operations.

**4. Compliance Operations**
Assign responsibilities, track remediation tasks, monitor deadlines, and manage compliance activities.

**5. Evidence Management**
Collect, organise, review, and maintain evidence linked to specific obligations and compliance activities.

**6. Reporting & Audit Readiness**
Generate management visibility through compliance dashboards, status reports, and traceable audit histories.

Each feature card should have a distinct, minimal interface preview or UI-inspired visual. Avoid generic stock illustrations.

### F. How It Works

Headline:

**From regulation to action.**

Present a five-step workflow:

1. **Discover**
   Regulatory instruments and requirements are added to the central regulatory library.

2. **Analyse**
   Requirements are structured into traceable regulatory obligations.

3. **Assess**
   Determine which obligations apply to each organisation and legal entity.

4. **Act**
   Assign owners, create remediation tasks, and track progress.

5. **Evidence**
   Maintain supporting documentation and demonstrate compliance.

Use a horizontal timeline on desktop and a vertical timeline on mobile.

Include a subtle visual connection between the steps.

### G. Industry Solutions

Headline:

**One compliance platform. Multiple industries.**

Explain that the platform is designed to support different regulatory environments through configurable industry and regulatory content packs.

Create cards for:

- Financial Services
  - Banks
  - Payment Service Providers
  - Fintechs
  - Microfinance institutions
  - Insurance providers

- Telecommunications & ICT
  - Telecom operators
  - Internet service providers
  - Technology companies
  - Data and cloud service providers

- Healthcare & Pharmaceuticals
  - Hospitals
  - Clinics
  - Laboratories
  - Pharmaceutical businesses

- Energy & Utilities
  - Energy companies
  - Utility providers
  - Energy service businesses

- Mining & Extractives
  - Mining companies
  - Extractive businesses
  - Supporting service providers

- Manufacturing & Other Industries
  - Manufacturers
  - Food processing businesses
  - Logistics companies
  - Other regulated businesses

Use simple industry icons and clean cards.

Do not imply every industry or regulator is already fully supported. Use language such as "Designed to support" rather than claiming complete coverage.

### H. Ghana Regulatory Context

Create a distinctive section highlighting the platform's Ghana-first positioning.

Headline:

**The regulators your organisation answers to.**

Supporting text:

"Sorvant tracks directives from the authorities that regulate Ghanaian businesses. Your register only includes the ones that apply to your licences and activities."

Display regulator names in a clean grid:

- Bank of Ghana (BoG)
- Securities and Exchange Commission (SEC)
- National Insurance Commission (NIC)
- National Communications Authority (NCA)
- Data Protection Commission (DPC)
- Cyber Security Authority (CSA)
- National Pensions Regulatory Authority (NPRA)
- Food and Drugs Authority (FDA)
- Energy Commission
- Minerals Commission
- Petroleum Commission

Use text-based regulator names or restrained typographic treatments. Avoid inventing official partnerships, endorsements, or integrations.

Add a disclaimer that regulatory coverage and applicability depend on the organisation's activities and the supported content available on the platform.

### I. Document Review Section

Headline:

**Upload a directive. Get obligations back.**

Supporting text:

"Sorvant reads the directive and returns draft obligations linked to the exact clause they came from. A compliance officer reviews each one and signs it off before it enters your register."

Show a realistic interface mockup with:

- Regulatory document name
- Extracted requirement
- Source reference
- Suggested obligation
- Match score indicator
- Reviewer status
- Approve / Request Changes actions

Explain three capabilities:

- From directive to draft obligations
- Tagged by regulator, deadline, and owner
