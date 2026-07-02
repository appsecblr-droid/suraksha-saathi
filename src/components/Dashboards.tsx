/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { User, Users, Landmark, Plus, Trash2, CheckCircle, BarChart3, LineChart, PieChart, FileDown, Map, Shield, Award, Sparkles, TrendingUp } from "lucide-react";

interface DashboardsProps {
  langCode: string;
}

interface ParentLearner {
  id: string;
  name: string;
  lessonsCompleted: string[];
  badges: string[];
  lastActive: string;
}

interface CommunityGroup {
  id: string;
  villageName: string;
  headName: string;
  membersCount: number;
  avgScore: number;
  enrolledPMSBY: number;
}

export default function Dashboards({ langCode }: DashboardsProps) {
  const [activePortal, setActivePortal] = useState<"parent" | "ngo" | "govt">("parent");

  // --- 1.1 CALLBACK SCHEDULER STATE (Module 11) ---
  const [callbackName, setCallbackName] = useState("");
  const [callbackPhone, setCallbackPhone] = useState("");
  const [callbackLang, setCallbackLang] = useState(langCode === "hi" ? "Hindi" : "English");
  const [callbackIssue, setCallbackIssue] = useState("ayushman_card");
  const [callbackTime, setCallbackTime] = useState("morning");
  const [callbackVolunteer, setCallbackVolunteer] = useState("Sridevi Gowda");
  const [submittedTicket, setSubmittedTicket] = useState<string | null>(null);

  const volunteersList = [
    { name: "Sridevi Gowda", location: "Mandya, KA", languages: "Kannada, English", active: true },
    { name: "Suresh Sharma", location: "Varanasi, UP", languages: "Hindi, English", active: true },
    { name: "Anita Selvi", location: "Salem, TN", languages: "Tamil, English", active: true },
    { name: "Vijay Gokhale", location: "Pune, MH", languages: "Marathi, Hindi", active: true }
  ];

  const handleRequestCallback = (e: React.FormEvent) => {
    e.preventDefault();
    if (!callbackName.trim() || !callbackPhone.trim()) return;
    const ticketId = `SR-${Math.floor(1000 + Math.random() * 9000)}-${callbackLang.substring(0,2).toUpperCase()}`;
    setSubmittedTicket(ticketId);
  };

  const handleResetCallback = () => {
    setCallbackName("");
    setCallbackPhone("");
    setSubmittedTicket(null);
  };

  // --- 1. PARENT PORTAL STATE ---
  const [parents, setParents] = useState<ParentLearner[]>(() => {
    const saved = localStorage.getItem("suraksha_parents");
    if (saved) return JSON.parse(saved);
    return [
      { id: "p-1", name: "Savitri Devi (Mother)", lessonsCompleted: ["What is Insurance", "Ayushman Bharat Card"], badges: ["🛡️ Beginner Security"], lastActive: "Today" },
      { id: "p-2", name: "Rameshwar Gowda (Father)", lessonsCompleted: ["PMSBY Accident Care"], badges: ["🎖️ PMSBY Scholar"], lastActive: "Yesterday" }
    ];
  });
  const [newParentName, setNewParentName] = useState("");

  useEffect(() => {
    localStorage.setItem("suraksha_parents", JSON.stringify(parents));
  }, [parents]);

  const handleAddParent = () => {
    if (!newParentName.trim()) return;
    const item: ParentLearner = {
      id: `p-${Date.now()}`,
      name: newParentName,
      lessonsCompleted: ["What is Insurance"],
      badges: ["🛡️ Explorer"],
      lastActive: "Just Registered"
    };
    setParents([...parents, item]);
    setNewParentName("");
  };

  const handleDeleteParent = (id: string) => {
    setParents(parents.filter(p => p.id !== id));
  };

  // --- 2. NGO PORTAL STATE ---
  const [communities, setCommunities] = useState<CommunityGroup[]>([
    { id: "c-1", villageName: "Guttalu Village", headName: "ASHA Worker Kavitha", membersCount: 42, avgScore: 84, enrolledPMSBY: 38 },
    { id: "c-2", villageName: "Hunasur Settlement", headName: "Vol. Ramesh", membersCount: 28, avgScore: 72, enrolledPMSBY: 19 },
    { id: "c-3", villageName: "Varanasi Handloom SHG", headName: "Meera Devi", membersCount: 15, avgScore: 90, enrolledPMSBY: 14 }
  ]);
  const [newVillage, setNewVillage] = useState("");
  const [newHead, setNewHead] = useState("");
  const [newCount, setNewCount] = useState<number>(10);

  const handleAddCommunity = () => {
    if (!newVillage.trim() || !newHead.trim()) return;
    const item: CommunityGroup = {
      id: `c-${Date.now()}`,
      villageName: newVillage,
      headName: newHead,
      membersCount: newCount,
      avgScore: 75,
      enrolledPMSBY: Math.floor(newCount * 0.6)
    };
    setCommunities([...communities, item]);
    setNewVillage("");
    setNewHead("");
    setNewCount(10);
  };

  return (
    <div id="dashboards-root" className="space-y-6">
      
      {/* SECTOR MENU TABS */}
      <div className="flex bg-slate-100 p-1.5 rounded-2xl border border-slate-200 overflow-x-auto">
        <button
          onClick={() => setActivePortal("parent")}
          className={`flex-1 py-3 px-4 rounded-xl font-bold text-xs md:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
            activePortal === "parent"
              ? "bg-white text-emerald-950 shadow-sm border border-slate-200/50"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          <User className="w-4 h-4 text-emerald-700" />
          👨‍👩‍👧 Parent Dashboard
        </button>
        <button
          onClick={() => setActivePortal("ngo")}
          className={`flex-1 py-3 px-4 rounded-xl font-bold text-xs md:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
            activePortal === "ngo"
              ? "bg-white text-emerald-950 shadow-sm border border-slate-200/50"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          <Users className="w-4 h-4 text-emerald-700" />
          🏘️ NGO Community Tracker
        </button>
        <button
          onClick={() => setActivePortal("govt")}
          className={`flex-1 py-3 px-4 rounded-xl font-bold text-xs md:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
            activePortal === "govt"
              ? "bg-white text-emerald-950 shadow-sm border border-slate-200/50"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          <Landmark className="w-4 h-4 text-emerald-700" />
          🏛️ Government Portal
        </button>
      </div>

      {/* RENDER ACTIVE PORTAL DETAILS */}
      {activePortal === "parent" ? (
        // --- PARENT / CHILD DASHBOARD ---
        <>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Quick Registration Column */}
          <div className="md:col-span-5 bg-white border border-slate-200/60 p-5 rounded-3xl space-y-4 shadow-xs">
            <h3 className="font-extrabold text-slate-800 text-sm">
              ➕ Register Elderly Family Member (बुजुर्ग को जोड़ें)
            </h3>
            <p className="text-[11px] text-slate-500 leading-normal">
              Register your mother, father, grandparents, or neighbors here. Once registered, you can teach them lessons, record their badge achievements, and secure their health!
            </p>

            <div className="space-y-3 pt-2">
              <input
                type="text"
                value={newParentName}
                onChange={(e) => setNewParentName(e.target.value)}
                placeholder="Mother's Name (e.g., Savitri Devi)"
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-1 focus:ring-emerald-500"
              />
              <button
                onClick={handleAddParent}
                className="w-full py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold text-xs rounded-xl flex justify-center items-center gap-1 shadow-2xs cursor-pointer transition-colors"
              >
                <Plus className="w-4 h-4" /> Register Learner
              </button>
            </div>

            <div className="bg-emerald-50 border border-emerald-150 p-4 rounded-2xl flex gap-2.5 text-[10px] text-emerald-950 mt-4 leading-normal">
              <Award className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
              <p>
                <strong>Child Responsibility:</strong> Teach them about "Nominees" and "OTPs" so they never get cheated by fake roadside callers!
              </p>
            </div>
          </div>

          {/* Parents list Tracking Column */}
          <div className="md:col-span-7 bg-white border border-slate-200/60 p-5 rounded-3xl space-y-4 shadow-xs">
            <h3 className="font-extrabold text-slate-800 text-sm">
              🎓 Registered Learners & Lessons Completed
            </h3>

            <div className="space-y-4">
              {parents.map((p) => (
                <div key={p.id} className="p-4 bg-slate-50/50 border border-slate-200 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-ping" />
                      <h4 className="font-extrabold text-sm text-slate-900">{p.name}</h4>
                    </div>
                    <p className="text-[10px] text-slate-400 font-semibold mt-1">Last Active: {p.lastActive}</p>
                    
                    <div className="flex gap-1.5 flex-wrap mt-2">
                      {p.lessonsCompleted.map((les, i) => (
                        <span key={i} className="bg-white border border-slate-200 text-slate-600 text-[9px] font-bold px-2 py-0.5 rounded-md flex items-center gap-1">
                          <CheckCircle className="w-3 h-3 text-emerald-600" /> {les}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex sm:flex-col items-end justify-between w-full sm:w-auto border-t sm:border-0 border-slate-100 pt-2 sm:pt-0">
                    <span className="bg-amber-100 text-amber-950 text-[9px] font-black px-2 py-0.5 rounded-full shadow-2xs uppercase">
                      {p.badges[0]}
                    </span>
                    <button
                      onClick={() => handleDeleteParent(p.id)}
                      className="p-1.5 text-slate-400 hover:text-red-600 rounded-lg hover:bg-red-50 mt-2 transition-colors cursor-pointer"
                      title="Unregister learner"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CALLBACK SCHEDULER SECTION (Module 11: Human Expert Guidance) */}
        <div id="callback-scheduler-card" className="mt-8 bg-white border border-slate-200/60 p-6 md:p-8 rounded-3xl space-y-6 shadow-xs">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-100 pb-4">
            <div>
              <h3 className="text-base font-black text-slate-900 flex items-center gap-2">
                <span>📞 Human Expert Guidance (प्रमाणित स्वयंसेवक मार्गदर्शन)</span>
                <span className="bg-emerald-100 text-emerald-800 text-[9px] font-black px-2 py-0.5 rounded uppercase">Module 11 Active</span>
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                If the AI Mentor cannot resolve your grievance, book a free callback from a certified social helper who speaks your language.
              </p>
            </div>
            <div className="flex gap-1.5 shrink-0">
              <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse self-center" />
              <span className="text-[11px] font-bold text-slate-600">4 Helpers Available Offline</span>
            </div>
          </div>

          {submittedTicket ? (
            <div className="p-8 bg-emerald-50 border border-emerald-100 rounded-2xl text-center max-w-lg mx-auto space-y-4">
              <span className="text-5xl block">✅</span>
              <h4 className="font-extrabold text-slate-900 text-base">Inquiry Submitted Successfully!</h4>
              <p className="text-xs text-slate-600 leading-normal">
                Namaste, your request has been registered under receipt number <strong className="font-black text-emerald-800">{submittedTicket}</strong>. 
                Certified volunteer <strong className="font-bold">{callbackVolunteer}</strong> will call you on your mobile <strong className="font-bold">{callbackPhone}</strong> during the {callbackTime} session.
              </p>
              <div className="pt-2">
                <button
                  onClick={handleResetCallback}
                  className="px-5 py-2 bg-emerald-700 text-white font-extrabold text-xs rounded-xl hover:bg-emerald-800 transition-colors cursor-pointer"
                >
                  Book Another Callback
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Left Column: Volunteer Directory */}
              <div className="lg:col-span-5 space-y-4">
                <h4 className="font-extrabold text-slate-800 text-xs uppercase tracking-wider">Certified Volunteers Pool</h4>
                <div className="space-y-3">
                  {volunteersList.map((vol, idx) => (
                    <div 
                      key={idx} 
                      onClick={() => setCallbackVolunteer(vol.name)}
                      className={`p-3.5 border rounded-2xl text-left cursor-pointer transition-all ${
                        callbackVolunteer === vol.name 
                          ? "border-emerald-500 bg-emerald-50/50 ring-2 ring-emerald-500/20" 
                          : "border-slate-200 hover:border-slate-300"
                      }`}
                    >
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-black text-slate-800">{vol.name}</span>
                        <span className="flex items-center gap-1">
                          <span className="w-2 h-2 bg-emerald-500 rounded-full" />
                          <span className="text-[9px] font-black uppercase text-emerald-700">Online</span>
                        </span>
                      </div>
                      <p className="text-[10px] text-slate-500 font-medium mt-1">Location: {vol.location} • Languages: {vol.languages}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column: Callback form */}
              <form onSubmit={handleRequestCallback} className="lg:col-span-7 space-y-4">
                <h4 className="font-extrabold text-slate-800 text-xs uppercase tracking-wider">Callback Form</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-600">Your Full Name:</label>
                    <input
                      required
                      type="text"
                      value={callbackName}
                      onChange={(e) => setCallbackName(e.target.value)}
                      placeholder="e.g. Ramu Gowda"
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-1 focus:ring-emerald-500"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-600">Mobile Phone Number:</label>
                    <input
                      required
                      type="tel"
                      value={callbackPhone}
                      onChange={(e) => setCallbackPhone(e.target.value)}
                      placeholder="e.g. 9845012345"
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-1 focus:ring-emerald-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-600">Select Language:</label>
                    <select
                      value={callbackLang}
                      onChange={(e) => setCallbackLang(e.target.value)}
                      className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                    >
                      <option value="English">English</option>
                      <option value="Hindi">Hindi (हिंदी)</option>
                      <option value="Kannada">Kannada (ಕನ್ನಡ)</option>
                      <option value="Tamil">Tamil (தமிழ்)</option>
                      <option value="Marathi">Marathi (मराठी)</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-600">Type of Grievance/Issue:</label>
                    <select
                      value={callbackIssue}
                      onChange={(e) => setCallbackIssue(e.target.value)}
                      className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                    >
                      <option value="ayushman_card">Ayushman Card Issues</option>
                      <option value="pmsby_accident">PM Suraksha Bima Setup</option>
                      <option value="claim_appeal">Claim Rejection Appeal</option>
                      <option value="crop_loss">Crop Insurance Calamity</option>
                      <option value="other_help">General Policy Help</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-600">Preferred Call Session:</label>
                    <select
                      value={callbackTime}
                      onChange={(e) => setCallbackTime(e.target.value)}
                      className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                    >
                      <option value="morning">Morning (9 AM - 12 PM)</option>
                      <option value="afternoon">Afternoon (1 PM - 4 PM)</option>
                      <option value="evening">Evening (5 PM - 8 PM)</option>
                    </select>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full sm:w-auto px-6 py-3 bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold text-xs rounded-xl flex items-center justify-center gap-1.5 shadow-2xs cursor-pointer transition-all"
                  >
                    <span>📅 Register Free Callback Enquiry</span>
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
        </>
      ) : activePortal === "ngo" ? (
        // --- NGO REGISTERED GROUPS ---
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Create Group Panel */}
          <div className="md:col-span-5 bg-white border border-slate-200/60 p-5 rounded-3xl space-y-4 shadow-xs">
            <h3 className="font-extrabold text-slate-800 text-sm">
              🏡 Register New Village Group / SHG
            </h3>

            <div className="space-y-3">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-600">Village or Locality name:</label>
                <input
                  type="text"
                  value={newVillage}
                  onChange={(e) => setNewVillage(e.target.value)}
                  placeholder="E.g. Maddur Handloom Block"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-600">Leader / worker name:</label>
                <input
                  type="text"
                  value={newHead}
                  onChange={(e) => setNewHead(e.target.value)}
                  placeholder="E.g. ASHA Worker Kavitha"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-600">Number of citizens:</label>
                <input
                  type="number"
                  value={newCount}
                  onChange={(e) => setNewCount(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                />
              </div>

              <button
                onClick={handleAddCommunity}
                className="w-full py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold text-xs rounded-xl flex justify-center items-center gap-1 cursor-pointer transition-colors"
              >
                <Plus className="w-4 h-4" /> Register Group
              </button>
            </div>
          </div>

          {/* Groups list and metrics reports */}
          <div className="md:col-span-7 bg-white border border-slate-200/60 p-5 rounded-3xl space-y-4 shadow-xs">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <h3 className="font-extrabold text-slate-800 text-sm">🏡 Communities Regional Tracking</h3>
              <button
                onClick={() => alert("Report downloaded successfully to system!")}
                className="px-3 py-1.5 border border-slate-200 text-slate-700 font-extrabold text-[10px] rounded-lg flex items-center gap-1 hover:bg-slate-50 cursor-pointer"
              >
                <FileDown className="w-3.5 h-3.5" /> Download Report
              </button>
            </div>

            <div className="space-y-3.5">
              {communities.map((com) => (
                <div key={com.id} className="p-4 border border-slate-200 rounded-2xl space-y-3 bg-slate-50/50">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-extrabold text-sm text-slate-900">{com.villageName}</h4>
                      <p className="text-[10px] text-slate-500 font-medium">Group Coordinator: {com.headName}</p>
                    </div>
                    <span className="bg-emerald-100 text-emerald-950 font-black text-[9px] px-2.5 py-0.5 rounded-full shadow-2xs">
                      {com.membersCount} Citizens
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-4 border-t border-slate-200/60 pt-3 text-center">
                    <div>
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wide">Avg Learning Score</p>
                      <p className="text-base font-black text-emerald-700">{com.avgScore}%</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wide">Enrolled PMSBY (₹20)</p>
                      <p className="text-base font-black text-teal-700">{com.enrolledPMSBY} members</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        // --- GOVERNMENT ANALYTICS PORTAL ---
        <div className="space-y-6">
          {/* Key Metric Indicators strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white border border-slate-200/60 p-4 rounded-2xl shadow-2xs text-center space-y-1">
              <p className="text-[10px] text-slate-400 font-black uppercase tracking-wider">Total People Reached</p>
              <p className="text-2xl font-black text-emerald-800">4,82,109</p>
              <span className="text-[9px] text-emerald-600 font-bold">▲ 14% this month</span>
            </div>
            <div className="bg-white border border-slate-200/60 p-4 rounded-2xl shadow-2xs text-center space-y-1">
              <p className="text-[10px] text-slate-400 font-black uppercase tracking-wider">Quiz Completion Rate</p>
              <p className="text-2xl font-black text-teal-800">79.2%</p>
              <span className="text-[9px] text-emerald-600 font-bold">▲ 4% this month</span>
            </div>
            <div className="bg-white border border-slate-200/60 p-4 rounded-2xl shadow-2xs text-center space-y-1">
              <p className="text-[10px] text-slate-400 font-black uppercase tracking-wider">Scam Alerts Read</p>
              <p className="text-2xl font-black text-rose-800">1,94,800</p>
              <span className="text-[9px] text-red-500 font-bold">▲ 22% high threat</span>
            </div>
            <div className="bg-white border border-slate-200/60 p-4 rounded-2xl shadow-2xs text-center space-y-1">
              <p className="text-[10px] text-slate-400 font-black uppercase tracking-wider">CSCs Mapping lookups</p>
              <p className="text-2xl font-black text-amber-800">83,420</p>
              <span className="text-[9px] text-emerald-600 font-bold">▲ 8% referrals</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* SVG Scheme Popularity Bar Chart */}
            <div className="bg-white border border-slate-200/60 p-5 rounded-3xl space-y-4 shadow-xs">
              <h3 className="font-extrabold text-slate-800 text-sm flex items-center gap-1.5">
                <BarChart3 className="w-4 h-4 text-emerald-700" />
                Scheme Awareness & Referrals Popularity
              </h3>

              <div className="space-y-3 pt-2">
                {[
                  { name: "Ayushman Bharat PM-JAY", value: 85, color: "bg-emerald-600" },
                  { name: "PM Suraksha Bima Yojana", value: 72, color: "bg-teal-600" },
                  { name: "Atal Pension Yojana", value: 48, color: "bg-amber-500" },
                  { name: "PM Jeevan Jyoti Yojana", value: 64, color: "bg-indigo-600" },
                  { name: "Sukanya Samriddhi Yojana", value: 54, color: "bg-rose-500" }
                ].map((item, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="flex justify-between text-xs font-bold text-slate-700">
                      <span>{item.name}</span>
                      <span>{item.value}%</span>
                    </div>
                    {/* Progress tracking line */}
                    <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                      <div className={`h-full ${item.color} rounded-full`} style={{ width: `${item.value}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Geographical Regional Map list */}
            <div className="bg-white border border-slate-200/60 p-5 rounded-3xl space-y-4 shadow-xs">
              <h3 className="font-extrabold text-slate-800 text-sm flex items-center gap-1.5">
                <Map className="w-4 h-4 text-emerald-700" />
                State-wise Educational Coverage (Top 5 states)
              </h3>

              <div className="space-y-3.5 pt-1">
                {[
                  { state: "Uttar Pradesh", count: "1,22,400", pct: "92%" },
                  { state: "Bihar", count: "94,100", pct: "86%" },
                  { state: "Karnataka", count: "83,900", pct: "94%" },
                  { state: "Maharashtra", count: "72,800", pct: "89%" },
                  { state: "Tamil Nadu", count: "61,200", pct: "91%" }
                ].map((st, i) => (
                  <div key={i} className="flex justify-between items-center p-2.5 border border-slate-200/80 rounded-xl bg-slate-50/50">
                    <div className="flex items-center gap-2.5">
                      <span className="w-5 h-5 bg-emerald-100 text-emerald-800 rounded-full flex items-center justify-center font-black text-[10px]">
                        {i + 1}
                      </span>
                      <span className="text-xs font-bold text-slate-800">{st.state}</span>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-black text-slate-800">{st.count}</p>
                      <p className="text-[10px] text-slate-400 font-bold">Awareness: {st.pct}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
