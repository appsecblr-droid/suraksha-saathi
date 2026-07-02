import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

// Increase request size limit to handle uploaded image scans
app.use(express.json({ limit: "15mb" }));

// Lazy-initialized Gemini API client
let aiInstance: GoogleGenAI | null = null;

function getAi() {
  if (!aiInstance) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === "MY_GEMINI_API_KEY" || apiKey === "") {
      console.warn("WARNING: GEMINI_API_KEY is not configured or contains placeholder.");
      return null;
    }
    aiInstance = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiInstance;
}

// 1. API: Health Check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// 2. API: Explains an insurance concept with an analogy and a short story
app.post("/api/gemini/explain", async (req, res) => {
  const { concept, language = "English" } = req.body;

  if (!concept) {
    res.status(400).json({ error: "Concept is required." });
    return;
  }

  const ai = getAi();
  if (!ai) {
    // Provide high-quality offline/fallback responses if no API key is available
    res.json({
      explanation: `[Demo Mode] This is a simple explanation of "${concept}". In a village, everyone chips in a small amount of money into a collective pot. If someone falls sick, money from this pot is used to help them. This small payment is called a Premium.`,
      story: `Ramu, a small-scale farmer in Mandya, paid a small annual premium of ₹330 for PMSBY. When he injured his hand in a tractor accident, the scheme provided ₹2,00,000 for his medical recovery, keeping his family out of debt.`,
      demo: true
    });
    return;
  }

  try {
    const prompt = `Explain the insurance concept "${concept}" to a low-literacy Indian villager or daily-wage earner in a warm, simple, supportive manner.
Language to write the response: ${language}.
Your explanation MUST follow this exact format:
1. "MENTOR EXPLANATION": A very simple explanation of "${concept}" using a concrete village or agricultural analogy. Do not use financial jargon. Speak like a friendly ASHA worker or family elder.
2. "RELATABLE STORY": A short 3-sentence story of a character (like Ramu the farmer, Savita the weaver, or Meena the flower vendor) demonstrating this concept in action in an Indian village. Keep it inspiring, simple, and realistic.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are Suraksha Saathi's wise, compassionate village mentor. You speak in simple local Indian languages, explaining insurance to first-time smartphone users and people who struggle with financial terms.",
        temperature: 0.7,
      }
    });

    const text = response.text || "";
    // Let's parse the response into Explanation and Story
    let explanation = text;
    let story = "";

    if (text.includes("RELATABLE STORY")) {
      const parts = text.split(/RELATABLE STORY:?|2\./i);
      explanation = parts[0].replace(/MENTOR EXPLANATION:?|1\./gi, "").trim();
      story = parts[1] ? parts[1].trim() : "";
    }

    res.json({ explanation, story });
  } catch (error: any) {
    console.error("Error calling Gemini API:", error);
    res.status(500).json({ error: error.message || "Failed to generate explanation" });
  }
});

// 3. API: Interactive AI Chatbot for 24/7 Questions
app.post("/api/gemini/chat", async (req, res) => {
  const { message, history = [], language = "English" } = req.body;

  if (!message) {
    res.status(400).json({ error: "Message is required." });
    return;
  }

  const ai = getAi();
  if (!ai) {
    // Graceful fallback for demo mode
    let fallbackReply = `Namaste! I am your Suraksha Saathi mentor. [Demo Mode] I can guide you about Ayushman Bharat, PM Suraksha Bima Yojana, and other schemes. To get live answers, please set your GEMINI_API_KEY in the Secrets panel. For now, try asking me about 'Ayushman Card' or check your eligibility in the checker tab!`;
    const msgLower = message.toLowerCase();
    if (msgLower.includes("ayushman") || msgLower.includes("health") || msgLower.includes("bimar")) {
      fallbackReply = `Ayushman Bharat provides free hospital treatment up to ₹5 Lakhs per family every year. You do not need to pay anything at the hospital. Just show your Golden Card!`;
    } else if (msgLower.includes("accident") || msgLower.includes("suraksha")) {
      fallbackReply = `PM Suraksha Bima Yojana (PMSBY) costs only ₹20 per year (less than a cup of tea!) and gives ₹2 Lakhs to your family if you meet with a serious accident.`;
    } else if (msgLower.includes("pension") || msgLower.includes("atal")) {
      fallbackReply = `Atal Pension Yojana (APY) guarantees a monthly pension of ₹1,000 to ₹5,000 after you reach 60 years of age, depending on your small monthly savings now.`;
    }
    res.json({ reply: fallbackReply, demo: true });
    return;
  }

  try {
    // Format the conversation history into the required structure
    // We will append a system instruction and user query.
    const systemInstruction = `You are Suraksha Saathi, a caring and knowledgeable village insurance mentor and advisor. 
Your goal is to educate first-time smartphone users, rural citizens, women, farmers, and daily-wage workers in India about insurance and government schemes.
The user is talking to you in: ${language}. Please respond in ${language}.
Rules:
1. Speak with extreme simplicity, empathy, and patience.
2. Avoid financial jargon. Never say "deductible", "co-pay", "amortization" or "liability" without immediately translating them to words like 'your share of cost', 'agreement' or 'family protection'.
3. Use concrete visual examples, like seeds, water pots, village community support, or farming.
4. Encourage them that government insurance is safe, genuine, and is meant to protect their children and elders.
5. If they ask about scams, explain that a genuine officer will never ask for their OTP or ATM PIN.
6. Keep answers short and concise so they are easy to read and can be spoken out loud.`;

    const chatHistory = history.map((h: any) => ({
      role: h.role === "user" ? "user" as const : "model" as const,
      parts: [{ text: h.text }]
    }));

    // Add current user prompt
    chatHistory.push({
      role: "user" as const,
      parts: [{ text: message }]
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: chatHistory,
      config: {
        systemInstruction,
        temperature: 0.6,
      }
    });

    res.json({ reply: response.text });
  } catch (error: any) {
    console.error("Chatbot API Error:", error);
    res.status(500).json({ error: error.message || "Failed to process chat" });
  }
});

// 4. API: OCR and Document scan explanation (Image understanding)
app.post("/api/gemini/scan", async (req, res) => {
  const { imageBase64, mimeType = "image/jpeg", language = "English" } = req.body;

  if (!imageBase64) {
    res.status(400).json({ error: "Image data is required." });
    return;
  }

  const ai = getAi();
  if (!ai) {
    res.json({
      documentType: "Ayushman Bharat Golden Card (Demo)",
      isGenuine: "Highly Likely Genuine",
      explanation: "[Demo Mode] This card is a genuine Ayushman Bharat PM-JAY Card. It belongs to Ramesh Kumar. It gives Ramesh and his family access to free medical treatments up to ₹5,00,000 per year at any government or listed private hospital in India.",
      actionItems: [
        "Keep this card safe. Do not share your card QR code or OTP with strangers.",
        "Take it with you whenever you visit a hospital for treatment.",
        "Show this card at the 'Ayushman Mitra' desk inside the hospital for cashless admission."
      ],
      demo: true
    });
    return;
  }

  try {
    const imagePart = {
      inlineData: {
        mimeType,
        data: imageBase64,
      }
    };

    const textPart = {
      text: `Analyze this image which is a document, card, letter, form, or hospital bill uploaded by a citizen in India.
Identify what kind of document it is, check if it seems genuine or a common scam notice, and explain what it means in extremely simple, friendly terms for a low-literacy user.
Response language: ${language}.

Respond strictly in the following JSON structure:
{
  "documentType": "Short name of the document identified (e.g. Ayushman Card, Hospital Bill, PMSBY Enrollment Form, Fake Agent Notice)",
  "isGenuine": "Genuine / Fake Scam / Unclear - explain why in 1 simple sentence",
  "explanation": "A simple 3-sentence explanation of what this document does, what benefits it gives them, or if it is a scam to watch out for.",
  "actionItems": [
    "Step 1 to do with this document in simple words",
    "Step 2 to do with this document",
    "Step 3 warning or tip"
  ]
}`
    };

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: [imagePart, textPart],
      config: {
        responseMimeType: "application/json",
        systemInstruction: "You are Suraksha Saathi's smart document reader. You look at cards, bills, and government letters, and explain them to simple villagers so they are not cheated.",
        temperature: 0.2,
      }
    });

    const parsedResult = JSON.parse(response.text || "{}");
    res.json(parsedResult);
  } catch (error: any) {
    console.error("OCR Document Scan API Error:", error);
    res.status(500).json({ error: error.message || "Failed to analyze document" });
  }
});

// 5. API: Nearby government service centers, CSC centers and medical locations
app.get("/api/nearby", (req, res) => {
  // Return list of mock services with realistic locations for our maps locator
  const mockCenters = [
    {
      id: "csc-1",
      name: "Pragati Common Service Center (CSC)",
      type: "CSC Center",
      address: "Near Panchayat Office, Village Square, Mandya, Karnataka",
      phone: "+91 94812 34567",
      distance: "0.8 km",
      lat: 12.5218,
      lng: 76.8951,
      services: ["Ayushman Card Printing", "PMJJBY/PMSBY Enrollment", "Ration Card Linking"]
    },
    {
      id: "csc-2",
      name: "Saraswathi CSC & Digital Seva",
      type: "CSC Center",
      address: "Opposite High School, Bus Stand Road, Maddur, Karnataka",
      phone: "+91 94822 98765",
      distance: "3.4 km",
      lat: 12.5841,
      lng: 77.0438,
      services: ["Atal Pension Yojana Setup", "Sukanya Samriddhi Openings", "PM Kisan Registry"]
    },
    {
      id: "hosp-1",
      name: "District Government Hospital (Ayushman listed)",
      type: "Government Hospital",
      address: "Hospital Road, Mandya, Karnataka",
      phone: "+91 82322 21055",
      distance: "1.5 km",
      lat: 12.5255,
      lng: 76.9012,
      services: ["Ayushman Bharat Cashless Desk", "24x7 Emergency", "Maternity & Child Care"]
    },
    {
      id: "hosp-2",
      name: "Sri Lakshmi Multi-Speciality Clinic",
      type: "Private Listed Hospital",
      address: "M.C. Road, Mandya, Karnataka",
      phone: "+91 82322 24040",
      distance: "2.1 km",
      lat: 12.5312,
      lng: 76.8995,
      services: ["Ayushman Cashless Operations", "Pediatrics", "Fever Clinic"]
    },
    {
      id: "camp-1",
      name: "Gram Panchayat Bima Suraksha Camp",
      type: "Insurance Enrollment Camp",
      address: "Community Hall, Guttalu Village, Mandya",
      phone: "ASHA Worker Kavitha (+91 98450 11223)",
      distance: "0.2 km",
      lat: 12.5101,
      lng: 76.8845,
      services: ["Instant PMSBY Sign-up (₹20)", "PMJJBY Auto-debit Consent", "Free Health Checkup"]
    }
  ];

  res.json(mockCenters);
});

// Serve frontend assets
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Suraksha Saathi Server running on port ${PORT}`);
  });
}

startServer();
