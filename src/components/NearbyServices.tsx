/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { MapPin, Phone, Building, Hospital, Users, Check, Sparkles, Navigation, Search } from "lucide-react";
import { NearbyCenter } from "../types";

export default function NearbyServices() {
  const [centers, setCenters] = useState<NearbyCenter[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedType, setSelectedType] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    fetchNearbyCenters();
  }, []);

  const fetchNearbyCenters = async () => {
    try {
      const res = await fetch("/api/nearby");
      if (!res.ok) throw new Error("Failed to fetch");
      const data = await res.json();
      setCenters(data);
    } catch (err) {
      console.warn("Using offline fallback for centers");
      // Fallback local centers
      setCenters([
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
      ]);
    } finally {
      setLoading(false);
    }
  };

  const centerTypes = ["All", "CSC Center", "Government Hospital", "Insurance Enrollment Camp"];

  const filteredCenters = centers.filter((center) => {
    const matchesType = selectedType === "All" || center.type === selectedType;
    const matchesSearch =
      center.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      center.address.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesType && matchesSearch;
  });

  return (
    <div id="nearby-services-root" className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      
      {/* LEFT FILTER & SEARCH COLUMN (4 COLS) */}
      <div className="lg:col-span-4 space-y-6">
        <div className="bg-white border border-slate-200/60 p-5 rounded-3xl space-y-4 shadow-xs">
          <h3 className="font-extrabold text-slate-800 text-sm flex items-center gap-1.5">
            <Search className="w-4 h-4 text-emerald-700" />
            Filter Location Center
          </h3>

          {/* Search box input */}
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by village or name..."
              className="w-full pl-9 pr-3.5 py-2.5 bg-slate-50 border border-slate-250 rounded-xl text-xs focus:ring-1 focus:ring-emerald-500"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          </div>

          {/* Type filter buttons */}
          <div className="space-y-2 pt-1">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-wide">Category:</label>
            <div className="flex flex-col gap-1.5">
              {centerTypes.map((type) => (
                <button
                  key={type}
                  onClick={() => setSelectedType(type)}
                  className={`w-full text-left px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                    selectedType === type
                      ? "bg-emerald-700 text-white shadow-xs"
                      : "bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200/50"
                  }`}
                >
                  {type === "All" ? "🌍 All Locations" : type === "CSC Center" ? "💻 CSC Kiosks" : type === "Government Hospital" ? "🏥 Hospital Desks" : "⛺ Village Camps"}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-emerald-50/75 border border-emerald-100 p-4 rounded-2xl flex gap-2.5 text-[10px] text-emerald-950 leading-normal">
          <Sparkles className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
          <p>
            <strong>Note:</strong> You can carry your Aadhaar card and Ration card to any listed <strong>CSC center</strong> or <strong>village camp</strong> to get your Ayushman card printed or set up PMSBY (₹20) automatically.
          </p>
        </div>
      </div>

      {/* RIGHT CENTERS DISPLAY CARDS (8 COLS) */}
      <div className="lg:col-span-8 space-y-4">
        {loading ? (
          <div className="py-16 text-center text-slate-400 font-semibold space-y-3">
            <div className="w-8 h-8 border-4 border-emerald-700 border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="text-xs">Finding nearest centers...</p>
          </div>
        ) : filteredCenters.length === 0 ? (
          <div className="bg-white border border-slate-200/60 p-12 text-center rounded-3xl space-y-2 text-slate-400 font-medium">
            <MapPin className="w-10 h-10 mx-auto text-slate-300" />
            <p className="text-xs">No matching centers found in this region.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredCenters.map((center) => (
              <div
                key={center.id}
                className="bg-white border border-slate-200/70 p-5 rounded-3xl hover:border-emerald-500 hover:shadow-xs transition-all flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2">
                  <div className="flex justify-between items-start gap-1">
                    <span className={`px-2.5 py-0.5 rounded text-[9px] font-black uppercase tracking-wider ${
                      center.type.includes("Hospital")
                        ? "bg-teal-50 text-teal-800 border border-teal-150"
                        : center.type.includes("CSC")
                        ? "bg-blue-50 text-blue-800 border border-blue-150"
                        : "bg-amber-50 text-amber-800 border border-amber-150"
                    }`}>
                      {center.type}
                    </span>
                    <span className="text-[10px] text-slate-400 font-bold flex items-center gap-0.5">
                      <Navigation className="w-3 h-3 text-emerald-600" /> {center.distance} away
                    </span>
                  </div>

                  <h4 className="font-extrabold text-sm text-slate-900 leading-snug">{center.name}</h4>
                  
                  <div className="flex items-start gap-1.5 text-[11px] text-slate-500 font-medium">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                    <span>{center.address}</span>
                  </div>
                </div>

                {/* Available services Checklist */}
                <div className="border-t border-slate-100 pt-3.5 space-y-2">
                  <p className="text-[9px] font-black text-slate-400 uppercase tracking-wide">Available services (यहाँ सुविधाएँ हैं):</p>
                  <div className="flex flex-col gap-1">
                    {center.services.map((srv, idx) => (
                      <span key={idx} className="text-[10px] text-emerald-800 font-extrabold flex items-center gap-1.5 leading-none">
                        <Check className="w-3 h-3 shrink-0" /> {srv}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Call action link */}
                <div className="pt-2 border-t border-slate-100 flex justify-between items-center text-xs text-slate-500">
                  <span className="font-bold flex items-center gap-1">
                    <Phone className="w-3.5 h-3.5" />
                    {center.phone.split(" ")[0]}...
                  </span>
                  <a
                    href={`tel:${center.phone}`}
                    className="px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-[10px] font-extrabold rounded-lg transition-colors cursor-pointer"
                  >
                    Call Center
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
