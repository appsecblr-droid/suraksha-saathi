/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Scheme {
  id: string;
  name: string;
  nativeName: string;
  category: "Health" | "Life" | "Accident" | "Pension" | "Savings" | "Crop" | "Farmer" | "Women";
  description: string;
  benefits: string[];
  premiumText: string;
  eligibilityConditions: {
    minAge?: number;
    maxAge?: number;
    gender?: "Male" | "Female" | "All";
    farmerOnly?: boolean;
    bplOnly?: boolean;
    womenOnly?: boolean;
    maxIncome?: number;
    senior?: boolean;
  };
  requiredDocuments: string[];
  howToApply: string[];
  helpLine: string;
}

export interface UserPersona {
  id: string;
  name: string;
  nativeName: string;
  role: string;
  avatar: string;
  description: string;
  age: number;
  gender: "Male" | "Female";
  occupation: string;
  income: string;
  state: string;
  rationCard: string;
  aadhaar: boolean;
  farmer: boolean;
  disability: boolean;
  senior: boolean;
  recommendedSchemes: string[];
}

export interface StorySlide {
  id: string;
  title: string;
  subtitle: string;
  imagePrompt: string; // Describes the illustration scenario for visual rendering
  character: string;
  description: string;
  illustrationType: "village" | "hospital" | "family" | "scam" | "farm";
  lesson: string;
}

export interface Story {
  id: string;
  title: string;
  schemeId: string;
  character: string;
  accentColor: string;
  slides: StorySlide[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  type: "text" | "voice" | "picture" | "true_false";
  options: string[];
  correctOptionIndex: number;
  explanation: string;
  imageUrl?: string;
  voicePrompt?: string;
}

export interface NearbyCenter {
  id: string;
  name: string;
  type: string;
  address: string;
  phone: string;
  distance: string;
  lat: number;
  lng: number;
  services: string[];
}

export interface ScamScenario {
  id: string;
  title: string;
  scenario: string;
  scamIndicator: string;
  safetyAdvice: string;
  isScam: boolean;
}

export interface Language {
  code: string;
  name: string;
  nativeName: string;
}
