/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { RelatableStories } from "../data";
import { Story, StorySlide } from "../types";
import { BookOpen, ChevronLeft, ChevronRight, Sparkles, Volume2, HelpCircle, UserPlus, Check } from "lucide-react";
import { translations } from "../translations";
import VoiceHelper from "./VoiceHelper";

interface StorytellingProps {
  langCode: string;
}

export default function Storytelling({ langCode }: StorytellingProps) {
  const [activeStoryIndex, setActiveStoryIndex] = useState(0);
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);

  const activeStory: Story = RelatableStories[activeStoryIndex];
  const currentSlide: StorySlide = activeStory.slides[currentSlideIndex];

  const handleNextSlide = () => {
    if (currentSlideIndex + 1 < activeStory.slides.length) {
      setCurrentSlideIndex((prev) => prev + 1);
    }
  };

  const handlePrevSlide = () => {
    if (currentSlideIndex > 0) {
      setCurrentSlideIndex((prev) => prev - 1);
    }
  };

  const handleSelectStory = (idx: number) => {
    setActiveStoryIndex(idx);
    setCurrentSlideIndex(0);
  };

  // Maps illustrationType to beautiful background gradients and emoji frames
  const getIllustrationDetails = (type: string) => {
    switch (type) {
      case "farm":
        return {
          bg: "bg-emerald-50 border-emerald-200",
          emoji: "🌾🚜🌞",
          label: "Fields & Farm (खेत और गाँव)"
        };
      case "hospital":
        return {
          bg: "bg-teal-50 border-teal-200",
          emoji: "🏥🩺👩‍⚕️",
          label: "Hospital Care (मुफ़्त इलाज)"
        };
      case "village":
        return {
          bg: "bg-amber-50 border-amber-200",
          emoji: "🌳🏡🤝",
          label: "Village Square (गाँव की चौपाल)"
        };
      default:
        return {
          bg: "bg-slate-50 border-slate-200",
          emoji: "👨‍👩‍👧‍👦❤️🏡",
          label: "Family Shelter (सुरक्षित परिवार)"
        };
    }
  };

  const ill = getIllustrationDetails(currentSlide.illustrationType);

  return (
    <div id="storytelling-root" className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      
      {/* LEFT COLUMN: STORY CHOOSER TRACKS (4 COLS) */}
      <div className="lg:col-span-4 space-y-4">
        <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest pl-1">
          📖 Choose a Story (कहानी चुनें)
        </h3>
        
        <div className="space-y-3">
          {RelatableStories.map((story, i) => {
            const isSelected = i === activeStoryIndex;
            return (
              <button
                key={story.id}
                onClick={() => handleSelectStory(i)}
                className={`w-full text-left p-4 rounded-3xl border transition-all cursor-pointer flex gap-4 items-center ${
                  isSelected
                    ? "bg-emerald-700 text-white border-emerald-700 shadow-md"
                    : "bg-white text-slate-800 border-slate-200 hover:bg-slate-50"
                }`}
              >
                <div className={`p-3 rounded-2xl text-2xl shadow-xs ${
                  isSelected ? "bg-white/10" : "bg-emerald-50 text-emerald-800"
                }`}>
                  {story.character.includes("Farmer") ? "👨‍🌾" : "👩‍🌾"}
                </div>
                <div>
                  <h4 className="font-extrabold text-sm leading-tight">{story.title}</h4>
                  <p className={`text-[10px] font-medium mt-1 ${isSelected ? "text-emerald-200" : "text-slate-400"}`}>
                    Learn concepts with {story.character}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        <div className="p-4 bg-amber-50 border border-amber-100 rounded-2xl text-[10px] text-amber-900 leading-normal flex gap-2">
          <Sparkles className="w-4 h-4 text-amber-500 shrink-0 mt-0.5 animate-spin-slow" />
          <p>We believe stories are the best teachers! Read slides, listen to explanations, and share Ramu and Meena's tales with your children and neighbors.</p>
        </div>
      </div>

      {/* RIGHT COLUMN: INTERACTIVE COMIC BOOK VIEW (8 COLS) */}
      <div className="lg:col-span-8 bg-white border border-slate-200/60 rounded-3xl p-5 md:p-6 shadow-xs flex flex-col justify-between min-h-[480px]">
        
        {/* Progress & Slide Header */}
        <div className="flex justify-between items-center border-b border-slate-100 pb-3 mb-4">
          <div>
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-wide">
              Slide {currentSlideIndex + 1} of {activeStory.slides.length}
            </span>
            <h3 className="text-sm font-bold text-slate-800 mt-0.5">
              {activeStory.title.split(":")[0]}
            </h3>
          </div>

          <VoiceHelper textToSpeak={`${currentSlide.title}. ${currentSlide.description}`} langCode={langCode} />
        </div>

        {/* COMIC ILLUSTRATION CARD */}
        <div className="space-y-5 flex-1 flex flex-col justify-between">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
            
            {/* Visual Drawing Frame */}
            <div className={`md:col-span-5 rounded-2xl border-2 p-5 flex flex-col items-center justify-center text-center shadow-inner relative overflow-hidden ${ill.bg}`}>
              <div className="absolute top-1.5 left-2.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider leading-none">
                {ill.label}
              </div>
              
              <div className="text-4xl md:text-5xl my-4 tracking-widest drop-shadow-sm select-none">
                {ill.emoji}
              </div>

              <p className="text-[10px] text-slate-500 font-extrabold max-w-[140px] leading-snug">
                {currentSlide.imagePrompt.split("with")[0]}
              </p>
            </div>

            {/* Bubble dialogue and narration caption */}
            <div className="md:col-span-7 flex flex-col justify-center space-y-4">
              <span className="self-start px-2 py-0.5 bg-slate-100 text-slate-600 font-extrabold text-[9px] uppercase tracking-wider rounded">
                Story Scene: {currentSlide.title}
              </span>
              
              {/* Narration balloon */}
              <div className="bg-slate-50 border border-slate-150 p-4 rounded-3xl relative shadow-xs">
                {/* Dialect triangle pointer */}
                <div className="absolute left-4 -bottom-2 w-4 h-4 bg-slate-50 border-r border-b border-slate-150 rotate-45" />
                <p className="text-slate-800 text-sm font-semibold leading-relaxed">
                  "{currentSlide.description}"
                </p>
              </div>

              <div className="text-[11px] text-emerald-800 font-extrabold italic pl-2.5">
                — Speaking of {currentSlide.character}
              </div>
            </div>
          </div>

          {/* Scheme lessons reminder block */}
          <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-2xl flex gap-3.5 items-center mt-3">
            <div className="w-7 h-7 bg-emerald-600 text-white rounded-full flex items-center justify-center shrink-0 font-extrabold text-xs shadow-xs">
              💡
            </div>
            <div>
              <p className="text-[9px] text-emerald-800 font-black uppercase tracking-widest leading-none">Lesson To Remember:</p>
              <p className="text-xs text-slate-700 font-extrabold mt-1">{currentSlide.lesson}</p>
            </div>
          </div>
        </div>

        {/* BOTTOM NAVIGATION CONTROLS */}
        <div className="flex justify-between items-center border-t border-slate-100 pt-4 mt-6">
          <button
            onClick={handlePrevSlide}
            disabled={currentSlideIndex === 0}
            className="px-4 py-2 bg-slate-50 hover:bg-slate-100 disabled:opacity-30 border border-slate-200 text-slate-700 text-xs font-bold rounded-xl flex items-center gap-1 transition-all cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Prev Slide</span>
          </button>

          <div className="flex gap-1.5">
            {activeStory.slides.map((_, idx) => (
              <span
                key={idx}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  idx === currentSlideIndex ? "bg-emerald-700 w-6" : "bg-slate-200"
                }`}
              />
            ))}
          </div>

          <button
            onClick={handleNextSlide}
            disabled={currentSlideIndex + 1 === activeStory.slides.length}
            className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 disabled:opacity-30 text-white text-xs font-bold rounded-xl flex items-center gap-1 transition-all cursor-pointer"
          >
            <span>Next Slide</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
