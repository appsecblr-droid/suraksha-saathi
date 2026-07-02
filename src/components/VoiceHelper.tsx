/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Volume2, VolumeX, Mic, MicOff, Sparkles, HelpCircle } from "lucide-react";
import { IndianLanguages } from "../translations";

interface VoiceHelperProps {
  textToSpeak?: string;
  langCode: string;
  onVoiceInput?: (spokenText: string) => void;
  voiceGuidancePrompt?: string;
}

export default function VoiceHelper({
  textToSpeak,
  langCode,
  onVoiceInput,
  voiceGuidancePrompt
}: VoiceHelperProps) {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(false);
  const [recognitionSupported, setRecognitionSupported] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setSpeechSupported(!!window.speechSynthesis);
      const SpeechRecognition =
        (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      setRecognitionSupported(!!SpeechRecognition);
    }
  }, []);

  // Find language-specific speech locale
  const getLocale = (code: string) => {
    const matched = IndianLanguages.find((l) => l.code === code);
    return matched ? matched.voiceLocale : "en-IN";
  };

  const handleSpeak = () => {
    if (!speechSupported || !textToSpeak) return;

    const synth = window.speechSynthesis;
    if (isSpeaking) {
      synth.cancel();
      setIsSpeaking(false);
      return;
    }

    synth.cancel(); // Cancel any ongoing speech
    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    utterance.lang = getLocale(langCode);
    
    // Slow down speed for elders and rural citizens
    utterance.rate = 0.85; 
    utterance.pitch = 1.0;

    utterance.onend = () => {
      setIsSpeaking(false);
    };

    utterance.onerror = () => {
      setIsSpeaking(false);
    };

    setIsSpeaking(true);
    synth.speak(utterance);
  };

  const handleListen = () => {
    if (!recognitionSupported || !onVoiceInput) return;

    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    
    recognition.lang = getLocale(langCode);
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      setIsListening(true);
      if (speechSupported) {
        window.speechSynthesis.cancel();
        setIsSpeaking(false);
      }
    };

    recognition.onresult = (event: any) => {
      const resultText = event.results[0][0].transcript;
      onVoiceInput(resultText);
    };

    recognition.onerror = () => {
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    if (isListening) {
      recognition.stop();
    } else {
      recognition.start();
    }
  };

  // Automatically cancel speech when component unmounts or langCode changes
  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, [langCode]);

  return (
    <div id="voice-helper-container" className="flex items-center gap-3 bg-warm-gray-50 border border-slate-200 p-2 md:p-3 rounded-2xl shadow-sm">
      <div className="flex items-center gap-1.5">
        {/* SPEAK BUTTON */}
        {speechSupported && textToSpeak && (
          <button
            id="voice-tts-btn"
            onClick={handleSpeak}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium text-sm transition-all duration-300 tactile-hover ${
              isSpeaking
                ? "bg-emerald-600 text-white animate-pulse shadow-md"
                : "bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border border-emerald-200"
            }`}
            title="Read out loud"
          >
            {isSpeaking ? (
              <>
                <VolumeX className="w-5 h-5 animate-spin-slow" />
                <span>Stop Voice</span>
              </>
            ) : (
              <>
                <Volume2 className="w-5 h-5 animate-bounce-slow" />
                <span>🔊 Listen (सुनें)</span>
              </>
            )}
          </button>
        )}

        {/* LISTEN BUTTON (SPEECH-TO-TEXT) */}
        {recognitionSupported && onVoiceInput && (
          <button
            id="voice-stt-btn"
            onClick={handleListen}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium text-sm transition-all duration-300 tactile-hover ${
              isListening
                ? "bg-rose-600 text-white animate-pulse shadow-md"
                : "bg-rose-50 text-rose-800 hover:bg-rose-100 border border-rose-200"
            }`}
            title="Speak into microphone"
          >
            {isListening ? (
              <>
                <MicOff className="w-5 h-5" />
                <span>Listening...</span>
              </>
            ) : (
              <>
                <Mic className="w-5 h-5" />
                <span>🎤 Talk (बोलें)</span>
              </>
            )}
          </button>
        )}
      </div>

      {/* WAVEFORM FEEDBACK */}
      {(isSpeaking || isListening) && (
        <div id="voice-wave-anim" className="flex items-center gap-1.5 px-2">
          <span className={`w-2 h-4 rounded bg-emerald-500 ${isSpeaking ? 'animate-bounce' : 'animate-ping'}`} style={{ animationDelay: "0ms" }} />
          <span className={`w-2 h-6 rounded bg-emerald-600 ${isSpeaking ? 'animate-bounce' : 'animate-ping'}`} style={{ animationDelay: "150ms" }} />
          <span className={`w-2 h-3 rounded bg-emerald-400 ${isSpeaking ? 'animate-bounce' : 'animate-ping'}`} style={{ animationDelay: "300ms" }} />
        </div>
      )}

      {/* VOICE COMMAND GUIDE INFO */}
      <div className="relative">
        <button
          id="voice-info-toggle"
          onClick={() => setShowTooltip(!showTooltip)}
          className="p-1.5 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
        >
          <HelpCircle className="w-4 h-4" />
        </button>

        {showTooltip && (
          <div id="voice-info-tooltip" className="absolute bottom-10 right-0 z-30 w-64 p-3 bg-white border border-slate-200 rounded-xl shadow-lg text-xs text-slate-600 leading-relaxed animate-fade-in">
            <p className="font-semibold text-slate-800 mb-1.5 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              Voice Guide Instructions
            </p>
            <p className="mb-2">
              {voiceGuidancePrompt || "Click the green button to hear explanations read slowly. Click the red button and ask anything about your family's protection!"}
            </p>
            <div className="border-t border-slate-100 pt-1.5 mt-1.5">
              <p className="font-medium text-slate-700">Supported Languages:</p>
              <p className="text-[10px] text-slate-400">All 12 selected local languages like Hindi, Telugu, Tamil, Malayalam, Kannada, etc.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
