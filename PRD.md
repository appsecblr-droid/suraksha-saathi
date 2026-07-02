# Product Requirements Document (PRD): Suraksha Saathi AI
**Version:** 1.0.0  
**Date:** July 2026  
**Status:** Approved & Implemented  
**Mission:** India’s Digital Insurance Literacy Mission for Unbiased, High-Trust, Multilingual Financial Inclusion.

---

## 1. Executive Summary & Vision

### 1.1 Project Vision
Suraksha Saathi AI is a production-ready, mobile-first, voice-assisted Progressive Web Application (PWA) designed to educate and protect India’s unserved and underserved segments. This includes economically weaker sections (BPL), rural citizens, daily wage earners, senior citizens, women, and migrant workers.

The primary objective is **education, awareness, and trust-building**, rather than insurance sales. The platform must **never function as a commercial marketplace** or recommend specific private insurance carriers.

### 1.2 Core Problem Solved
Millions of eligible Indian families do not leverage free or highly subsidized government insurance policies (like Ayushman Bharat PM-JAY, PMSBY, or PMJJBY) due to:
* **Asymmetric Information:** Complete ignorance of scheme existence.
* **Complex Terminology:** Fear of financial/legal jargon (waiting periods, deductibles, exclusions).
* **Bureaucracy and Paperwork Fears:** Perception that filing claims is a corrupt, complex trap.
* **Vulnerability to Frauds:** Exploitation by fake agents charging under-the-table cash.
* **Language/Literacy Barriers:** Reliance on English or heavy administrative text.

### 1.3 Key Guiding Principles
* **Strict IRDAI Neutrality:** Never promote or sell private policies. Speak purely in terms of standard government schemes or general insurance principles.
* **Low-Literacy & High Accessibility Design:** Large tap-targets, voice narration support, simple visual cards, dynamic text scaling (up to Senior Mode), and high contrast settings.
* **PWA & Offline-First Resiliency:** All critical core logic, quizzes, eligibility checking, and scam awareness modules must function completely offline to support poor connectivity in rural areas.
* **Asynchronous AI Support:** Utilize server-side Gemini 3.5 Flash for natural conversation, real-world analogies, and instant document summary parsing, keeping secrets safe from client-side exposure.

---

## 2. Target User Personas & Journey Maps

### 2.1 Refined User Personas

| Persona Attribute | Persona 1: Ramu Gowda | Persona 2: Meena Devi | Persona 3: Devenappa | Persona 4: Radha Selvi |
|---|---|---|---|---|
| **Avatar / Role** | 👨‍🌾 Small-scale Farmer | 👩‍🌾 Street Flower Vendor | 👴 Retired Manual Laborer | 👩 Domestic Maid |
| **Age / Gender** | 42, Male | 35, Female | 73, Male | 26, Female |
| **Location** | Mandya, Karnataka | Varanasi, Uttar Pradesh | Rural Maharashtra | Salem, Tamil Nadu |
| **Monthly Income** | ₹8,000 | ₹5,500 | ₹3,000 | ₹6,000 |
| **Primary Need** | Crop security & accident cover | Healthcare protection for family | Eldercare & free hospital care | Girl child saving & life cover |
| **Literacy & Tech** | Low literacy, basic smartphone | No formal schooling, voice-first | Struggling with eyesight & text | Basic reading, active on WhatsApp |
| **Ration Card** | BPL (Yellow Card) | Antyodaya Anna Yojana (AAY) | BPL (Yellow Card) | Priority Household (PHH) |

---

### 2.2 User Journey Maps

#### Journey A: Ramu checks crop insurance & accident cover
1. **Entry:** Ramu lands on the homepage, selects Kannada or Hindi, and turns on "Large" font size.
2. **Action:** Clicking "👪 Choose Your Profile" or "🔍 Free Schemes Finder".
3. **Inputs:** Answers 4 simple visual questions (Age: 42, Occupation: Farming, Ration Card: BPL, State: Karnataka).
4. **AI/System Match:** Automatically displays badges for:
   * **Ayushman Bharat PM-JAY:** *Eligible (Fully Free)*
   * **PM Suraksha Bima Yojana (Accident):** *Eligible (₹20/year)*
   * **PM Fasal Bima Yojana (Crop):** *Eligible (Subsidized crop cover)*
