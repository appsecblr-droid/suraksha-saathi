/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Scheme, UserPersona, Story, QuizQuestion, ScamScenario } from "./types";

export const SupportedSchemes: Scheme[] = [
  {
    id: "pmjay",
    name: "Ayushman Bharat PM-JAY",
    nativeName: "आयुष्मान भारत - प्रधानमंत्री जन आरोग्य योजना",
    category: "Health",
    description: "Free medical hospital treatment up to ₹5 Lakhs per family every year. Cashless and paperless at all government and listed private hospitals.",
    benefits: [
      "₹5,00,000 free treatment per family per year",
      "Covers all pre-existing illnesses from day one",
      "No limit on family size or age of members",
      "Includes medicine, doctor consultations, ICU charges, and food during hospital stay"
    ],
    premiumText: "Fully Free (100% sponsored by Government)",
    eligibilityConditions: {
      bplOnly: true,
      maxIncome: 12000
    },
    requiredDocuments: [
      "Aadhaar Card",
      "Ration Card (Lal Card / Yellow Card / PHH)",
      "PM-JAY Letter or Golden Card"
    ],
    howToApply: [
      "Visit the nearest Government Hospital or Common Service Center (CSC)",
      "Ask for the 'Ayushman Mitra' desk",
      "Show your Aadhaar and Ration Card to check your family name in the list",
      "Get your photo clicked and get your Golden Card instantly"
    ],
    helpLine: "14555"
  },
  {
    id: "vay-vandana",
    name: "Ayushman Vay Vandana Card",
    nativeName: "आयुष्मान वय वंदना कार्ड",
    category: "Health",
    description: "Free health cover for senior citizens aged 70 years and above, irrespective of their family income or ration card type.",
    benefits: [
      "₹5,00,000 dedicated health cover every year",
      "Only for seniors aged 70 years and older",
      "Card is issued individually, not linked to family ration card limits",
      "Can be used alongside other private health insurances"
    ],
    premiumText: "Fully Free (100% sponsored by Government)",
    eligibilityConditions: {
      minAge: 70,
      senior: true
    },
    requiredDocuments: [
      "Aadhaar Card (verifies age 70+)",
      "Mobile Number linked with Aadhaar for OTP"
    ],
    howToApply: [
      "Download the 'Ayushman App' on your phone or visit a CSC Center",
      "Login as a Beneficiary and select 'Senior 70+'",
      "Verify Aadhaar with OTP to automatically check age and name",
      "Download your special Vay Vandana Card with a distinct yellow/orange border"
    ],
    helpLine: "14555"
  },
  {
    id: "pmsby",
    name: "PM Suraksha Bima Yojana (PMSBY)",
    nativeName: "प्रधानमंत्री सुरक्षा बीमा योजना",
    category: "Accident",
    description: "Accident insurance covering death or permanent disability due to an accident, at an extremely cheap rate of just ₹20 per year.",
    benefits: [
      "₹2,00,000 payout to your family in case of accidental death",
      "₹2,00,000 payout for loss of both eyes, hands, or feet",
      "₹1,00,000 payout for partial disability (loss of one eye or hand)",
      "Automatic renewal via auto-debit from your bank account"
    ],
    premiumText: "₹20 per year (Automatically cut from Bank Account in May)",
    eligibilityConditions: {
      minAge: 18,
      maxAge: 70
    },
    requiredDocuments: [
      "Savings Bank Account",
      "Aadhaar Card linked to Bank Account",
      "Consent form for automatic bank deduction"
    ],
    howToApply: [
      "Visit your bank branch where you have a savings account",
      "Fill out a simple 1-page PMSBY form with your nominee details",
      "Nominee is the family member who will receive money if something happens",
      "Tick the box allowing the bank to cut ₹20 every year automatically"
    ],
    helpLine: "1800-180-1111"
  },
  {
    id: "pmjjby",
    name: "PM Jeevan Jyoti Bima Yojana (PMJJBY)",
    nativeName: "प्रधानमंत्री जीवन ज्योति बीमा योजना",
    category: "Life",
    description: "Life insurance providing financial security to your family in case of death due to any reason (illness, disease, or natural causes).",
    benefits: [
      "₹2,00,000 lump sum payout to nominee if the insured person passes away",
      "No medical checkups required to enroll",
      "Covers death due to COVID-19, heart attack, cancer, or any disease",
      "Keeps your children and spouse secure from debts if you are not there"
    ],
    premiumText: "₹436 per year (Roughly ₹1.20 per day, auto-debited in May)",
    eligibilityConditions: {
      minAge: 18,
      maxAge: 50
    },
    requiredDocuments: [
      "Savings Bank Account",
      "Aadhaar Card",
      "Nominee Name and Nominee Aadhaar details"
    ],
    howToApply: [
      "Go to your bank or post office bank account branch",
      "Submit the PMJJBY declaration form",
      "Ensure you have at least ₹436 in your account in the month of May",
      "The scheme remains active as long as the account auto-debit consent is live"
    ],
    helpLine: "1800-110-001"
  },
  {
    id: "apy",
    name: "Atal Pension Yojana (APY)",
    nativeName: "अटल पेंशन योजना",
    category: "Pension",
    description: "Guaranteed monthly pension after retirement at 60 years of age, helping workers in the unorganized sector have a regular income.",
    benefits: [
      "Guaranteed pension of ₹1,000, ₹2,000, ₹3,000, ₹4,000, or ₹5,000 per month",
      "After your death, the same pension goes to your wife or husband",
      "After both pass away, the entire corpus (up to ₹8.5 Lakhs) is handed over to your children",
      "Govt also contributes to the pension pot for eligible subscribers"
    ],
    premiumText: "₹42 to ₹210 monthly (Depending on your age of joining, e.g. lower premium if joined at 18)",
    eligibilityConditions: {
      minAge: 18,
      maxAge: 40
    },
    requiredDocuments: [
      "Savings Bank Account",
      "Mobile Number",
      "Aadhaar Card"
    ],
    howToApply: [
      "Visit your local bank branch or use net banking",
      "Select your target pension amount (e.g. ₹3,000 or ₹5,000 per month)",
      "Set auto-debit frequency (Monthly, Quarterly, or Half-yearly)",
      "Keep saving until you reach 60 years, then collect your monthly pension"
    ],
    helpLine: "1800-180-1111"
  },
  {
    id: "sukanya",
    name: "Sukanya Samriddhi Yojana (SSY)",
    nativeName: "सुकन्या समृद्धि योजना",
    category: "Savings",
    description: "A highly rewarding government savings scheme for parents of girl children, to secure money for her future higher studies and marriage.",
    benefits: [
      "Highest interest rate among small savings (currently 8.2% tax-free)",
      "Accounts can be opened in any Post Office or commercial bank",
      "Requires very small minimum deposit of only ₹250 in a whole year",
      "Matures when the girl child turns 21 years old"
    ],
    premiumText: "Flexible savings (Minimum ₹250 up to ₹1.5 Lakhs per year)",
    eligibilityConditions: {
      maxAge: 10,
      gender: "Female",
      womenOnly: true
    },
    requiredDocuments: [
      "Birth Certificate of the girl child",
      "Aadhaar Card of the parent / guardian",
      "Passport photo of child and parent"
    ],
    howToApply: [
      "Walk into the nearest Indian Post Office or Government Bank branch",
      "Ask for a Sukanya Samriddhi account opening form",
      "Fill in the details and submit her Birth Certificate",
      "Deposit the initial ₹250 and receive a physical passbook to track savings"
    ],
    helpLine: "1800-266-6868"
  },
  {
    id: "pmfby",
    name: "PM Fasal Bima Yojana (Crop Insurance)",
    nativeName: "प्रधानमंत्री फसल बीमा योजना",
    category: "Crop",
    description: "Protects farmers against crop loss due to natural calamities, heavy rain, pests, diseases, droughts, or storms.",
    benefits: [
      "Covers crops from planting stage up to post-harvest storage loss",
      "Extremely low farmer premium (only 1.5% to 2% of total insurance value)",
      "Govt pays the rest of the heavy premium amount",
      "Claims are directly credited to the bank account without intermediate middlemen"
    ],
    premiumText: "1.5% for Rabi crops, 2.0% for Kharif crops, 5% for commercial crops",
    eligibilityConditions: {
      farmerOnly: true
    },
    requiredDocuments: [
      "Land Records / Patta / Land ownership receipt",
      "Sowing Certificate issued by local agricultural officer",
      "Canceled Cheque or Bank Passbook copy"
    ],
    howToApply: [
      "Go to the PMFBY portal or visit the local Co-operative Bank/CSC Center",
      "Provide land survey number and crop sowing details",
      "Pay the small farmer premium share before the cut-off date for that season",
      "In case of crop loss, report to the insurance company within 72 hours via the Crop Insurance App"
    ],
    helpLine: "1800-180-1551"
  }
];

