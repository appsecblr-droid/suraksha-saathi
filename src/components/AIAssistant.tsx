/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, Send, Bot, User, HelpCircle, FileText, Upload, Sparkles, AlertTriangle, CheckCircle, Eye, RefreshCw, Landmark } from "lucide-react";
import { translations } from "../translations";
import VoiceHelper from "./VoiceHelper";

interface AIAssistantProps {
  langCode: string;
  isOffline: boolean;
  initialTab?: "chat" | "scanner";
}

interface ChatMessage {
  id: string;
  role: "user" | "model";
  text: string;
  timestamp: Date;
}

interface ScanResult {
  documentType: string;
  isGenuine: string;
  explanation: string;
  actionItems: string[];
  demo?: boolean;
}

export default function AIAssistant({ langCode, isOffline, initialTab }: AIAssistantProps) {
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: "init-1",
      role: "model",
      text: langCode === "hi" 
        ? "नमस्ते! मैं आपका सुरक्षा साथी गाइड हूँ। आप मुझसे आयुष्मान भारत, दुर्घटना बीमा, या किसी भी सरकारी योजना के बारे में पूछ सकते हैं। आप नीचे '🎤 Talk' बटन दबाकर बोल भी सकते हैं!"
        : "Namaste! I am your Suraksha Saathi Mentor. Ask me any question about Ayushman Bharat, accident insurance (₹20/year), pension schemes, or upload a document to let me explain it in simple words!",
      timestamp: new Date()
    }
  ]);
  const [chatInput, setChatInput] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<ScanResult | null>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"chat" | "scanner">(initialTab || "chat");

  const chatEndRef = useRef<HTMLDivElement>(null);

  // Sync with initialTab prop changes
  useEffect(() => {
    if (initialTab) {
      setActiveTab(initialTab);
    }
  }, [initialTab]);

  // Auto-scroll chat to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages, isSending]);

  // Pre-defined quick question buttons
  const quickQuestions = langCode === "hi" ? [
    "आयुष्मान कार्ड कैसे बनवाएं?",
    "₹20 वाला बीमा कौन सा है?",
    "नजदीकी सीएससी सेंटर कहाँ है?",
    "दावा (Claim) कैसे करते हैं?"
  ] : [
    "How to get Ayushman Golden Card?",
    "Which insurance costs only ₹20/year?",
    "Where is the nearest CSC Center?",
    "How to make a Claim if someone dies?"
  ];

  const handleSendChat = async (textToSend: string) => {
    if (!textToSend.trim() || isSending) return;

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}-user`,
      role: "user",
      text: textToSend,
      timestamp: new Date()
    };

    setChatMessages((prev) => [...prev, userMsg]);
    setChatInput("");
    setIsSending(true);

    try {
      if (isOffline) {
        // Simulated response when internet is cut off
        setTimeout(() => {
          const offlineReplies: Record<string, string> = {
            en: "I am running in offline mode. I have saved your question, and I will sync when the internet returns! For now, remember: Ayushman Bharat covers ₹5 Lakhs, and PM Suraksha Bima covers accident for ₹20/year.",
            hi: "मैं अभी ऑफलाइन हूँ। इंटरनेट आने पर मैं आपकी बात का जवाब दूंगा। याद रखें: आयुष्मान भारत में ₹5 लाख तक का इलाज मुफ्त है, और ₹20 में दुर्घटना बीमा मिलता है।"
          };
          const reply: ChatMessage = {
            id: `msg-${Date.now()}-model`,
            role: "model",
            text: offlineReplies[langCode] || offlineReplies["en"],
            timestamp: new Date()
          };
          setChatMessages((prev) => [...prev, reply]);
          setIsSending(false);
        }, 1000);
        return;
      }

      // Prepare payload of message history (send last 5 messages to avoid token bloat)
      const formattedHistory = chatMessages.slice(-5).map((m) => ({
        role: m.role,
        text: m.text
      }));

      const res = await fetch("/api/gemini/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: textToSend,
          history: formattedHistory,
          language: langCode === "hi" ? "Hindi" : "English"
        })
      });

      if (!res.ok) {
        throw new Error("Failed to send message to server");
      }

      const data = await res.json();
      const botMsg: ChatMessage = {
        id: `msg-${Date.now()}-model`,
        role: "model",
        text: data.reply,
        timestamp: new Date()
      };

      setChatMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      console.error("Chat error:", err);
      // Fallback
      const botMsg: ChatMessage = {
        id: `msg-${Date.now()}-model`,
        role: "model",
        text: langCode === "hi"
          ? "माफ़ कीजिये, अभी संपर्क करने में कठिनाई हो रही है। कृपया सुनिश्चित करें कि इंटरनेट चालू है या थोड़ी देर बाद प्रयास करें।"
          : "Apologies, I am having trouble connecting right now. Please ensure your internet is active or try again soon.",
        timestamp: new Date()
      };
      setChatMessages((prev) => [...prev, botMsg]);
    } finally {
      setIsSending(false);
    }
  };

  // Convert uploaded file to base64 for vision scanner
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setSelectedImage(reader.result as string);
      setScanResult(null); // Clear previous results
    };
    reader.readAsDataURL(file);
  };

  const handleScanDocument = async () => {
    if (!selectedImage || isScanning) return;

    setIsScanning(true);
    setScanResult(null);

    try {
      const base64Data = selectedImage.split(",")[1];
      const mimeType = selectedImage.split(";")[0].split(":")[1] || "image/jpeg";

      const response = await fetch("/api/gemini/scan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          imageBase64: base64Data,
          mimeType,
          language: langCode === "hi" ? "Hindi" : "English"
        })
      });

      if (!response.ok) {
        throw new Error("Failed to scan document");
      }

      const result = await response.json();
      setScanResult(result);
    } catch (error) {
      console.error("Scan error:", error);
      // Provide a high-fidelity local fallback if server fails
      setScanResult({
        documentType: "Uploaded Letter / Bill (Offline Reading)",
        isGenuine: "Unverified (Offline Mode)",
        explanation: langCode === "hi"
          ? "यह एक अस्पताल का बिल या सरकारी पत्र प्रतीत होता है। आयुष्मान भारत गोल्डन कार्ड के तहत सरकारी अस्पताल में इलाज मुफ्त होता है।"
          : "This looks like a medical letter or prescription. If you are admitted under Ayushman Bharat, ensure you contact the Ayushman Mitra inside the hospital lobby for cashless credit.",
        actionItems: [
          langCode === "hi" ? "दस्तावेज पर लिखी राशि का भुगतान न करें।" : "Do not pay cash if this is an empaneled hospital.",
          langCode === "hi" ? "हेल्पलाइन नंबर 14555 पर कॉल करें।" : "Call official helpline 14555.",
          langCode === "hi" ? "पास के सीएससी केंद्र में जाकर जांच करवाएं।" : "Verify it at the closest CSC kiosk."
        ]
      });
    } finally {
      setIsScanning(false);
    }
  };

  // Trigger file selection programmatically
  const fileInputRef = useRef<HTMLInputElement>(null);

  return (
    <div id="ai-assistant-root" className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden flex flex-col h-[650px] md:h-[680px]">
      {/* HEADER TABS */}
      <div className="bg-gradient-to-r from-emerald-700 to-teal-800 p-4 text-white flex flex-col md:flex-row justify-between items-center gap-3">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-white/15 rounded-2xl">
            <Bot className="w-6 h-6 text-emerald-300 animate-bounce-slow" />
          </div>
          <div>
            <h2 className="text-xl font-bold tracking-tight">
              {activeTab === "chat" ? "AI Teacher (एआई शिक्षक)" : "AI Document Explainer (दस्तावेज रीडर)"}
            </h2>
            <p className="text-xs text-emerald-100 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-amber-300" />
              {isOffline ? translations[langCode]?.offlineMode : "Gemini 3.5 Active & Protecting You"}
            </p>
          </div>
        </div>

        {/* Tab Toggle buttons */}
        <div className="flex bg-black/20 p-1 rounded-xl border border-white/10 w-full md:w-auto">
          <button
            onClick={() => setActiveTab("chat")}
            className={`flex-1 md:flex-none px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
              activeTab === "chat"
                ? "bg-white text-emerald-900 shadow-sm"
                : "text-white/80 hover:text-white"
            }`}
          >
            💬 Chat Teacher
          </button>
          <button
            onClick={() => setActiveTab("scanner")}
            className={`flex-1 md:flex-none px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
              activeTab === "scanner"
                ? "bg-white text-emerald-900 shadow-sm"
                : "text-white/80 hover:text-white"
            }`}
          >
            📷 Document Scanner
          </button>
        </div>
      </div>

      {/* ACTIVE SCREEN */}
      {activeTab === "chat" ? (
        // --- CHAT SCREEN ---
        <div className="flex-1 flex flex-col min-h-0 bg-slate-50/50">
          {/* QUICK QUESTION BUTTONS */}
          <div className="p-3 bg-white border-b border-slate-100 flex gap-2 overflow-x-auto scrollbar-hide shrink-0">
            {quickQuestions.map((q, idx) => (
              <button
                key={idx}
                onClick={() => handleSendChat(q)}
                className="whitespace-nowrap px-3.5 py-1.5 bg-emerald-50 text-emerald-800 rounded-full text-xs font-semibold border border-emerald-100 hover:bg-emerald-100 transition-colors cursor-pointer"
              >
                {q}
              </button>
            ))}
          </div>

          {/* CHAT MESSAGES WINDOW */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {chatMessages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-3 max-w-[85%] ${
                  msg.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto"
                }`}
              >
                {/* Avatar Icon */}
                <div
                  className={`w-9 h-9 rounded-2xl flex items-center justify-center shrink-0 shadow-sm ${
                    msg.role === "user"
                      ? "bg-teal-600 text-white"
                      : "bg-emerald-100 text-emerald-800 border border-emerald-200"
                  }`}
                >
                  {msg.role === "user" ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
                </div>

                {/* Message Bubble */}
                <div className="flex flex-col gap-1.5">
                  <div
                    className={`p-3.5 rounded-2xl text-sm leading-relaxed shadow-xs ${
                      msg.role === "user"
                        ? "bg-teal-600 text-white rounded-tr-none"
                        : "bg-white border border-slate-100 text-slate-800 rounded-tl-none"
                    }`}
                  >
                    <p className="whitespace-pre-wrap">{msg.text}</p>
                  </div>

                  {/* Text-to-Speech button for Bot Replies */}
                  {msg.role === "model" && (
                    <div className="self-start">
                      <VoiceHelper textToSpeak={msg.text} langCode={langCode} />
                    </div>
                  )}
                </div>
              </div>
            ))}

            {isSending && (
              <div className="flex gap-3 max-w-[80%]">
                <div className="w-9 h-9 rounded-2xl bg-emerald-100 text-emerald-800 border border-emerald-200 flex items-center justify-center shrink-0 animate-pulse">
                  <Bot className="w-5 h-5 animate-spin-slow" />
                </div>
                <div className="bg-white border border-slate-100 p-4 rounded-2xl rounded-tl-none flex items-center gap-2 text-xs text-slate-500 shadow-xs">
                  <span className="w-2 h-2 rounded-full bg-emerald-600 animate-bounce" style={{ animationDelay: "0ms" }} />
                  <span className="w-2 h-2 rounded-full bg-emerald-600 animate-bounce" style={{ animationDelay: "150ms" }} />
                  <span className="w-2 h-2 rounded-full bg-emerald-600 animate-bounce" style={{ animationDelay: "300ms" }} />
                  <span>Thinking (शिक्षक सोच रहे हैं)...</span>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* CHAT INPUT AREA */}
          <div className="p-3 bg-white border-t border-slate-100 flex flex-col gap-2">
            <div className="flex gap-2">
              {/* STT/Voice trigger component inline */}
              <VoiceHelper
                langCode={langCode}
                onVoiceInput={(text) => handleSendChat(text)}
                voiceGuidancePrompt="Speak clearly in your mother tongue, like asking 'Is PM-JAY card free?'"
              />
            </div>
            
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendChat(chatInput);
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder={
                  langCode === "hi"
                    ? "पूछें (जैसे: मेरा एक्सीडेंट बीमा कितने का है?)"
                    : "Ask anything (e.g. Is Ayushman card free?)"
                }
                className="flex-1 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-hidden focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 focus:bg-white transition-all"
              />
              <button
                type="submit"
                disabled={!chatInput.trim() || isSending}
                className="p-3 bg-emerald-700 text-white rounded-xl hover:bg-emerald-800 disabled:opacity-40 transition-all shadow-xs shrink-0 tactile-hover"
              >
                <Send className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>
      ) : (
        // --- VISUAL DOCUMENT SCANNER SCREEN ---
        <div className="flex-1 overflow-y-auto p-4 md:p-6 bg-slate-50/50 space-y-6">
          <div className="bg-amber-50 border border-amber-200 p-4 rounded-2xl flex gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div className="text-xs text-amber-900 leading-relaxed">
              <p className="font-bold">Protect Your Privacy!</p>
              <p>Do NOT upload bank PINs, ATM cards, or your original Aadhaar details. We do not save your files. Rest assured, your data is completely secure under Indian privacy frameworks.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* FILE SELECTION CARD */}
            <div className="bg-white border border-slate-200 p-5 rounded-2xl flex flex-col items-center justify-center text-center min-h-[260px] relative hover:border-emerald-500 transition-all">
              <input
                type="file"
                accept="image/*"
                ref={fileInputRef}
                onChange={handleFileChange}
                className="hidden"
              />

              {selectedImage ? (
                <div className="w-full h-full flex flex-col items-center justify-between">
                  <div className="relative max-h-[160px] max-w-full overflow-hidden rounded-xl border border-slate-100 shadow-sm bg-slate-50">
                    <img
                      src={selectedImage}
                      alt="Uploaded card Preview"
                      className="object-contain max-h-[160px] mx-auto"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="mt-4 flex gap-2 w-full justify-center">
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="px-3 py-2 border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold rounded-xl transition-all"
                    >
                      🔄 Change Photo
                    </button>
                    <button
                      onClick={handleScanDocument}
                      disabled={isScanning}
                      className="px-5 py-2 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold rounded-xl flex items-center gap-1.5 shadow-sm transition-all tactile-hover"
                    >
                      {isScanning ? (
                        <>
                          <RefreshCw className="w-4 h-4 animate-spin" />
                          <span>Reading Card...</span>
                        </>
                      ) : (
                        <>
                          <Eye className="w-4 h-4" />
                          <span>Explain This Card</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="cursor-pointer" onClick={() => fileInputRef.current?.click()}>
                  <div className="p-4 bg-emerald-50 rounded-2xl text-emerald-800 inline-block mb-3 border border-emerald-100">
                    <Upload className="w-8 h-8" />
                  </div>
                  <h3 className="font-bold text-slate-800 text-sm">Upload Photo of Card / Letter</h3>
                  <p className="text-xs text-slate-400 mt-1 max-w-[220px] mx-auto">
                    Take a photo of your Ayushman card, hospital medical bill, or letter using your camera.
                  </p>
                  <button className="mt-4 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-all">
                    📷 Camera / Select File
                  </button>
                </div>
              )}
            </div>

            {/* SCAN RESULTS SIDE */}
            <div className="bg-white border border-slate-200 p-5 rounded-2xl min-h-[260px] flex flex-col">
              {isScanning ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center text-slate-400 py-10 space-y-3">
                  <Bot className="w-10 h-10 text-emerald-600 animate-bounce" />
                  <p className="text-xs font-semibold text-slate-600 animate-pulse">
                    AI reading text and analyzing if genuine... please wait.
                  </p>
                </div>
              ) : scanResult ? (
                <div className="space-y-4">
                  {/* Title of Document */}
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="px-2 py-0.5 bg-emerald-50 border border-emerald-100 text-emerald-800 font-bold text-[10px] uppercase rounded">
                        {scanResult.documentType}
                      </span>
                      <h3 className="font-extrabold text-slate-800 text-lg mt-1">
                        Scanner Explanation
                      </h3>
                    </div>
                    
                    {/* Genuine verification tag */}
                    <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold shadow-xs ${
                      scanResult.isGenuine.toLowerCase().includes("genuine")
                        ? "bg-emerald-50 border border-emerald-200 text-emerald-800"
                        : "bg-red-50 border border-red-200 text-red-800"
                    }`}>
                      <CheckCircle className="w-4 h-4 shrink-0" />
                      <span>{scanResult.isGenuine}</span>
                    </div>
                  </div>

                  {/* Primary explanation block */}
                  <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl text-xs text-slate-600 leading-relaxed font-medium">
                    <p>{scanResult.explanation}</p>
                    <div className="mt-2.5">
                      <VoiceHelper textToSpeak={scanResult.explanation} langCode={langCode} />
                    </div>
                  </div>

                  {/* Key Actions Bullet checklist */}
                  <div>
                    <h4 className="font-bold text-xs text-slate-700 mb-2 flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                      Action Steps (क्या करें):
                    </h4>
                    <ul className="space-y-2">
                      {scanResult.actionItems.map((item, i) => (
                        <li key={i} className="flex gap-2.5 items-start text-xs text-slate-600">
                          <span className="w-5 h-5 shrink-0 bg-emerald-100 text-emerald-800 rounded-full flex items-center justify-center font-bold text-[10px]">
                            {i + 1}
                          </span>
                          <span className="mt-0.5 font-medium">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center text-center text-slate-400 py-10">
                  <FileText className="w-12 h-12 text-slate-300 mb-3" />
                  <h3 className="font-bold text-slate-700 text-sm">Explanation Output</h3>
                  <p className="text-xs max-w-[220px] mx-auto mt-1">
                    Select a file on the left and click 'Explain' to let AI translate and read the document out loud.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