5. **Outcome:** Ramu clicks on PM Suraksha Bima Yojana, listens to the story of Savitri's ₹20 magic coin, and sees clear 1-2-3 steps to activate it at his local bank.

#### Journey B: Meena scans a hospital notice or letter
1. **Entry:** Meena's husband has severe chest pain. She visits a private hospital and is handed a bill/consent sheet in English which she cannot read.
2. **Action:** Open Suraksha Saathi on her phone, clicks "📷 Card & Letter Scanner", and uploads a photo of the bill.
3. **Processing:** The secure Express backend proxies the image to Gemini 3.5 Flash.
4. **UI Response:** Within seconds, the app displays:
   * **Document Type:** *Hospital Pre-Authorization Request*
   * **Status:** *Cashless processing under Ayushman PM-JAY*
   * **Summary:** *"Meena, this is a form to notify the government that your husband needs heart treatment. You do not need to pay the ₹80,000 in cash."*
   * **Action Items:** (1) Go to the "Ayushman Mitra" desk in the lobby, (2) Show your Golden Card, (3) Do not pay cash to any agent.

#### Journey C: Devenappa plays the Scam Game to spot fraudulent agents
1. **Entry:** Devenappa, 73, has a basic phone. A fake agent recently called asking for his bank OTP. He opens the "Spot Cheat Scams" module.
2. **Action:** Plays the Scam Awareness Game.
3. **Scenario:** The app presents: *"An agent calls you saying: 'Your Ayushman Card will be blocked in 1 hour! Tell me the OTP sent to your phone right now to keep it active!'"*
4. **Interaction:** Devenappa taps the big green "⚠️ SCAM" button.
5. **Reward:** Confetti pops up. A friendly voice explains: *"Excellent! Real government officers never call to ask for OTPs or PINs. Hang up immediately!"* Devenappa gains confidence and raises his Literacy Score.

---

## 3. Information Architecture (The 14-Module Map)

The application structure translates the 14 critical modules into a robust, high-cohesion, single-page dashboard with logical tab transitions:

```
[Suraksha Saathi AI PWA]
 │
 ├── [Header & Access Services]
 │    ├── Language Switcher (English, Hindi, Kannada, Tamil, Marathi)
 │    ├── Dynamic Font Scaling (Normal, Large, Elder/Senior)
 │    ├── High Contrast Canvas Toggle
 │    └── Offline Mode Sync Flag (Local persistence state indicator)
 │
 ├── [Home Hub Tab]
 │    ├── App Brand & Welcome Banner
 │    ├── Persona Selection (Ramu, Meena, Devenappa, Radha)
 │    ├── Interactive Learning Module Hub
 │    └── Quick-Access Maps Panel
 │
 ├── [Sub-Portals / Views]
 │    ├── 📖 Module 1: Insurance Learning Academy & Stories
 │    │    └── Staggered slides, custom illustrations, and voice narration.
 │    ├── 📷 Module 2 & 8: AI Card & Document Scanner
 │    │    └── Vision processing for hospital bills, Golden cards, and letters.
 │    ├── 🔍 Module 5: Scheme Eligibility Checker
 │    │    └── Dynamic badge generation and clear document checklist.
 │    ├── 🏆 Module 13: Learning Dashboard (Citizen Literacy Stats)
 │    │    └── Quizzes, achievements, badges, and printable certificate.
 │    ├── 💬 Module 10: Ask AI Chatbot (ASHA Companion)
 │    │    └── Zero-jargon voice-enabled companion utilizing Gemini 3.5.
 │    ├── 🛡️ Module 9: Scam Awareness Game
 │    │    └── Scenario-based quiz simulating fake calls, cash requests, and OTP traps.
 │    └── ⛺ Module 12: Nearby Services Map
 │         └── Locations of nearest CSC Centers, Government Hospitals, and Public Camps.
 │
 └── [Footer Regulations]
      └── IRDAI Neutrality Disclaimers, DPDP Compliance, and Support Helplines
```

---

## 4. Module Implementation Status & Detailed Scope

### Module 1: Insurance Learning Academy (Lessons & Stories)
* **Status:** Implemented in `src/components/Storytelling.tsx`.
* **Details:** Contains interactive storybook modules. Uses warm illustration cards, structured slide-by-slide learning, and voice synthesizer narrator controls so users can hear lessons in Hindi, English, and other languages.