export const UserPersonas: UserPersona[] = [
  {
    id: "persona-ramu",
    name: "Ramu Gowda",
    nativeName: "रामु गौड़ा",
    role: "Small-scale Farmer",
    avatar: "👨‍🌾",
    description: "Ramu is a 42-year-old farmer who grows ragi in a small dry land in Mandya. He has a wife, two daughters (aged 8 and 12), and an elderly mother. He does not understand English and fears bank procedures.",
    age: 42,
    gender: "Male",
    occupation: "Farming & Agriculture",
    income: "₹8,000",
    state: "Karnataka",
    rationCard: "BPL (Below Poverty Line)",
    aadhaar: true,
    farmer: true,
    disability: false,
    senior: false,
    recommendedSchemes: ["pmjay", "pmsby", "pmjjby", "apy", "sukanya", "pmfby"]
  },
  {
    id: "persona-meena",
    name: "Meena Devi",
    nativeName: "मीना देवी",
    role: "Street Flower Vendor",
    avatar: "👩‍🌾",
    description: "Meena sells marigold flowers on the roadside near a temple in Varanasi. She is 35, lives in a rented hut, and supports her paralyzed husband and disabled son. She has no formal schooling.",
    age: 35,
    gender: "Female",
    occupation: "Street Vendor / Flower Selling",
    income: "₹5,500",
    state: "Uttar Pradesh",
    rationCard: "Antyodaya Anna Yojana (AAY - Poorest of Poor)",
    aadhaar: true,
    farmer: false,
    disability: false,
    senior: false,
    recommendedSchemes: ["pmjay", "pmsby", "pmjjby", "apy"]
  },
  {
    id: "persona-deven",
    name: "Devenappa",
    nativeName: "देवणप्पा",
    role: "Retired Manual Labourer",
    avatar: "👴",
    description: "Devenappa is 73 years old, living alone in rural Maharashtra. He gets joint pains and often needs medical checkups. He has no regular pension and depends on local charities.",
    age: 73,
    gender: "Male",
    occupation: "Retired / Unorganized Manual Work",
    income: "₹3,000",
    state: "Maharashtra",
    rationCard: "BPL Yellow Card",
    aadhaar: true,
    farmer: false,
    disability: true,
    senior: true,
    recommendedSchemes: ["pmjay", "vay-vandana"]
  },
  {
    id: "persona-radha",
    name: "Radha Selvi",
    nativeName: "ராதா செல்வி",
    role: "Domestic Maid",
    avatar: "👩",
    description: "Radha works in three households doing sweeping and washing in Salem, Tamil Nadu. She has an infant daughter and is a single mother. She wants to save for her daughter's future education.",
    age: 26,
    gender: "Female",
    occupation: "Domestic Helper / Maid",
    income: "₹6,000",
    state: "Tamil Nadu",
    rationCard: "Priority Household Card (PHH)",
    aadhaar: true,
    farmer: false,
    disability: false,
    senior: false,
    recommendedSchemes: ["pmjay", "pmsby", "pmjjby", "apy", "sukanya"]
  }
];

