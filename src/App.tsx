/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { 
  Sparkles, 
  MapPin, 
  ShieldCheck, 
  BookOpen, 
  Trophy, 
  Camera, 
  HelpCircle, 
  Eye, 
  Accessibility, 
  Moon, 
  Wifi, 
  WifiOff, 
  Users, 
  ChevronRight, 
  Bot, 
  TrendingUp, 
  Smartphone, 
  UserPlus
} from "lucide-react";

import { IndianLanguages, translations } from "./translations";
import { SupportedSchemes, UserPersonas } from "./data";

// Sub-components
import VoiceHelper from "./components/VoiceHelper";
import AIAssistant from "./components/AIAssistant";
import EligibilityChecker from "./components/EligibilityChecker";
import Quizzes from "./components/Quizzes";
import Storytelling from "./components/Storytelling";
import ScamGame from "./components/ScamGame";
import Dashboards from "./components/Dashboards";
import NearbyServices from "./components/NearbyServices";

export default function App() {
  const [langCode, setLangCode] = useState<string>(() => {
    const saved = localStorage.getItem("suraksha_lang");
    return saved || "en";
  });

  const [fontSize, setFontSize] = useState<"normal" | "large" | "extra-large">("normal");
  const [isHighContrast, setIsHighContrast] = useState(false);
  const [isOffline, setIsOffline] = useState(false);
  const [activeTab, setActiveTab] = useState<string>("home");

  // Save language preference
  useEffect(() => {
    localStorage.setItem("suraksha_lang", langCode);
  }, [langCode]);

  // Determine text-size classes based on font-sizing state
  const getFontSizeClass = () => {
    switch (fontSize) {
      case "large":
        return "text-base md:text-lg";
      case "extra-large":
        return "text-lg md:text-xl";
      default:
        return "text-xs md:text-sm";
    }
  };

  const getHeadingSizeClass = () => {
    switch (fontSize) {
      case "large":
        return "text-xl md:text-2xl";
      case "extra-large":
        return "text-2xl md:text-3xl";
      default:
        return "text-lg md:text-xl";
    }
  };

  const getSubHeadingSizeClass = () => {
    switch (fontSize) {
      case "large":
        return "text-base md:text-base";
      case "extra-large":
        return "text-lg md:text-lg";
      default:
        return "text-[11px] md:text-xs";
    }
  };

  return (
    <div 
      id="app-root-container"
      className={`min-h-screen pb-16 flex flex-col transition-colors duration-300 ${
        isHighContrast ? "high-contrast-mode" : "bg-[#FAF8F5]"
      }`}
    >
      {/* 1. TOP ACCESSBILITY BAR */}
      <div 
        id="top-accessibility-bar" 
        className="bg-slate-900 text-white py-2 px-4 flex flex-wrap justify-between items-center gap-3 border-b border-white/5 relative z-40 print:hidden"
      >
        <div className="flex items-center gap-3">
          <span className="text-[10px] font-black uppercase tracking-widest text-emerald-400 flex items-center gap-1">
            <Accessibility className="w-3.5 h-3.5" />
            Elders & Senior Care Active (वरिष्ठ सुरक्षा चालू है)
          </span>
        </div>

        {/* CONTROLS */}
        <div className="flex items-center gap-4 text-xs">
          
          {/* OFFLINE TOGGLE */}
          <button
            id="offline-toggle-btn"
            onClick={() => setIsOffline(!isOffline)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full font-extrabold text-[10px] uppercase transition-all shadow-2xs cursor-pointer ${
              isOffline 
                ? "bg-rose-600 text-white animate-pulse" 
                : "bg-white/10 hover:bg-white/15 text-slate-300"
            }`}
          >
            {isOffline ? (
              <>
                <WifiOff className="w-3.5 h-3.5 text-rose-300" />
                <span>Offline Mode (ऑफलाइन है)</span>
              </>
            ) : (
              <>
                <Wifi className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                <span>Connected (इंटरनेट चालू है)</span>
              </>
            )}
          </button>

          {/* FONT SIZE SWAP */}
          <div className="flex items-center gap-1 bg-white/10 p-0.5 rounded-lg border border-white/5">
            <button
              onClick={() => setFontSize("normal")}
              className={`px-2.5 py-1 rounded-md font-bold text-[10px] transition-all cursor-pointer ${
                fontSize === "normal" ? "bg-white text-slate-950 shadow-xs" : "text-slate-300 hover:text-white"
              }`}
            >
              अ (Normal)
            </button>
            <button
              onClick={() => setFontSize("large")}
              className={`px-2.5 py-1 rounded-md font-bold text-xs transition-all cursor-pointer ${
                fontSize === "large" ? "bg-white text-slate-950 shadow-xs" : "text-slate-300 hover:text-white"
              }`}
            >
              अ+ (Large)
            </button>
            <button
              onClick={() => setFontSize("extra-large")}
              className={`px-2.5 py-1 rounded-md font-black text-sm transition-all cursor-pointer ${
                fontSize === "extra-large" ? "bg-white text-slate-950 shadow-xs" : "text-slate-300 hover:text-white"
              }`}
            >
              अ++ (Senior)
            </button>
          </div>

          {/* HIGH CONTRAST */}
          <button
            id="high-contrast-toggle"
            onClick={() => setIsHighContrast(!isHighContrast)}
            className={`p-1.5 rounded-lg border cursor-pointer transition-all ${
              isHighContrast 
                ? "bg-white text-slate-950 border-white" 
                : "border-white/20 text-slate-300 hover:text-white hover:bg-white/5"
            }`}
            title="High contrast for color blind and seniors"
          >
            <Moon className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 2. APP LOGO AND HEADER SECTION */}
      <header id="main-app-header" className="bg-white border-b border-slate-150 py-4 px-4 md:px-8 shadow-2xs print:hidden">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          
          {/* BRAND TITLE LOGO */}
          <div 
            id="app-brand-identity" 
            onClick={() => setActiveTab("home")} 
            className="flex items-center gap-3.5 cursor-pointer select-none"
          >
            <div className="p-3 bg-gradient-to-br from-emerald-600 to-teal-800 text-white rounded-3xl shadow-md font-black text-2xl relative">
              🛡️
              <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-yellow-500 rounded-full border border-white animate-pulse" />
            </div>
            <div>
              <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-1.5">
                <span>{translations[langCode]?.appName}</span>
                <span className="text-xs bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full font-bold uppercase border border-emerald-200">
                  Government Welfare PWA
                </span>
              </h1>
              <p className="text-[10px] md:text-xs text-slate-500 font-semibold leading-none mt-1">
                Your Trustworthy Guide against Life's Uncertainties • भारत सरकार की योजना गाइड
              </p>
            </div>
          </div>

          {/* LANGUAGE SELECT DICTIONARY */}
          <div id="language-selection-header" className="flex items-center gap-2.5">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest hidden sm:inline">
              Language / भाषा:
            </span>
            <select
              id="language-select-dropdown"
              value={langCode}
              onChange={(e) => setLangCode(e.target.value)}
              className="bg-slate-50 border-2 border-slate-200 text-slate-800 px-4 py-2 rounded-xl text-xs font-extrabold focus:outline-hidden focus:border-emerald-600 transition-all cursor-pointer shadow-2xs"
            >
              {IndianLanguages.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.nativeName} ({lang.name})
                </option>
              ))}
            </select>
          </div>
        </div>
      </header>

      {/* OFFLINE ACTION BANNER */}
      {isOffline && (
        <div id="offline-alert-banner" className="bg-rose-600 text-white px-4 py-2.5 font-bold text-xs text-center flex items-center justify-center gap-2 animate-pulse print:hidden">
          <WifiOff className="w-4 h-4 animate-spin-slow text-rose-200" />
          <span>⚠️ OFFLINE MODE ACTIVE: All quizzes, comic stories, and eligibility indicators have been fully downloaded for your village! Sync later.</span>
        </div>
      )}

      {/* 3. PRIMARY CONTENT SPACE */}
      <main id="main-content-canvas" className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-8">
        
        {activeTab === "home" ? (
          // --- HOME WELCOME HUB PAGE ---
          <div className="space-y-8 animate-fade-in">
            
            {/* HERO INTRODUCTION PANEL */}
            <div className="bg-gradient-to-br from-emerald-800 to-teal-950 text-white rounded-3xl p-6 md:p-10 relative overflow-hidden shadow-md flex flex-col md:flex-row justify-between items-center gap-6">
              <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full blur-3xl" />
              <div className="space-y-4 max-w-2xl relative z-10">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 rounded-full border border-white/15">
                  <Sparkles className="w-3.5 h-3.5 text-yellow-400 animate-spin-slow" />
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-300">
                    Empowering Indian Families (भारतीय परिवारों का संबल)
                  </span>
                </div>
                
                <h2 className="text-2xl md:text-4xl font-black tracking-tight leading-tight">
                  {translations[langCode]?.tagline}
                </h2>
                
                <p className="text-xs md:text-sm text-emerald-100/90 leading-relaxed max-w-xl font-medium">
                  We translate complicated government paperwork and banking guidelines into simple village stories, audios, and clear eligibility badges. Learn completely free without worries!
                </p>

                {/* Main Action buttons */}
                <div className="flex flex-wrap gap-3.5 pt-2">
                  <button
                    onClick={() => setActiveTab("eligibility")}
                    className="px-6 py-3 bg-yellow-400 hover:bg-yellow-500 text-slate-950 font-black text-xs md:text-sm rounded-2xl transition-all shadow-md flex items-center gap-2 cursor-pointer tactile-hover"
                  >
                    🔍 Find Free Schemes
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setActiveTab("assistant")}
                    className="px-6 py-3 bg-white/10 hover:bg-white/15 border border-white/20 text-white font-extrabold text-xs md:text-sm rounded-2xl transition-all flex items-center gap-2 cursor-pointer tactile-hover"
                  >
                    💬 Chat with AI Teacher
                  </button>
                </div>
              </div>

              {/* Graphical illustration right */}
              <div className="p-5 bg-white/10 rounded-3xl border border-white/15 max-w-xs text-center hidden md:block">
                <span className="text-6xl block mb-2 select-none animate-bounce-slow">👨‍🌾🏡👩‍⚕️</span>
                <p className="text-[11px] font-black text-emerald-300 uppercase tracking-widest">Village Safe Shield</p>
                <p className="text-[10px] text-slate-300 leading-normal mt-1">Free hospitalization, accident payout, and golden card printouts.</p>
              </div>
            </div>

            {/* RELATABLE PERSONAS DISCOVERY */}
            <div className="space-y-4">
              <h3 className={`font-black text-slate-800 flex justify-between items-center ${getHeadingSizeClass()}`}>
                <span>👪 Choose Your Profile (अपनी स्थिति चुनें)</span>
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {UserPersonas.map((pers) => (
                  <div
                    key={pers.id}
                    onClick={() => {
                      setActiveTab("eligibility");
                    }}
                    className="bg-white border border-slate-200/60 p-5 rounded-3xl hover:border-emerald-500 hover:shadow-xs transition-all cursor-pointer flex flex-col justify-between space-y-4 shadow-3xs"
                  >
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-4xl select-none">{pers.avatar}</span>
                        <span className="bg-emerald-50 text-emerald-800 text-[9px] font-black uppercase px-2 py-0.5 rounded border border-emerald-100">
                          {pers.occupation.split(" ")[0]}
                        </span>
                      </div>
                      <h4 className="font-extrabold text-sm text-slate-900">
                        {langCode === "hi" ? pers.nativeName : pers.name}
                      </h4>
                      <p className="text-[11px] text-slate-500 leading-relaxed line-clamp-3 font-medium">
                        {pers.description}
                      </p>
                    </div>

                    <div className="border-t border-slate-100 pt-3 flex justify-between items-center text-[10px] text-emerald-800 font-extrabold">
                      <span>Check Eligible Schemes</span>
                      <ChevronRight className="w-4 h-4 shrink-0" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* INTERACTIVE MODULES SECTOR HUB GRID */}
            <div className="space-y-4">
              <h3 className={`font-black text-slate-800 ${getHeadingSizeClass()}`}>
                🛠️ Choose Learning Shield (क्या सीखना चाहते हैं?)
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                
                {/* 1. STORIES */}
                <button
                  onClick={() => setActiveTab("stories")}
                  className="p-6 bg-white border border-slate-200/60 rounded-3xl text-left hover:border-emerald-500 transition-all flex justify-between items-start cursor-pointer shadow-3xs group"
                >
                  <div className="space-y-3">
                    <div className="p-3 bg-amber-50 rounded-2xl text-amber-800 border border-amber-100 inline-block">
                      <BookOpen className="w-6 h-6" />
                    </div>
                    <h4 className="font-extrabold text-sm text-slate-900 group-hover:text-emerald-700 transition-colors">
                      📖 Village Stories & Lessons
                    </h4>
                    <p className="text-xs text-slate-400 font-medium leading-relaxed">
                      Read slowly-spoken village stories of Ramu the farmer and Savitri's magic ₹20 coin.
                    </p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-slate-400 shrink-0 mt-1" />
                </button>

                {/* 2. CHATBOT */}
                <button
                  onClick={() => setActiveTab("assistant")}
                  className="p-6 bg-white border border-slate-200/60 rounded-3xl text-left hover:border-emerald-500 transition-all flex justify-between items-start cursor-pointer shadow-3xs group"
                >
                  <div className="space-y-3">
                    <div className="p-3 bg-emerald-50 rounded-2xl text-emerald-800 border border-emerald-100 inline-block">
                      <Bot className="w-6 h-6 animate-bounce-slow" />
                    </div>
                    <h4 className="font-extrabold text-sm text-slate-900 group-hover:text-emerald-700 transition-colors">
                      💬 AI Teacher & Assistant
                    </h4>
                    <p className="text-xs text-slate-400 font-medium leading-relaxed">
                      Ask anything about your family protection! Real voice-guided answers 24x7.
                    </p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-slate-400 shrink-0 mt-1" />
                </button>

                {/* 3. SCAMS */}
                <button
                  onClick={() => setActiveTab("scams")}
                  className="p-6 bg-white border border-slate-200/60 rounded-3xl text-left hover:border-emerald-500 transition-all flex justify-between items-start cursor-pointer shadow-3xs group"
                >
                  <div className="space-y-3">
                    <div className="p-3 bg-rose-50 rounded-2xl text-rose-800 border border-rose-100 inline-block">
                      <ShieldCheck className="w-6 h-6" />
                    </div>
                    <h4 className="font-extrabold text-sm text-slate-900 group-hover:text-emerald-700 transition-colors">
                      Spot Cheat Scams (धोखाधड़ी)
                    </h4>
                    <p className="text-xs text-slate-400 font-medium leading-relaxed">
                      Avoid fake insurance agents, phone OTP requests, and double cash guarantee tricks.
                    </p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-slate-400 shrink-0 mt-1" />
                </button>

                {/* 4. ELIGIBILITY */}
                <button
                  onClick={() => setActiveTab("eligibility")}
                  className="p-6 bg-white border border-slate-200/60 rounded-3xl text-left hover:border-emerald-500 transition-all flex justify-between items-start cursor-pointer shadow-3xs group"
                >
                  <div className="space-y-3">
                    <div className="p-3 bg-blue-50 rounded-2xl text-blue-800 border border-blue-100 inline-block">
                      <UserPlus className="w-6 h-6" />
                    </div>
                    <h4 className="font-extrabold text-sm text-slate-900 group-hover:text-emerald-700 transition-colors">
                      🔍 Free Schemes Finder
                    </h4>
                    <p className="text-xs text-slate-400 font-medium leading-relaxed">
                      Answer 4 simple questions and instantly unlock free or subsidized medical card schemes.
                    </p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-slate-400 shrink-0 mt-1" />
                </button>

                {/* 5. QUIZZES */}
                <button
                  onClick={() => setActiveTab("quizzes")}
                  className="p-6 bg-white border border-slate-200/60 rounded-3xl text-left hover:border-emerald-500 transition-all flex justify-between items-start cursor-pointer shadow-3xs group"
                >
                  <div className="space-y-3">
                    <div className="p-3 bg-yellow-50 rounded-2xl text-yellow-800 border border-yellow-100 inline-block">
                      <Trophy className="w-6 h-6" />
                    </div>
                    <h4 className="font-extrabold text-sm text-slate-900 group-hover:text-emerald-700 transition-colors">
                      🏆 Quizzes & Certificates
                    </h4>
                    <p className="text-xs text-slate-400 font-medium leading-relaxed">
                      Play simple voice or picture quizzes to test your knowledge, win badges and printable certificate!
                    </p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-slate-400 shrink-0 mt-1" />
                </button>

                {/* 6. SCANNER */}
                <button
                  onClick={() => setActiveTab("scanner")}
                  className="p-6 bg-white border border-slate-200/60 rounded-3xl text-left hover:border-emerald-500 transition-all flex justify-between items-start cursor-pointer shadow-3xs group"
                >
                  <div className="space-y-3">
                    <div className="p-3 bg-teal-50 rounded-2xl text-teal-800 border border-teal-100 inline-block">
                      <Camera className="w-6 h-6" />
                    </div>
                    <h4 className="font-extrabold text-sm text-slate-900 group-hover:text-emerald-700 transition-colors">
                      📷 Card & Letter Scanner
                    </h4>
                    <p className="text-xs text-slate-400 font-medium leading-relaxed">
                      Upload card photo or official letter to receive simple 3-point local summaries.
                    </p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-slate-400 shrink-0 mt-1" />
                </button>
              </div>
            </div>

            {/* BOTTOM NAV BAR TO SOCIAL DASHBOARD AND NEARBY */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div 
                onClick={() => setActiveTab("nearby")}
                className="bg-gradient-to-br from-emerald-800 to-teal-900 text-white p-6 rounded-3xl shadow-sm hover:opacity-95 transition-all cursor-pointer flex justify-between items-center"
              >
                <div className="space-y-1 max-w-md">
                  <span className="bg-white/10 text-white font-black text-[9px] uppercase px-2.5 py-0.5 rounded">Regional Mapping</span>
                  <h4 className="text-base font-extrabold">⛺ Find Nearest CSC Offices & Camps</h4>
                  <p className="text-xs text-emerald-100 leading-normal">
                    Check physical locations where government agents assist with Golden card printing or bank account auto-debits.
                  </p>
                </div>
                <MapPin className="w-10 h-10 text-emerald-300 shrink-0 ml-4 animate-bounce-slow" />
              </div>

              <div 
                onClick={() => setActiveTab("dashboards")}
                className="bg-gradient-to-br from-slate-900 to-slate-800 text-white p-6 rounded-3xl shadow-sm hover:opacity-95 transition-all cursor-pointer flex justify-between items-center"
              >
                <div className="space-y-1 max-w-md">
                  <span className="bg-white/10 text-white font-black text-[9px] uppercase px-2.5 py-0.5 rounded">Social Progress</span>
                  <h4 className="text-base font-extrabold">📊 Regional Dashboards (Parent, NGO & Govt)</h4>
                  <p className="text-xs text-slate-300 leading-normal">
                    Track your parent's lesson badges, register community centers as an NGO, or view government analytics.
                  </p>
                </div>
                <Users className="w-10 h-10 text-teal-300 shrink-0 ml-4" />
              </div>
            </div>

          </div>
        ) : (
          // --- ACTIVE SUB-PAGES WINDOW CANVAS ---
          <div className="space-y-6">
            
            {/* Nav Back Header strip */}
            <div id="nav-back-strip" className="flex justify-between items-center bg-white border border-slate-200/60 p-3.5 rounded-2xl shadow-3xs print:hidden">
              <button
                onClick={() => setActiveTab("home")}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-black rounded-xl inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <span>⬅️ {translations[langCode]?.backToHome}</span>
              </button>

              <span className="text-xs font-extrabold text-emerald-800">
                ⭐ {translations[langCode]?.appName}
              </span>
            </div>

            {/* RENDER DYNAMIC SUB-PORTAL */}
            <div className="animate-fade-in">
              {activeTab === "stories" && <Storytelling langCode={langCode} />}
              {activeTab === "assistant" && <AIAssistant langCode={langCode} isOffline={isOffline} initialTab="chat" />}
              {activeTab === "scanner" && <AIAssistant langCode={langCode} isOffline={isOffline} initialTab="scanner" />}
              {activeTab === "scams" && <ScamGame langCode={langCode} />}
              {activeTab === "eligibility" && <EligibilityChecker langCode={langCode} />}
              {activeTab === "quizzes" && <Quizzes langCode={langCode} />}
              {activeTab === "dashboards" && <Dashboards langCode={langCode} />}
              {activeTab === "nearby" && <NearbyServices />}
            </div>
          </div>
        )}
      </main>

      {/* 4. FOOTER CREDITS */}
      <footer id="global-credits-footer" className="text-center text-[10px] text-slate-400 font-bold border-t border-slate-200/50 pt-6 mt-16 max-w-md mx-auto print:hidden">
        <p>🛡️ Suraksha Saathi • Built for Economic Inclusion under Indian Social Security Frameworks.</p>
        <p className="mt-1">All rights reserved © 2026. Complying with Digital Personal Data Protection Act, India.</p>
      </footer>
    </div>
  );
}