### Module 2 & 8: AI Policy / Document Explainer
* **Status:** Implemented in `src/components/AIAssistant.tsx` (Scanner Tab) & `/api/gemini/scan` backend proxy.
* **Details:** Allows uploading photos of cards or bills. The system extracts texts, checks for potential fraud markers, explains coverage simply, and outlines a clear 3-point action checklist.

### Module 3: Plain-Language Insurance Glossary
* **Status:** Integrated into the "Explain" feature on the AI Chatbot and the Interactive Learning lessons.
* **Details:** Avoids financial jargon (like "copay" or "PED"). Instantly translates complex insurance concepts into village analogies (like a "village crop pot" or "pre-existing seed condition").

### Module 4 & 5: Government Scheme Assistant & Eligibility Checker
* **Status:** Implemented in `src/components/EligibilityChecker.tsx` & `src/data.ts`.
* **Details:** Features full diagnostic filters matching citizens against key social security frameworks (PM-JAY, APY, PMSBY, PMJJBY, Vay Vandana, Sukanya Samriddhi, Crop Insurance) based on 4 intuitive visual inputs.

### Module 6 & 7: Claim & Renewal Education
* **Status:** Built into the AI Assistant conversation guidelines and Quizzes.
* **Details:** Clearly outlines the difference between cashless admissions and manual reimbursement. Teaches citizens how to avoid common claim rejection traps (such as failing to notify the insurer within 24 hours of emergency admission).

### Module 9: Scam Awareness Game (Spot Cheat Scams)
* **Status:** Implemented in `src/components/ScamGame.tsx`.
* **Details:** Interactive game presenting realistic scenarios. Trains users to spot fake government schemes, cash-payment requests, OTP traps, and phone frauds, offering supportive tips and direct encouragement.

### Module 10: Ask AI Chatbot (ASHA Companion)
* **Status:** Implemented in `src/components/AIAssistant.tsx` (Chat Tab) & `/api/gemini/chat` backend.
* **Details:** Empowered by Gemini 3.5 Flash. Acts as a compassionate local advisor, answering queries with warm, jargon-free analogies. Fully integrated with text-to-speech narration.

### Module 11: Human Expert Guidance (Callback Scheduler)
* **Status:** Ready to be added/enhanced as a neutral community volunteer callback form.
* **Details:** Allows citizens to submit questions or request a neutral callback from a certified social worker/volunteer when they face hospital refusal or card issues.

### Module 12: Nearby Services Locator
* **Status:** Implemented in `src/components/NearbyServices.tsx`.
* **Details:** Simple map interface locating nearest Common Service Centers (CSC) for card printing, empaneled government hospitals, and regional insurance camps.

### Module 13 & 14: Dashboards (Citizen, NGO & Govt)
* **Status:** Implemented in `src/components/Dashboards.tsx`.
* **Details:**
  * **Citizen Hub:** Tracks lesson badges, quiz scores, and certificate status.
  * **NGO Hub:** Logs community drives, citizens educated, and documents reviewed.
  * **Govt Panel:** Aggregates regional literacy statistics, active CSC centers, and regional scheme adoption.

---

## 5. Security, Privacy & Regulatory Compliance

* **IRDAI Guidelines Adherence:** The application is purely an educational platform. Under no circumstances does it feature referral links, collect premiums, or store affiliate cookies for commercial insurance products.
* **Digital Personal Data Protection (DPDP) Act Compliance:**
  * Images uploaded to the scanner are processed on-the-fly inside standard Express endpoints and never saved to persistent server disks.
  * All conversational logs are held in transient client memory or local React states and do not require central user accounts.
* **Elders Access Safety:** No confusing pop-ups, double-confirmation traps, or marketing advertisements that could lead to accidental clicks or financial confusion.

---

## 6. Technical Stack & Deployment Strategy

* **Frontend:** React 19, Vite, Tailwind CSS (Mobile-First responsive grids).
* **Backend:** Express, Node.js running on Port 3000 behind Cloud Run ingress.
* **AI Engine:** Google GenAI SDK (`@google/genai`) invoking `gemini-3.5-flash` with zero-jargon system instructions.
* **PWA State Engine:** Offline-responsive local mock models which execute seamlessly if the cellular network drop-off occurs.