export const RelatableStories: Story[] = [
  {
    id: "story-1",
    title: "Ramu's Accident: The Small Seed of Hope",
    schemeId: "pmsby",
    character: "Ramu the Farmer",
    accentColor: "emerald",
    slides: [
      {
        id: "s1-1",
        title: "Ramu's Daily Toil",
        subtitle: "A hard day in the fields",
        imagePrompt: "A happy Indian farmer wearing a turban working under the warm sun in a green ragi crop field with hills in the background.",
        character: "Ramu",
        description: "Ramu works hard in his green fields to buy food and books for his daughters. He earns a small daily income and lives happily.",
        illustrationType: "farm",
        lesson: "Every family's happiness depends on their healthy working hands."
      },
      {
        id: "s1-2",
        title: "The Accident",
        subtitle: "A sudden dark storm of worry",
        imagePrompt: "A tractor tilted slightly in a muddy field with an injured farmer holding his arm in pain, looked after by village friends.",
        character: "Ramu",
        description: "One evening, Ramu's tractor slips in the deep wet mud. Ramu falls and breaks his right hand badly. He cannot farm for six months.",
        illustrationType: "village",
        lesson: "Life can throw sudden surprises. Accidental injuries can stop our daily income instantly."
      },
      {
        id: "s1-3",
        title: "The Magic of ₹20",
        subtitle: "Small coin, massive protection",
        imagePrompt: "A friendly woman ASHA worker explaining a simple paper form with icons of coins and family shelter to a worried village family.",
        character: "Savitri (ASHA Worker)",
        description: "The village ASHA worker Savitri tells Ramu's wife not to cry. She reminds her that Ramu had ticked a box in the bank to pay ₹20 a year for PM Suraksha Bima.",
        illustrationType: "family",
        lesson: "Just ₹20 a year (PMSBY) protects your family from heavy debts when accidents happen."
      },
      {
        id: "s1-4",
        title: "Smiles Returned",
        subtitle: "Financial security in tough times",
        imagePrompt: "A cheerful Indian family standing outside their clean mud house holding a digital certificate, with a smiling doctor waving.",
        character: "Ramu's Family",
        description: "The bank directly transfers ₹1,00,000 disability claim to Ramu's account. This money pays for his operations, food, and school fees while his hand heals.",
        illustrationType: "family",
        lesson: "Insurance is not a scam; it is a shield that keeps your family warm during rainy days."
      }
    ]
  },
  {
    id: "story-2",
    title: "Meena's Golden Card: No Cash, Only Cure",
    schemeId: "pmjay",
    character: "Meena the Flower Vendor",
    accentColor: "orange",
    slides: [
      {
        id: "s2-1",
        title: "Meena's Garland",
        subtitle: "Fragrance and hard work",
        imagePrompt: "A smiling Indian woman stringing yellow marigold garlands at a busy colorful market stall, surrounded by baskets of roses.",
        character: "Meena",
        description: "Meena strings beautiful garlands of marigolds. She earns ₹150 every day. If she doesn't sell, her kitchen fire does not burn.",
        illustrationType: "village",
        lesson: "Daily wage earners work today to eat tomorrow. Sickness is their biggest threat."
      },
      {
        id: "s2-2",
        title: "Emergency at Night",
        subtitle: "A sudden chest pain",
        imagePrompt: "An elderly man lying on a bed inside a village hut, looking weak, with a worried woman holding his hand under a simple light bulb.",
        character: "Meena's Husband",
        description: "At midnight, Meena's husband complains of severe chest pain and breathlessness. The local doctor says he needs immediate heart surgery costing ₹1.5 Lakhs.",
        illustrationType: "hospital",
        lesson: "Private hospital bills can push families deep into lifetime poverty and debt."
      },
      {
        id: "s2-3",
        title: "The Golden Card Power",
        subtitle: "Ayushman Bharat PM-JAY",
        imagePrompt: "A large glowing golden card with the emblem of India on a desk, being accepted by a friendly receptionist wearing a white doctor coat.",
        character: "Ayushman Mitra desk",
        description: "Meena rushes him to the district hospital. At the entrance, she shows her Ayushman Bharat Golden Card to the officer. The officer registers him instantly without asking for a single rupee.",
        illustrationType: "hospital",
        lesson: "With Ayushman PM-JAY, show your card and get free cashless hospital care up to ₹5,00,000."
      },
      {
        id: "s2-4",
        title: "Safe and Sound",
        subtitle: "Going home without debts",
        imagePrompt: "A happy healthy husband walking out of a hospital lobby alongside his smiling wife Meena, both joining hands in a respectful Namaste.",
        character: "Meena & Husband",
        description: "Her husband undergoes successful heart surgery. He is discharged with free medicines. Meena goes back to selling flowers, completely debt-free!",
        illustrationType: "family",
        lesson: "Never sell your gold or land for hospital bills. Get your free Ayushman Card today!"
      }
    ]
  }
];

