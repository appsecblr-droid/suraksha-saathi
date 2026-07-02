/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { QuizQuestions } from "../data";
import { QuizQuestion } from "../types";
import { Trophy, Award, CheckCircle, XCircle, ArrowRight, RotateCcw, ShieldCheck, Printer, Sparkles, User, Medal } from "lucide-react";
import { translations } from "../translations";
import VoiceHelper from "./VoiceHelper";

interface QuizzesProps {
  langCode: string;
}

export default function Quizzes({ langCode }: QuizzesProps) {
  const [userName, setUserName] = useState("");
  const [hasStarted, setHasStarted] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOptionIndex, setSelectedOptionIndex] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [showCertificate, setShowCertificate] = useState(false);

  const currentQuestion: QuizQuestion = QuizQuestions[currentQuestionIndex];

  const handleStartQuiz = () => {
    if (!userName.trim()) return;
    setHasStarted(true);
    setCurrentQuestionIndex(0);
    setSelectedOptionIndex(null);
    setIsSubmitted(false);
    setScore(0);
    setShowCertificate(false);
  };

  const handleSelectOption = (index: number) => {
    if (isSubmitted) return;
    setSelectedOptionIndex(index);
  };

  const handleSubmitAnswer = () => {
    if (selectedOptionIndex === null || isSubmitted) return;

    setIsSubmitted(true);
    if (selectedOptionIndex === currentQuestion.correctOptionIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex + 1 < QuizQuestions.length) {
      setCurrentQuestionIndex((prev) => prev + 1);
      setSelectedOptionIndex(null);
      setIsSubmitted(false);
    } else {
      // End of quiz
      setShowCertificate(true);
    }
  };

  const handleResetQuiz = () => {
    setHasStarted(false);
    setUserName("");
    setShowCertificate(false);
  };

  const handlePrintCertificate = () => {
    window.print();
  };

  // Determine which badges the user earned
  const getEarnedBadges = () => {
    const badges = [];
    if (score >= 1) {
      badges.push({
        id: "badge-explorer",
        name: "Sanchay Sakhi / Mitra",
        desc: "Completed your first insurance awareness lesson!",
        icon: "🛡️",
        color: "from-blue-500 to-indigo-600"
      });
    }
    if (score === QuizQuestions.length) {
      badges.push({
        id: "badge-hero",
        name: "Suraksha Hero",
        desc: "Scored 100% on the general insurance quiz!",
        icon: "🏆",
        color: "from-amber-500 to-yellow-600 animate-pulse"
      });
    } else if (score >= 3) {
      badges.push({
        id: "badge-pro",
        name: "Bima Champion",
        desc: "Answered over 60% of questions correctly!",
        icon: "🎖️",
        color: "from-emerald-500 to-teal-600"
      });
    }
    return badges;
  };

  const earnedBadges = getEarnedBadges();

  return (
    <div id="quizzes-root" className="max-w-4xl mx-auto space-y-8">
      
      {!hasStarted ? (
        // --- START SCREEN & NAME INPUT ---
        <div className="bg-white border border-slate-200/60 p-6 md:p-10 rounded-3xl text-center space-y-6 shadow-xs">
          <div className="p-4 bg-emerald-50 rounded-full text-emerald-800 inline-block">
            <Trophy className="w-12 h-12" />
          </div>
          
          <div className="space-y-2">
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">
              🏆 Bima Saksharta Quiz (बीमा साक्षरता परीक्षा)
            </h2>
            <p className="text-sm text-slate-500 max-w-md mx-auto">
              Test your knowledge about free government cards, premium costs, and fraud prevention. Win real printable certificates and digital badges!
            </p>
          </div>

          <div className="max-w-sm mx-auto space-y-4">
            <div className="text-left space-y-1.5">
              <label className="text-xs font-bold text-slate-700 flex items-center gap-1">
                <User className="w-4 h-4 text-emerald-700" />
                Enter your Name for Certificate (अपना नाम भरें):
              </label>
              <input
                type="text"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                placeholder="E.g. Ramesh Kumar / मीना देवी"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-hidden focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all text-center font-bold"
              />
            </div>

            <button
              onClick={handleStartQuiz}
              disabled={!userName.trim()}
              className="w-full py-3.5 bg-emerald-700 hover:bg-emerald-800 disabled:opacity-40 text-white font-extrabold rounded-2xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-5 h-5 text-amber-300 animate-spin-slow" />
              Start Quiz (परीक्षा शुरू करें)
            </button>
          </div>
        </div>
      ) : showCertificate ? (
        // --- CERTIFICATE & REWARDS DISPLAY SCREEN ---
        <div className="space-y-8">
          
          {/* SCORE HIGHLIGHT */}
          <div className="bg-gradient-to-r from-emerald-800 to-teal-900 text-white p-6 rounded-3xl text-center space-y-3">
            <h3 className="text-xl font-bold">{translations[langCode]?.quizCompleted}</h3>
            <div className="inline-block px-5 py-2.5 bg-white/10 rounded-2xl border border-white/15">
              <span className="text-sm font-semibold block uppercase tracking-wide text-emerald-300">
                Your score
              </span>
              <span className="text-3xl font-black text-yellow-300">
                {score} / {QuizQuestions.length}
              </span>
            </div>

            {/* Badges won block */}
            <div className="pt-2">
              <p className="text-xs text-slate-300 font-bold mb-3">🏅 Digital Badges You Earned:</p>
              <div className="flex justify-center gap-4 flex-wrap">
                {earnedBadges.map((bg) => (
                  <div
                    key={bg.id}
                    className={`flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-gradient-to-br ${bg.color} text-white shadow-md border border-white/10`}
                  >
                    <span className="text-2xl">{bg.icon}</span>
                    <div className="text-left leading-none">
                      <p className="text-[10px] font-black">{bg.name}</p>
                      <p className="text-[8px] text-white/80 mt-0.5">{bg.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* PRINTABLE PHYSICAL CERTIFICATE */}
          <div className="bg-slate-50 border border-slate-200 p-4 md:p-8 rounded-3xl relative">
            <div className="text-right mb-4">
              <button
                onClick={handlePrintCertificate}
                className="px-5 py-2.5 bg-slate-900 hover:bg-black text-white text-xs font-extrabold rounded-xl flex items-center gap-2 shadow-sm transition-all inline-flex cursor-pointer print:hidden"
              >
                <Printer className="w-4 h-4" />
                Print Certificate
              </button>
            </div>

            {/* THE VISUAL CERTIFICATE TEMPLATE */}
            <div
              id="printable-certificate"
              className="bg-white border-8 border-emerald-800/80 p-8 md:p-12 text-center relative rounded-xl shadow-lg border-double flex flex-col justify-between min-h-[460px]"
            >
              {/* Corner Ornaments */}
              <div className="absolute top-3 left-3 w-8 h-8 border-t-4 border-l-4 border-yellow-500" />
              <div className="absolute top-3 right-3 w-8 h-8 border-t-4 border-r-4 border-yellow-500" />
              <div className="absolute bottom-3 left-3 w-8 h-8 border-b-4 border-l-4 border-yellow-500" />
              <div className="absolute bottom-3 right-3 w-8 h-8 border-b-4 border-r-4 border-yellow-500" />

              <div className="space-y-6">
                {/* Crest emblem */}
                <div className="flex justify-center">
                  <div className="p-3.5 bg-emerald-50 rounded-full border border-emerald-200 inline-block shadow-inner relative">
                    <ShieldCheck className="w-12 h-12 text-emerald-800" />
                    <Medal className="w-5 h-5 text-yellow-500 absolute -bottom-1 -right-1" />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <h1 className="text-emerald-950 font-black text-xl md:text-3xl tracking-tight uppercase">
                    Certificate of Achievement
                  </h1>
                  <p className="text-[10px] text-yellow-600 font-extrabold tracking-widest uppercase">
                    Awarded by Suraksha Saathi Financial Inclusion Portal
                  </p>
                </div>

                <div className="space-y-2">
                  <p className="text-xs text-slate-400 font-semibold italic">This certifies that</p>
                  <h2 className="text-2xl md:text-4xl font-extrabold text-slate-800 underline decoration-yellow-500 decoration-wavy underline-offset-8">
                    {userName}
                  </h2>
                  <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed pt-3 font-semibold">
                    has successfully qualified and cleared the Bima Saksharta (Insurance Awareness & Government Welfare Schemes) educational course with a scoring record of <span className="text-emerald-700 font-black">{score} / {QuizQuestions.length}</span>.
                  </p>
                </div>
              </div>

              {/* Certificate Signatures */}
              <div className="grid grid-cols-2 gap-8 border-t border-slate-100 pt-8 mt-8">
                <div className="text-left space-y-1">
                  <div className="h-6 font-serif italic text-sm text-emerald-800 font-bold">Amit Deshmukh</div>
                  <div className="border-t border-slate-200 pt-1 text-[9px] text-slate-400 font-bold uppercase tracking-wider">
                    Course Director, Financial Literacy Board
                  </div>
                </div>
                <div className="text-right space-y-1 flex flex-col items-end">
                  <div className="w-12 h-12 rounded-full border-2 border-emerald-700 flex items-center justify-center text-xs font-black text-emerald-700 bg-emerald-50/50 shadow-inner">
                    PASS
                  </div>
                  <div className="border-t border-slate-200 pt-1 text-[9px] text-slate-400 font-bold uppercase tracking-wider w-full">
                    Official Digital Seal
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Reset action */}
          <div className="text-center pt-2">
            <button
              onClick={handleResetQuiz}
              className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-extrabold rounded-xl inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              Retake Quiz
            </button>
          </div>
        </div>
      ) : (
        // --- QUIZ QUESTIONS PLAY SCREEN ---
        <div className="bg-white border border-slate-200/60 p-5 md:p-8 rounded-3xl space-y-6 shadow-xs">
          
          {/* Header Progress indicator */}
          <div className="flex justify-between items-center border-b border-slate-100 pb-3">
            <div>
              <span className="text-xs font-black text-slate-400 uppercase tracking-wide">
                Question {currentQuestionIndex + 1} of {QuizQuestions.length}
              </span>
              <h3 className="text-sm font-bold text-slate-700 mt-0.5">
                Target: Spot Scam & Secure Family
              </h3>
            </div>
            
            <div className="text-xs text-slate-500 font-extrabold bg-slate-100 px-3 py-1 rounded-full">
              Score: <span className="text-emerald-700 font-black">{score}</span>
            </div>
          </div>

          {/* QUESTION PANEL */}
          <div className="space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="text-base md:text-lg font-black text-slate-800 leading-snug">
                {currentQuestion.question}
              </h2>
              {/* Voice helper inline for low literacy users */}
              <VoiceHelper textToSpeak={currentQuestion.question} langCode={langCode} />
            </div>

            {/* Answer Options listing */}
            <div className="grid grid-cols-1 gap-3.5 pt-3">
              {currentQuestion.options.map((option, index) => {
                const isSelected = selectedOptionIndex === index;
                const isCorrectAnswer = index === currentQuestion.correctOptionIndex;

                let optionStyles = "bg-slate-50 hover:bg-slate-100/80 border-slate-200 text-slate-800";
                if (isSelected && !isSubmitted) {
                  optionStyles = "bg-emerald-50 border-emerald-400 ring-2 ring-emerald-500/10 text-emerald-900 font-bold";
                } else if (isSubmitted) {
                  if (isCorrectAnswer) {
                    optionStyles = "bg-emerald-100 border-emerald-400 text-emerald-900 font-black";
                  } else if (isSelected) {
                    optionStyles = "bg-rose-100 border-rose-400 text-rose-900 font-bold";
                  } else {
                    optionStyles = "bg-slate-50/40 border-slate-100 text-slate-400";
                  }
                }

                return (
                  <button
                    key={index}
                    onClick={() => handleSelectOption(index)}
                    disabled={isSubmitted}
                    className={`w-full text-left p-4 rounded-2xl border text-sm transition-all duration-200 flex justify-between items-center ${optionStyles} ${
                      !isSubmitted ? "cursor-pointer active:scale-99" : ""
                    }`}
                  >
                    <span>{option}</span>
                    {isSubmitted && isCorrectAnswer && (
                      <CheckCircle className="w-5 h-5 text-emerald-700 shrink-0" />
                    )}
                    {isSubmitted && isSelected && !isCorrectAnswer && (
                      <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* FEEDBACK COLUMN */}
          {isSubmitted && (
            <div className="bg-slate-50 border border-slate-100 p-4 rounded-2xl space-y-2 animate-fade-in text-xs leading-relaxed text-slate-600 font-medium">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-5 h-5 text-emerald-700 shrink-0" />
                <span className="font-extrabold text-slate-800">Why this is correct:</span>
              </div>
              <p>{currentQuestion.explanation}</p>
              <div className="mt-2">
                <VoiceHelper textToSpeak={currentQuestion.explanation} langCode={langCode} />
              </div>
            </div>
          )}

          {/* ACTION SUBMIT / CONTINUE CONTROL ROW */}
          <div className="flex justify-end pt-3 border-t border-slate-100">
            {!isSubmitted ? (
              <button
                onClick={handleSubmitAnswer}
                disabled={selectedOptionIndex === null}
                className="px-6 py-2.5 bg-emerald-700 hover:bg-emerald-800 disabled:opacity-40 text-white font-extrabold text-xs rounded-xl flex items-center gap-1 shadow-sm transition-all cursor-pointer"
              >
                <span>Check Answer</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={handleNextQuestion}
                className="px-6 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold text-xs rounded-xl flex items-center gap-1 shadow-sm transition-all cursor-pointer animate-pulse"
              >
                <span>
                  {currentQuestionIndex + 1 === QuizQuestions.length ? "Finish Quiz" : "Next Question"}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
