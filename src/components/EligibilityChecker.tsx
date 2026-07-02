/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { SupportedSchemes, UserPersonas } from "../data";
import { Scheme, UserPersona } from "../types";
import { Check, Info, Landmark, Award, Shield, FileText, ArrowRight, UserPlus, PhoneCall, Sparkles } from "lucide-react";
import { translations } from "../translations";
import VoiceHelper from "./VoiceHelper";

interface EligibilityCheckerProps {
  langCode: string;
}

export default function EligibilityChecker({ langCode }: EligibilityCheckerProps) {
  // Wizard state values
  const [age, setAge] = useState<number>(35);
  const [gender, setGender] = useState<"Male" | "Female">("Female");
  const [occupation, setOccupation] = useState<string>("Street Vendor");
  const [income, setIncome] = useState<number>(6000);
  const [state, setState] = useState<string>("Uttar Pradesh");
  const [rationCard, setRationCard] = useState<"BPL" | "AAY" | "APL">("BPL");
  const [aadhaar, setAadhaar] = useState<boolean>(true);
  const [farmer, setFarmer] = useState<boolean>(false);
  const [disability, setDisability] = useState<boolean>(false);
  const [senior, setSenior] = useState<boolean>(false);

  const [selectedScheme, setSelectedScheme] = useState<Scheme | null>(null);

  // Pre-fill fields based on Persona selection
  const handleSelectPersona = (persona: UserPersona) => {
    setAge(persona.age);
    setGender(persona.gender);
    setOccupation(persona.occupation);
    // Parse numeric value from income (e.g. "₹8,000" -> 8000)
    const numericIncome = parseInt(persona.income.replace(/[^\d]/g, ""), 10) || 5000;
    setIncome(numericIncome);
    setState(persona.state);
    setRationCard(persona.rationCard.toLowerCase().includes("antyodaya") ? "AAY" : "BPL");
    setAadhaar(persona.aadhaar);
    setFarmer(persona.farmer);
    setDisability(persona.disability);
    setSenior(persona.senior);
    setSelectedScheme(null);
  };

  // Check matching eligibility
  const getEligibleSchemes = (): Scheme[] => {
    return SupportedSchemes.filter((scheme) => {
      const conds = scheme.eligibilityConditions;

      // 1. Age limits
      if (conds.minAge && age < conds.minAge) return false;
      if (conds.maxAge && age > conds.maxAge) return false;

      // 2. Gender limits
      if (conds.gender && conds.gender !== "All" && conds.gender !== gender) return false;

      // 3. Farmer condition
      if (conds.farmerOnly && !farmer) return false;

      // 4. BPL / poor condition
      if (conds.bplOnly && rationCard === "APL") return false;

      // 5. Women only
      if (conds.womenOnly && gender !== "Female") return false;

      // 6. Max income condition
      if (conds.maxIncome && income > conds.maxIncome) return false;

      return true;
    });
  };

  const eligibleSchemes = getEligibleSchemes();

  return (
    <div id="eligibility-root" className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      
      {/* LEFT COLUMN: THE INPUTS WIZARD & PERSONA SHUTTLES (7 COLS) */}
      <div className="lg:col-span-7 space-y-6">
        
        {/* PERSONA SHUTTLES */}
        <div className="bg-emerald-50/50 border border-emerald-100 p-4 md:p-5 rounded-3xl">
          <h3 className="font-extrabold text-sm text-emerald-950 mb-3 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-amber-500 animate-spin-slow" />
            {translations[langCode]?.selectPersona}
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {UserPersonas.map((pers) => (
              <button
                key={pers.id}
                onClick={() => handleSelectPersona(pers)}
                className="p-3 bg-white hover:bg-emerald-100 active:scale-95 border border-slate-200/80 hover:border-emerald-300 rounded-2xl text-center transition-all shadow-xs shrink-0 cursor-pointer flex flex-col items-center justify-center"
              >
                <span className="text-3xl mb-1.5">{pers.avatar}</span>
                <span className="font-extrabold text-xs text-slate-800 line-clamp-1">
                  {langCode === "hi" ? pers.nativeName : pers.name}
                </span>
                <span className="text-[10px] text-slate-500 font-medium leading-none mt-1">
                  {pers.role}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* DETAILS WIZARD PANEL */}
        <div className="bg-white border border-slate-200/60 p-6 rounded-3xl space-y-6 shadow-xs">
          <h3 className="text-lg font-black text-slate-900 border-b border-slate-100 pb-3 flex justify-between items-center">
            <span>📝 Enter Your Details (अपनी जानकारी भरें)</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            
            {/* Age Slider Input */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 flex justify-between">
                <span>{translations[langCode]?.age}</span>
                <span className="text-emerald-700 font-extrabold">{age} years</span>
              </label>
              <input
                type="range"
                min="1"
                max="100"
                value={age}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setAge(val);
                  setSenior(val >= 60);
                }}
                className="w-full h-2.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-emerald-700"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-semibold">
                <span>1 Year</span>
                <span>60 (Senior)</span>
                <span>100 Years</span>
              </div>
            </div>

            {/* Income Slider Input */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 flex justify-between">
                <span>{translations[langCode]?.income}</span>
                <span className="text-emerald-700 font-extrabold">₹{income} / month</span>
              </label>
              <input
                type="range"
                min="1000"
                max="30000"
                step="500"
                value={income}
                onChange={(e) => setIncome(Number(e.target.value))}
                className="w-full h-2.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-emerald-700"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-semibold">
                <span>₹1,000</span>
                <span>₹12,000 (BPL Limit)</span>
                <span>₹30,000</span>
              </div>
            </div>

            {/* Gender Buttons */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 block">
                {translations[langCode]?.gender}
              </label>
              <div className="flex gap-2">
                <button
                  onClick={() => setGender("Male")}
                  className={`flex-1 py-2.5 rounded-xl font-bold text-xs border transition-all ${
                    gender === "Male"
                      ? "bg-emerald-700 text-white border-emerald-700 shadow-xs"
                      : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  👨 Male (पुरुष)
                </button>
                <button
                  onClick={() => setGender("Female")}
                  className={`flex-1 py-2.5 rounded-xl font-bold text-xs border transition-all ${
                    gender === "Female"
                      ? "bg-emerald-700 text-white border-emerald-700 shadow-xs"
                      : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  👩 Female (महिला)
                </button>
              </div>
            </div>

            {/* Ration Card select */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 block">
                {translations[langCode]?.rationCard}
              </label>
              <div className="flex gap-1.5">
                {(["AAY", "BPL", "APL"] as const).map((type) => (
                  <button
                    key={type}
                    onClick={() => setRationCard(type)}
                    className={`flex-1 py-2 rounded-lg font-extrabold text-[10px] border transition-all ${
                      rationCard === type
                        ? "bg-emerald-700 text-white border-emerald-700"
                        : "bg-slate-50 text-slate-700 border-slate-200"
                    }`}
                  >
                    {type === "AAY" ? "Antyodaya (AAY)" : type === "BPL" ? "BPL (Yellow)" : "APL (White)"}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* CHECKBOX GRID FOR YES/NO ASSISTANCE */}
          <div className="border-t border-slate-100 pt-5 space-y-3.5">
            <h4 className="text-xs font-extrabold text-slate-400 uppercase tracking-wider">
              Assistance Variables (विशेष जानकारी)
            </h4>

            <div className="grid grid-cols-2 gap-3.5">
              {/* Farmer Toggle */}
              <button
                onClick={() => setFarmer(!farmer)}
                className={`flex items-center gap-3 p-3 rounded-2xl border text-left transition-all ${
                  farmer
                    ? "bg-emerald-50 border-emerald-300 text-emerald-950 font-bold"
                    : "bg-slate-50/50 border-slate-200 text-slate-600"
                }`}
              >
                <span className="text-2xl">👨‍🌾</span>
                <div>
                  <p className="text-xs font-extrabold">Farmer?</p>
                  <p className="text-[10px] text-slate-400">किसान हैं?</p>
                </div>
              </button>

              {/* Disability Toggle */}
              <button
                onClick={() => setDisability(!disability)}
                className={`flex items-center gap-3 p-3 rounded-2xl border text-left transition-all ${
                  disability
                    ? "bg-emerald-50 border-emerald-300 text-emerald-950 font-bold"
                    : "bg-slate-50/50 border-slate-200 text-slate-600"
                }`}
              >
                <span className="text-2xl">♿</span>
                <div>
                  <p className="text-xs font-extrabold">Disability?</p>
                  <p className="text-[10px] text-slate-400">दिव्यांग हैं?</p>
                </div>
              </button>

              {/* Senior Citizen Toggle */}
              <button
                onClick={() => {
                  setSenior(!senior);
                  if (!senior) setAge(Math.max(60, age));
                }}
                className={`flex items-center gap-3 p-3 rounded-2xl border text-left transition-all ${
                  senior
                    ? "bg-emerald-50 border-emerald-300 text-emerald-950 font-bold"
                    : "bg-slate-50/50 border-slate-200 text-slate-600"
                }`}
              >
                <span className="text-2xl">👵</span>
                <div>
                  <p className="text-xs font-extrabold">Senior Citizen?</p>
                  <p className="text-[10px] text-slate-400">बुज़ुर्ग हैं?</p>
                </div>
              </button>

              {/* Aadhaar Toggle */}
              <button
                onClick={() => setAadhaar(!aadhaar)}
                className={`flex items-center gap-3 p-3 rounded-2xl border text-left transition-all ${
                  aadhaar
                    ? "bg-emerald-50 border-emerald-300 text-emerald-950 font-bold"
                    : "bg-slate-50/50 border-slate-200 text-slate-600"
                }`}
              >
                <span className="text-2xl">🆔</span>
                <div>
                  <p className="text-xs font-extrabold">Has Aadhaar?</p>
                  <p className="text-[10px] text-slate-400">आधार कार्ड है?</p>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT COLUMN: LIST OF QUALIFYING SCHEMES (5 COLS) */}
      <div className="lg:col-span-5 space-y-6">
        
        {/* SCHEMES CONTAINER */}
        <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white p-6 rounded-3xl shadow-md min-h-[460px] flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="text-base font-extrabold border-b border-white/10 pb-3 flex justify-between items-center">
              <span>{translations[langCode]?.recommendedSchemes}</span>
              <span className="bg-emerald-500 text-slate-950 text-xs px-2.5 py-0.5 rounded-full font-black animate-pulse">
                {eligibleSchemes.length} FOUND
              </span>
            </h3>

            {/* List eligible cards */}
            <div className="space-y-3 max-h-[340px] overflow-y-auto pr-1">
              {eligibleSchemes.length === 0 ? (
                <div className="text-center py-10 text-slate-400 space-y-2">
                  <span className="text-4xl block">🔍</span>
                  <p className="text-xs">No schemes found matching details.</p>
                </div>
              ) : (
                eligibleSchemes.map((scheme) => (
                  <button
                    key={scheme.id}
                    onClick={() => setSelectedScheme(scheme)}
                    className={`w-full text-left p-3.5 rounded-2xl transition-all border flex justify-between items-center ${
                      selectedScheme?.id === scheme.id
                        ? "bg-emerald-600/25 border-emerald-400 shadow-inner"
                        : "bg-white/5 hover:bg-white/10 border-white/5 hover:border-white/15"
                    }`}
                  >
                    <div>
                      <h4 className="font-extrabold text-sm text-emerald-300">
                        {scheme.name}
                      </h4>
                      <p className="text-[10px] text-slate-300 font-medium line-clamp-1 mt-0.5">
                        {scheme.description}
                      </p>
                      <div className="flex gap-2 mt-1.5">
                        <span className="bg-emerald-500/15 text-emerald-400 text-[9px] px-2 py-0.5 rounded font-bold uppercase">
                          {scheme.category}
                        </span>
                        <span className="bg-yellow-500/15 text-yellow-400 text-[9px] px-2 py-0.5 rounded font-bold">
                          {scheme.premiumText.split("(")[0]}
                        </span>
                      </div>
                    </div>
                    <ArrowRight className="w-5 h-5 text-slate-400 shrink-0" />
                  </button>
                ))
              )}
            </div>
          </div>

          <div className="bg-white/5 border border-white/5 p-3 rounded-2xl text-[10px] text-slate-400 leading-normal flex items-start gap-2.5 mt-4">
            <Info className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <p>Click on any recommended scheme to view documents required, enrollment helplines, and exact step-by-step applying directions.</p>
          </div>
        </div>

        {/* ACTIVE DETAILED INFORMATION OVERLAY */}
        {selectedScheme && (
          <div className="bg-white border border-emerald-100 p-5 rounded-3xl space-y-4 shadow-sm animate-fade-in">
            <div className="flex justify-between items-start border-b border-slate-100 pb-3">
              <div>
                <span className="bg-emerald-100 text-emerald-800 text-[9px] font-black uppercase px-2.5 py-0.5 rounded">
                  {selectedScheme.category} Module
                </span>
                <h3 className="font-extrabold text-slate-800 text-base mt-1">
                  {selectedScheme.name}
                </h3>
              </div>
              <VoiceHelper textToSpeak={`${selectedScheme.name}. ${selectedScheme.description}`} langCode={langCode} />
            </div>

            {/* Key benefits list */}
            <div className="space-y-3">
              <div>
                <h4 className="font-bold text-xs text-slate-700 flex items-center gap-1">
                  <Award className="w-4 h-4 text-emerald-600" />
                  Key Family Protection Benefits:
                </h4>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5 text-xs text-slate-600">
                  {selectedScheme.benefits.map((ben, i) => (
                    <li key={i} className="font-medium">{ben}</li>
                  ))}
                </ul>
              </div>

              {/* Documents Needed card */}
              <div className="p-4 bg-slate-50 border border-slate-150 rounded-2xl">
                <h4 className="font-bold text-xs text-slate-700 flex items-center gap-1">
                  <FileText className="w-4 h-4 text-teal-700" />
                  {translations[langCode]?.reqDocuments}:
                </h4>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {selectedScheme.requiredDocuments.map((doc, i) => (
                    <span key={i} className="bg-white border border-slate-200 text-slate-700 text-[10px] px-2.5 py-1 rounded-lg font-semibold shadow-2xs">
                      📁 {doc}
                    </span>
                  ))}
                </div>
              </div>

              {/* How to Apply list */}
              <div>
                <h4 className="font-bold text-xs text-slate-700 flex items-center gap-1">
                  <UserPlus className="w-4 h-4 text-emerald-700" />
                  {translations[langCode]?.howToApply}:
                </h4>
                <ol className="list-decimal pl-5 mt-1.5 space-y-1.5 text-xs text-slate-600">
                  {selectedScheme.howToApply.map((step, i) => (
                    <li key={i} className="font-medium">{step}</li>
                  ))}
                </ol>
              </div>

              {/* Helpline Action Call button */}
              <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                <div className="text-xs text-slate-500 font-bold">
                  {translations[langCode]?.helpLine}: <span className="text-emerald-700 font-black text-sm">{selectedScheme.helpLine}</span>
                </div>
                <a
                  href={`tel:${selectedScheme.helpLine}`}
                  className="px-4 py-1.5 bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100 text-xs font-extrabold rounded-full flex items-center gap-1 shadow-2xs transition-colors"
                >
                  <PhoneCall className="w-3.5 h-3.5" />
                  Call Helpline
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