export const QuizQuestions: QuizQuestion[] = [
  {
    id: "q-1",
    question: "What is an Insurance Premium (किस्त)?",
    type: "text",
    options: [
      "A heavy tax paid to the local village head.",
      "A small regular money deposit you pay to protect your family from massive future costs.",
      "A fine you have to pay if you break a rules.",
      "Money you get back every day from a bank."
    ],
    correctOptionIndex: 1,
    explanation: "Premium is a small, easy payment (like ₹20 a year or ₹436 a year) that acts like a seed. You pay a tiny amount to get massive protection if a crisis hit."
  },
  {
    id: "q-2",
    question: "Who is a 'Nominee' (नामांकित व्यक्ति) in insurance?",
    type: "true_false",
    options: [
      "True: The trusted family member who gets the insurance money if the insured person passes away.",
      "False: The bank manager who takes your money away."
    ],
    correctOptionIndex: 0,
    explanation: "Nominee is the trusted family member (wife, son, daughter, or mother) you name in your form. They will get the financial support directly if you are not there."
  },
  {
    id: "q-3",
    question: "If a caller claims they are from your bank and asks for your OTP to activate 'Free Accident Insurance', what should you do?",
    type: "picture",
    options: [
      "Tell them the OTP immediately so you don't miss the free scheme.",
      "Give them your bank account card number and PIN instead.",
      "Hang up immediately! Real government officers and bank staff will NEVER ask for your OTP or Bank PIN.",
      "Ask them to call your child to take the OTP."
    ],
    correctOptionIndex: 2,
    explanation: "This is a dangerous scam! OTP is like the key to your house. Never share OTP or PIN with anyone over phone, even if they pretend to be bank managers."
  },
  {
    id: "q-4",
    question: "How much do you need to pay at the hospital if you have an Ayushman Golden Card?",
    type: "text",
    options: [
      "You have to pay half the money in cash.",
      "Absolutely ₹0. It is 100% cashless and paid by the government up to ₹5 Lakhs.",
      "You must pay first and ask for refund later.",
      "You have to give a gift to the doctor."
    ],
    correctOptionIndex: 1,
    explanation: "Ayushman Bharat is completely cashless. You do not need to give a single rupee at the counter for listed diseases. Just show your Golden Card."
  },
  {
    id: "q-5",
    question: "What is the annual cost (premium) of PM Suraksha Bima Yojana (Accident Insurance)?",
    type: "text",
    options: [
      "₹10,000 every year",
      "₹1,200 every year",
      "Just ₹20 per year (less than one cup of tea!)",
      "₹500 per month"
    ],
    correctOptionIndex: 2,
    explanation: "PM Suraksha Bima Yojana (PMSBY) costs only ₹20 per year. It is designed so even the poorest laborer can protect their family easily."
  }
];

