/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { ScamScenarios } from "../data";
import { ScamScenario } from "../types";
import { ShieldAlert, CheckCircle2, XCircle, RotateCcw, AlertOctagon, HelpCircle, ShieldAlert as WarningIcon, ArrowRight, Sparkles } from "lucide-react";
import { translations } from "../translations";
import VoiceHelper from "./VoiceHelper";

interface ScamGameProps {
  langCode: string;
}

export default function ScamGame({ langCode }: ScamGameProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userChoice, setUserChoice] = useState<boolean | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [totalScore, setTotalScore] = useState(0);
  const [gameFinished, setGameFinished] = useState(false);

  const activeScenario: ScamScenario = ScamScenarios[currentIndex];

  const handleSelectChoice = (choice: boolean) => {
    if (isAnswered) return;
    setUserChoice(choice);
    setIsAnswered(true);

    const isCorrect = choice === activeScenario.isScam;
    if (isCorrect) {
      setTotalScore((prev) => prev + 1);
    }
  };

  const handleNextScenario = () => {
    if (currentIndex + 1 < ScamScenarios.length) {
      setCurrentIndex((prev) => prev + 1);
      setUserChoice(null);
      setIsAnswered(false);
    } else {
      setGameFinished(true);
    }
  };

  const handleResetGame = () => {
    setCurrentIndex(0);
    setUserChoice(null);
    setIsAnswered(false);
    setTotalScore(0);
    setGameFinished(false);
  };

  return (
    <div id="scam-game-root" className="max-w-3xl mx-auto space-y-6">
      
      {/* INTRO WARNING BANNER */}
      <div className="bg-red-50 border-2 border-red-200/80 p-4 md:p-5 rounded-3xl flex gap-4 items-start shadow-xs">
        <AlertOctagon className="w-8 h-8 text-red-600 shrink-0 animate-bounce" />
        <div>
          <h3 className="font-extrabold text-sm text-red-950">
            🚨 Cyber Security alert: Protect Your Hard-Earned Money!
          </h3>
          <p className="text-xs text-red-900/90 leading-relaxed mt-1 font-medium">
            Cheats and fake agents roam around villages pretending to be bank managers. Real government schemes NEVER take cash by hand, and NEVER ask for your bank card PIN or phone OTP codes. Play this game to spot their tricks!
          </p>
        </div>
      </div>

      {gameFinished ? (
        // --- GAME OVER SUMMARY SCREEN ---
        <div className="bg-white border border-slate-200 p-8 rounded-3xl text-center space-y-6 shadow-sm">
          <div className="p-4 bg-emerald-50 rounded-full text-emerald-800 inline-block shadow-inner">
            <CheckCircle2 className="w-12 h-12" />
          </div>

          <div className="space-y-1.5">
            <h3 className="text-xl font-black text-slate-800">Scam Finder Training Completed!</h3>
            <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Your Guard Rating:</p>
            <div className="inline-block px-5 py-1.5 bg-emerald-800 text-white font-black rounded-full text-sm animate-pulse shadow-sm">
              🛡️ {totalScore === ScamScenarios.length ? "FULLY PROTECTED HERO" : "SECURED CITIZEN"} ({totalScore}/{ScamScenarios.length})
            </div>
          </div>

          <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
            You are now ready! Share these safety rules with your family, neighbors, and village elders so nobody gets cheated.
          </p>

          <button
            onClick={handleResetGame}
            className="px-6 py-2.5 bg-slate-900 hover:bg-black text-white text-xs font-bold rounded-xl inline-flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            Play Again
          </button>
        </div>
      ) : (
        // --- ACTIVE SCENARIO DECK CARD ---
        <div className="bg-white border border-slate-200/60 p-5 md:p-7 rounded-3xl space-y-6 shadow-xs">
          
          {/* Deck progress indicators */}
          <div className="flex justify-between items-center border-b border-slate-100 pb-3">
            <div>
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-wide">
                Trick Card {currentIndex + 1} of {ScamScenarios.length}
              </span>
              <h3 className="text-sm font-bold text-slate-800 mt-0.5">
                {activeScenario.title}
              </h3>
            </div>
            
            <VoiceHelper textToSpeak={`${activeScenario.title}. Scenario description: ${activeScenario.scenario}`} langCode={langCode} />
          </div>

          {/* ACTIVE SCENARIO TEXT BOX */}
          <div className="p-5 md:p-6 bg-slate-50 border border-slate-150 rounded-2xl relative shadow-inner">
            {/* Graphical quote marks */}
            <span className="absolute top-1 left-2 text-6xl text-slate-200 font-serif leading-none select-none">“</span>
            <p className="text-slate-800 text-sm md:text-base font-extrabold italic text-center relative z-10 leading-relaxed px-4">
              {activeScenario.scenario}
            </p>
          </div>

          {/* CHOOSE ACTION CONTROLS */}
          {!isAnswered ? (
            <div className="grid grid-cols-2 gap-4">
              {/* TRUST BUTTON */}
              <button
                onClick={() => handleSelectChoice(false)} // false means NOT scam
                className="p-5 bg-emerald-50 hover:bg-emerald-100 active:scale-98 border-2 border-emerald-200 hover:border-emerald-400 text-emerald-950 font-black rounded-2xl text-center transition-all cursor-pointer shadow-2xs flex flex-col items-center justify-center space-y-1"
              >
                <span className="text-2xl">🤝💚</span>
                <span className="text-xs uppercase tracking-wide">{translations[langCode]?.safe}</span>
                <span className="text-[9px] text-emerald-600 font-medium">Authentic / Trustworthy</span>
              </button>

              {/* SCAM DANGER BUTTON */}
              <button
                onClick={() => handleSelectChoice(true)} // true means SCAM
                className="p-5 bg-rose-50 hover:bg-rose-100 active:scale-98 border-2 border-rose-200 hover:border-rose-400 text-rose-950 font-black rounded-2xl text-center transition-all cursor-pointer shadow-2xs flex flex-col items-center justify-center space-y-1 animate-wiggle-slow"
              >
                <span className="text-2xl">🚫🚨</span>
                <span className="text-xs uppercase tracking-wide">{translations[langCode]?.scam}</span>
                <span className="text-[9px] text-rose-600 font-medium">Fake Cheat Agent / Danger</span>
              </button>
            </div>
          ) : (
            // --- ANSWER FEEDBACK ---
            <div className="space-y-4 animate-fade-in">
              {/* Correct / Incorrect alert header */}
              {userChoice === activeScenario.isScam ? (
                <div className="p-3 bg-emerald-100 border border-emerald-300 text-emerald-950 font-black text-xs rounded-xl flex items-center gap-2 shadow-inner">
                  <CheckCircle2 className="w-5 h-5 text-emerald-800 shrink-0" />
                  <span>Correct Answer! You spotted the trick successfully.</span>
                </div>
              ) : (
                <div className="p-3 bg-rose-100 border border-rose-300 text-rose-950 font-black text-xs rounded-xl flex items-center gap-2 shadow-inner">
                  <XCircle className="w-5 h-5 text-rose-800 shrink-0" />
                  <span>Oops! This trick almost fooled you. Take extreme care.</span>
                </div>
              )}

              {/* WHY / WHY NOT ADVICE BOX */}
              <div className="p-5 bg-slate-50 border border-slate-150 rounded-2xl space-y-3 shadow-xs">
                <div>
                  <h4 className="text-[10px] font-black text-red-600 uppercase tracking-widest leading-none">Scam indicators:</h4>
                  <p className="text-xs font-bold text-slate-700 mt-1">{activeScenario.scamIndicator}</p>
                </div>
                
                <div className="border-t border-slate-150 pt-3">
                  <h4 className="text-[10px] font-black text-emerald-800 uppercase tracking-widest leading-none flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-spin-slow" />
                    Safety Advice (सुरक्षित सलाह):
                  </h4>
                  <p className="text-xs font-semibold text-slate-600 leading-normal mt-1">{activeScenario.safetyAdvice}</p>
                </div>

                <div className="pt-2">
                  <VoiceHelper textToSpeak={activeScenario.safetyAdvice} langCode={langCode} />
                </div>
              </div>

              {/* Next Action Trigger */}
              <div className="flex justify-end pt-2">
                <button
                  onClick={handleNextScenario}
                  className="px-5 py-2.5 bg-slate-900 hover:bg-black text-white font-extrabold text-xs rounded-xl flex items-center gap-1 shadow-sm transition-all cursor-pointer"
                >
                  <span>Next Card</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