export const ScamScenarios: ScamScenario[] = [
  {
    id: "scam-1",
    title: "The Urgently Expiring Card",
    scenario: "An agent calls you saying: 'Your Ayushman Card will be blocked in 1 hour! Tell me the OTP sent to your phone right now to keep it active!'",
    scamIndicator: "Creating extreme fear, urgency, and asking for OTP.",
    safetyAdvice: "Government cards never expire on a call, and officers never ask for OTPs over phone. Hang up instantly!",
    isScam: true
  },
  {
    id: "scam-2",
    title: "Panchayat Camp Card Printout",
    scenario: "A camp is organized inside the Gram Panchayat office by authorized ASHA workers printing Ayushman Cards. They ask for your Ration card and take your thumb fingerprint on a government device.",
    scamIndicator: "Official camp inside government building, public fingerprint on official device.",
    safetyAdvice: "This is a safe, authentic method to activate and print your Golden Card. Fully trust government-organized camps.",
    isScam: false
  },
  {
    id: "scam-3",
    title: "The 'Guaranteed Double Money' Scheme",
    scenario: "A smartly dressed man visits your home with a shiny brochure saying: 'Invest ₹5,000 cash with me today, and the government will give you ₹50,000 cash next month!'",
    scamIndicator: "No receipt given, too good to be true, asking for instant cash.",
    safetyAdvice: "Genuine government schemes never double cash in a month or take hand-to-hand cash. All payments go through banks. Do not give him money!",
    isScam: true
  },
  {
    id: "scam-4",
    title: "Common Service Center Enrollment",
    scenario: "You walk into a local computer shop with a 'Digital Seva CSC' banner. The operator asks for your Aadhaar card to check if your name is listed for free PM-JAY treatment.",
    scamIndicator: "Branded CSC Center, matching public service rates (usually ₹30 fee or free).",
    safetyAdvice: "Common Service Centers are government-approved digital kiosks. It is fully safe to share your Aadhaar there to check your eligibility.",
    isScam: false
  }
];
