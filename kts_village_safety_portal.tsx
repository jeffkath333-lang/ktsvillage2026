import React, { useState } from 'react';
import { 
  ShieldAlert, 
  CheckCircle, 
  AlertTriangle, 
  Clock, 
  MapPin, 
  User, 
  FileText, 
  Send, 
  Check, 
  Calendar, 
  Building, 
  ExternalLink, 
  Sliders, 
  Layers, 
  Flame, 
  PenTool,
  Copy,
  Users
} from 'lucide-react';

// Mock report details from the uploaded PDF
const REPORT_METADATA = {
  ref: "KRM/SR/2605-044",
  surveyDate: "14 May 2026",
  preparedBy: ["Mr. Jeffry Anthony", "Mr. Isaac Arthur Moses"],
  checkedBy: "Mr. Wong Kee Huong",
  contactPerson: "Mr. Yap Min Su / En Zukipli Yakub (Caretaker)",
  distribution: [
    { name: "Dato (Dr.) Henry Lau", role: "Managing Director" },
    { name: "Mdm Amelia Lau", role: "Executive Director" },
    { name: "Mr. Yap Min Su", role: "Crown Towers Representative" },
    { name: "Mr. Wong Kee Choon", role: "General Manager" }
  ]
};

const ZONES_DATA = [
  { id: 'front', name: 'Front Section', rating: 'Good', color: 'text-green-600 bg-green-50 border-green-200', desc: 'Reasonably well-maintained. Perimeter fencing intact, clear access road, and tidy landscaping.' },
  { id: 'p1_compound', name: 'Phase 1 - General Compound', rating: 'Fair', color: 'text-amber-600 bg-amber-50 border-amber-200', desc: 'Acceptable structural condition, but showing localized patches of neglect, overgrown spots, and general untidiness.' },
  { id: 'p1_renovations', name: 'Phase 1 - Blocks A & B (Renovations)', rating: 'Fair to Poor', color: 'text-red-600 bg-red-50 border-red-200', desc: 'Temporary elevated risk due to active construction, exposed cabling, and flammable packaging.' },
  { id: 'p1_backyard', name: 'Phase 1 Backyard', rating: 'Fair', color: 'text-amber-600 bg-amber-50 border-amber-200', desc: 'Large open green space. Mature trees pose falling branches / windstorm hazards if untrimmed.' },
  { id: 'p2_compound', name: 'Phase 2 - Compound Front', rating: 'Good to Fair', color: 'text-emerald-600 bg-emerald-50 border-emerald-200', desc: 'Clear access roads and structurally well-maintained blocks. Tall palm trees scheduled for pruning.' },
  { id: 'p2_backyard', name: 'Phase 2 Backyard', rating: 'Fair', color: 'text-amber-600 bg-amber-50 border-amber-200', desc: 'Better look than Phase 1 backyard, but same concern remains for large overhanging tree limbs.' },
  { id: 'pump_room', name: 'Domestic Water Pump Room', rating: 'Poor', color: 'text-red-600 bg-red-50 border-red-200', desc: 'Currently cluttered with dozens of decommissioned/expired fire extinguishers awaiting disposal.' },
  { id: 'p1_store', name: 'Phase 1 Maintenance Store', rating: 'Poor', color: 'text-red-600 bg-red-50 border-red-200', desc: 'Cluttered with tools, containers, and chemical solvents. Loose fire extinguishers stored along the outer corridor.' }
];

const PREVIOUS_RECOMMENDATIONS = [
  { id: '25.05.01', title: 'Tall Palm Trees Attention', status: 'KIV / Approved', desc: 'Trim and remove dead, dry, or loose palm fronds.' },
  { id: '25.05.02', title: 'Tall Trees / Overgrown Branches', status: 'KIV / Approved', desc: 'Cut back branches encroaching light fittings, facades, or roof areas.' },
  { id: '25.05.03', title: 'Compound Lighting Assessment', status: 'Ongoing', desc: 'Identify and replace broken/discolored bulbs and remove stinging insect nests safely.' },
  { id: '25.05.04', title: 'Rusted Cable Trench', status: 'Closed', desc: 'Progressive replacement of rusted electrical conduits with galvanized materials.' }
];

const INITIAL_RECOMMENDATIONS = [
  {
    id: "26.05.01",
    title: "Disposal of Expired Fire Extinguishers from Pump Room",
    hazard: "The domestic water pump room is cluttered with a large number of decommissioned expired extinguishers. This restricts access to pump controls, creating crucial operational delays during emergencies.",
    recommendation: "Arrange disposal of expired extinguishers via a licensed contractor. Maintain the pump room clear of non-operational items. Create a replacement schedule for nearing-expiry units.",
    status: "Not Started",
    remarks: "",
    targetDate: "2026-07-15",
    owner: "En Zukipli Yakub (Caretaker)"
  },
  {
    id: "26.05.02",
    title: "Housekeeping of Phase 1 Maintenance Store",
    hazard: "Disorganized space packed with combustible rags, chemicals, and flammable solvents next to tools without segregation. Multiple extinguishers are blocking corridors.",
    recommendation: "Reorganize the store, sorting and labeling all inventory. Segregate flammable chemicals into a designated locker away from heat sources. Establish a routine housekeeping inspection schedule.",
    status: "Not Started",
    remarks: "",
    targetDate: "2026-07-30",
    owner: "En Zukipli Yakub (Caretaker)"
  },
  {
    id: "26.05.03",
    title: "Active Renovation Works - Fire Risk in Blocks A & B",
    hazard: "Renovation works introduce high-risk situations (exposed wires, timber offcuts, packaging, hot works with sparks) which elevate fire probability.",
    recommendation: "Brief all contractors on fire safety. Daily removal of timber offcuts and packaging. Place active fire extinguishers inside work units. Institute a permit-to-work system for all welding/cutting tasks.",
    status: "Not Started",
    remarks: "",
    targetDate: "2026-06-30",
    owner: "Mr. Yap Min Su"
  },
  {
    id: "26.05.04",
    title: "Alarm Bell System - Verification & Servicing",
    hazard: "Hand-operated bells date back to 1998 with no test logs. Phase 2 electronic system (24V panel, battery, sirens) is untested to avoid occupant disruption.",
    recommendation: "Appoint a certified fire contractor to execute a full system functional test. Test Phase 1 manual bells individually and run a scheduled, pre-notified electronic drill in Phase 2. Keep testing records onsite.",
    status: "Not Started",
    remarks: "",
    targetDate: "2026-08-15",
    owner: "Mr. Yap Min Su"
  },
  {
    id: "26.05.05",
    title: "Phase 1 General Compound - Grounds Maintenance",
    hazard: "Localized overgrown spots and untidy vegetation around ground floors. Promotes pest breeding and masks secondary structural hazards.",
    recommendation: "Implement a structured ground landscaping timeline (bi-weekly grass mowing, clearing leaf piles, scaling overgrown creepers near block bases).",
    status: "Not Started",
    remarks: "",
    targetDate: "2026-07-15",
    owner: "En Zukipli Yakub (Caretaker)"
  }
];

export default function App() {
  const [newRecs, setNewRecs] = useState(INITIAL_RECOMMENDATIONS);
  const [activeTab, setActiveTab] = useState('new-recommendations');
  
  // Sign-off State
  const [signOffName, setSignOffName] = useState('');
  const [signOffRole, setSignOffRole] = useState('');
  const [signOffDate, setSignOffDate] = useState(new Date().toISOString().split('T')[0]);
  const [isSigned, setIsSigned] = useState(false);
  const [copied, setCopied] = useState(false);

  // Update a single recommendation's status or remarks
  const updateRec = (id, key, value) => {
    setNewRecs(prev => prev.map(rec => {
      if (rec.id === id) {
        return { ...rec, [key]: value };
      }
      return rec;
    }));
  };

  // Preset the sign-off details based on stakeholder selection
  const selectStakeholderPreset = (name, role) => {
    setSignOffName(name);
    setSignOffRole(role);
  };

  // Compile full text update for WhatsApp or Clipboard
  const generateReportText = () => {
    let text = `*KTS VILLAGE - SAFETY COMPLIANCE REPORT UPDATE*\n`;
    text += `*Ref:* ${REPORT_METADATA.ref}\n`;
    text += `*Survey Date:* ${REPORT_METADATA.surveyDate}\n`;
    text += `------------------------------------------\n\n`;
    
    text += `*RECOMMENDATIONS COMPLIANCE LOG:*\n\n`;
    newRecs.forEach((rec, i) => {
      text += `${i + 1}. *[${rec.id}] ${rec.title}*\n`;
      text += `   • *Status:* ${rec.status.toUpperCase()}\n`;
      text += `   • *Action Taken / Remarks:* ${rec.remarks || 'No remarks provided yet.'}\n`;
      text += `   • *Owner:* ${rec.owner}\n`;
      text += `   • *Target:* ${rec.targetDate}\n\n`;
    });
    
    text += `------------------------------------------\n`;
    text += `*ACKNOWLEDGED & SIGNED OFF BY:*\n`;
    text += `• *Name:* ${signOffName || '[Not Signed Yet]'}\n`;
    text += `• *Role:* ${signOffRole || '[Not Specified]'}\n`;
    text += `• *Date:* ${signOffDate}\n`;
    text += `• *Compliance Statement:* Fully acknowledged and agreed to coordinate actions.`;
    
    return text;
  };

  const handleSendWhatsApp = () => {
    if (!signOffName) {
      alert("Please enter a name in the Stakeholder Acknowledgement section first.");
      return;
    }
    const reportText = generateReportText();
    const encodedText = encodeURIComponent(reportText);
    const whatsappUrl = `https://wa.me/60128887738?text=${encodedText}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleCopyClipboard = () => {
    const reportText = generateReportText();
    
    // Canvas compatible safe copy fallback
    const textarea = document.createElement('textarea');
    textarea.value = reportText;
    textarea.style.position = 'fixed'; // prevent scrolling to bottom
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand('copy');
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch (err) {
      console.error('Failed to copy', err);
    }
    document.body.removeChild(textarea);
  };

  // Calculation for progress tracking
  const totalRecs = newRecs.length;
  const compliedRecs = newRecs.filter(r => r.status === 'Complied').length;
  const inProgressRecs = newRecs.filter(r => r.status === 'In Progress').length;
  const notStartedRecs = newRecs.filter(r => r.status === 'Not Started').length;
  const compliancePercentage = Math.round((compliedRecs / totalRecs) * 100);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      {/* Upper Navigation / Corporate Banner */}
      <header className="bg-slate-950 text-white shadow-xl border-b border-slate-800 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-red-600 p-2.5 rounded-lg flex items-center justify-center shadow-md">
              <ShieldAlert className="h-6 w-6 text-white animate-pulse" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">KTS VILLAGE SAFETY PORTAL</h1>
              <p className="text-xs text-slate-400">Risk Assessment & Interactive Compliance Tracker</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="px-3 py-1.5 rounded-full bg-slate-900 border border-slate-700 font-semibold text-slate-300">
              Ref: <span className="text-red-400 font-mono">{REPORT_METADATA.ref}</span>
            </span>
            <span className="px-3 py-1.5 rounded-full bg-slate-900 border border-slate-700 text-slate-300">
              Survey: <span className="font-semibold text-slate-100">{REPORT_METADATA.surveyDate}</span>
            </span>
            <a 
              href="tel:+60128887738"
              className="px-3 py-1.5 rounded-full bg-red-600/10 border border-red-500/20 text-red-400 font-medium hover:bg-red-600/20 transition-all"
            >
              Emergency Coordinator: +60128887738
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Executive Quick Overview Widgets */}
        <section className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
            <div>
              <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider block mb-1">Safety Audit Status</span>
              <h3 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
                Active Assessment
              </h3>
              <p className="text-sm text-slate-500 mt-2">Prepared by KTS Risk Management Sdn Bhd.</p>
            </div>
            <div className="mt-4 pt-4 border-t border-slate-100 text-xs text-slate-400 flex items-center gap-1.5">
              <Building className="h-3.5 w-3.5" /> Kuching Main Center
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between md:col-span-2">
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider block">Compliance Track Score</span>
                <span className="text-sm font-bold text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-full">{compliancePercentage}% Complied</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-3 mb-4">
                <div 
                  className="bg-indigo-600 h-3 rounded-full transition-all duration-500" 
                  style={{ width: `${compliancePercentage}%` }}
                ></div>
              </div>
              <div className="grid grid-cols-3 gap-2 text-center text-xs">
                <div className="p-2 bg-red-50 rounded-lg border border-red-100">
                  <div className="font-bold text-red-700 text-base">{notStartedRecs}</div>
                  <div className="text-red-500 font-medium">Pending</div>
                </div>
                <div className="p-2 bg-amber-50 rounded-lg border border-amber-100">
                  <div className="font-bold text-amber-700 text-base">{inProgressRecs}</div>
                  <div className="text-amber-500 font-medium">In Progress</div>
                </div>
                <div className="p-2 bg-green-50 rounded-lg border border-green-100">
                  <div className="font-bold text-green-700 text-base">{compliedRecs}</div>
                  <div className="text-green-500 font-medium">Complied</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-indigo-900 to-slate-900 text-white p-6 rounded-xl border border-slate-800 shadow-lg flex flex-col justify-between">
            <div>
              <span className="text-xs text-indigo-300 font-semibold uppercase tracking-wider block mb-1">Feedback Target</span>
              <h3 className="text-lg font-bold">WhatsApp Dispatch</h3>
              <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                Clicking dispatch automatically packs all compliance notes and forwards to:
              </p>
              <div className="mt-2 text-sm font-mono font-bold bg-slate-950/40 p-2 rounded text-indigo-300 flex items-center justify-center gap-1.5">
                +60128887738
              </div>
            </div>
            <a 
              href="#signoff-section"
              className="mt-4 text-xs font-semibold text-center bg-indigo-600 hover:bg-indigo-500 text-white py-2 px-3 rounded-lg shadow-md transition-colors block"
            >
              Jump to Sign-off
            </a>
          </div>
        </section>

        {/* Tab Navigation */}
        <div className="flex border-b border-slate-200 mb-8 overflow-x-auto whitespace-nowrap bg-white p-1 rounded-lg border">
          <button
            onClick={() => setActiveTab('new-recommendations')}
            className={`flex items-center gap-2 px-4 py-3 rounded-md font-semibold text-sm transition-all ${
              activeTab === 'new-recommendations' 
                ? 'bg-slate-950 text-white shadow-sm' 
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <ShieldAlert className="h-4 w-4" />
            New Audit Actions ({newRecs.length})
          </button>
          
          <button
            onClick={() => setActiveTab('risk-areas')}
            className={`flex items-center gap-2 px-4 py-3 rounded-md font-semibold text-sm transition-all ${
              activeTab === 'risk-areas' 
                ? 'bg-slate-950 text-white shadow-sm' 
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <Sliders className="h-4 w-4" />
            Property Zones & Risks ({ZONES_DATA.length})
          </button>
          
          <button
            onClick={() => setActiveTab('previous-recs')}
            className={`flex items-center gap-2 px-4 py-3 rounded-md font-semibold text-sm transition-all ${
              activeTab === 'previous-recs' 
                ? 'bg-slate-950 text-white shadow-sm' 
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <Clock className="h-4 w-4" />
            Previous Audit Tracker
          </button>

          <button
            onClick={() => setActiveTab('general-info')}
            className={`flex items-center gap-2 px-4 py-3 rounded-md font-semibold text-sm transition-all ${
              activeTab === 'general-info' 
                ? 'bg-slate-950 text-white shadow-sm' 
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <FileText className="h-4 w-4" />
            Report Metadata
          </button>
        </div>

        {/* TAB 1: New Audit Actions (THE INTERACTIVE COMPLIANCE CENTER) */}
        {activeTab === 'new-recommendations' && (
          <div>
            <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                  <Flame className="h-5 w-5 text-red-500" /> Key Safety Actions Requiring Response
                </h2>
                <p className="text-sm text-slate-500 mt-1">Please select the status and fill in your compliance update for each item below.</p>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={handleCopyClipboard}
                  className="flex items-center gap-2 text-xs font-semibold bg-white border border-slate-300 hover:border-slate-400 text-slate-700 py-2.5 px-4 rounded-lg shadow-sm transition-colors"
                >
                  <Copy className="h-3.5 w-3.5" />
                  {copied ? "Copied!" : "Copy Report Notes"}
                </button>
                <button 
                  onClick={handleSendWhatsApp}
                  className="flex items-center gap-2 text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white py-2.5 px-4 rounded-lg shadow-sm transition-colors"
                >
                  <Send className="h-3.5 w-3.5" />
                  WhatsApp Log
                </button>
              </div>
            </div>

            <div className="space-y-6">
              {newRecs.map((rec) => (
                <div 
                  key={rec.id} 
                  className={`bg-white rounded-xl border p-6 shadow-sm transition-all relative overflow-hidden ${
                    rec.status === 'Complied' 
                      ? 'border-green-300 bg-green-50/10' 
                      : rec.status === 'In Progress' 
                        ? 'border-amber-300 bg-amber-50/10' 
                        : 'border-slate-200'
                  }`}
                >
                  {/* Status Strip Accent */}
                  <div className={`absolute top-0 left-0 right-0 h-1.5 ${
                    rec.status === 'Complied' 
                      ? 'bg-green-500' 
                      : rec.status === 'In Progress' 
                        ? 'bg-amber-500' 
                        : 'bg-slate-400'
                  }`} />

                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
                    
                    {/* Left: Hazard and Recommendation details */}
                    <div className="flex-1 space-y-4">
                      <div className="flex items-center gap-2.5 flex-wrap">
                        <span className="font-mono text-xs font-extrabold px-2.5 py-1 rounded bg-slate-900 text-white">
                          REC {rec.id}
                        </span>
                        <h3 className="text-base font-bold text-slate-800">{rec.title}</h3>
                        
                        {/* Status pill badge */}
                        <span className={`text-xs px-2.5 py-0.5 rounded-full font-bold ${
                          rec.status === 'Complied' 
                            ? 'bg-green-100 text-green-800' 
                            : rec.status === 'In Progress' 
                              ? 'bg-amber-100 text-amber-800' 
                              : 'bg-slate-100 text-slate-600'
                        }`}>
                          {rec.status}
                        </span>
                      </div>

                      {/* Hazard Box */}
                      <div className="bg-red-50/50 rounded-lg p-3 border border-red-100">
                        <h4 className="text-xs font-bold text-red-800 uppercase tracking-wider flex items-center gap-1 mb-1">
                          <AlertTriangle className="h-3 w-3" /> Hazard Identification
                        </h4>
                        <p className="text-xs text-red-900 leading-relaxed">{rec.hazard}</p>
                      </div>

                      {/* Solution / Recommendation */}
                      <div className="bg-slate-50 rounded-lg p-3 border border-slate-200/60">
                        <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1 mb-1">
                          <CheckCircle className="h-3.5 w-3.5 text-slate-500" /> Recommended Action
                        </h4>
                        <p className="text-xs text-slate-600 leading-relaxed">{rec.recommendation}</p>
                      </div>

                      {/* Meta Info */}
                      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 border-t border-slate-100 text-xs text-slate-400">
                        <span className="flex items-center gap-1">
                          <User className="h-3.5 w-3.5" /> Owner: <strong className="text-slate-600">{rec.owner}</strong>
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5" /> Target Date: <strong className="text-slate-600">{rec.targetDate}</strong>
                        </span>
                      </div>
                    </div>

                    {/* Right: Interaction Form */}
                    <div className="lg:w-80 bg-slate-50/50 p-4 rounded-xl border border-slate-200 space-y-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">
                          1. Set Current Status
                        </label>
                        <div className="grid grid-cols-3 gap-1">
                          {['Not Started', 'In Progress', 'Complied'].map((statusOption) => (
                            <button
                              key={statusOption}
                              type="button"
                              onClick={() => updateRec(rec.id, 'status', statusOption)}
                              className={`text-xs py-2 px-1 rounded border font-medium transition-all text-center ${
                                rec.status === statusOption
                                  ? statusOption === 'Complied'
                                    ? 'bg-green-600 text-white border-green-600 font-semibold'
                                    : statusOption === 'In Progress'
                                      ? 'bg-amber-500 text-white border-amber-500 font-semibold'
                                      : 'bg-slate-600 text-white border-slate-600 font-semibold'
                                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-100'
                              }`}
                            >
                              {statusOption}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                          2. Compliance Annotation / Remarks
                        </label>
                        <textarea
                          rows={3}
                          value={rec.remarks}
                          onChange={(e) => updateRec(rec.id, 'remarks', e.target.value)}
                          placeholder="What steps have been/are being taken to resolve this?"
                          className="w-full text-xs p-2.5 border border-slate-300 rounded-lg focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 bg-white"
                        />
                      </div>
                    </div>

                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: Risk areas map */}
        {activeTab === 'risk-areas' && (
          <div>
            <div className="mb-6">
              <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                <MapPin className="h-5 w-5 text-red-500" /> Property Risk Areas Breakdown
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                Visual matrix of identified sections at KTS Village based on initial safety audit findings.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {ZONES_DATA.map((zone) => (
                <div key={zone.id} className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start mb-3 gap-2">
                    <h3 className="font-bold text-slate-800 text-base">{zone.name}</h3>
                    <span className={`text-xs font-bold font-mono uppercase px-3 py-1 rounded-full border ${zone.color}`}>
                      Rating: {zone.rating}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed mb-4">{zone.desc}</p>
                  
                  <div className="pt-3 border-t border-slate-100 flex justify-between items-center text-xs">
                    <span className="text-slate-400">Hazard Exposure</span>
                    <span className="font-semibold text-slate-600">
                      {zone.rating.includes('Poor') ? 'Severe Attention Required' : zone.rating.includes('Fair') ? 'Moderate Maintenance Needed' : 'Low Exposure / Monitor'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: Previous Recs Progress */}
        {activeTab === 'previous-recs' && (
          <div>
            <div className="mb-6">
              <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                <Clock className="h-5 w-5 text-indigo-500" /> Previous Recommendation Audit Logs
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                These recommendations from previous audits were reviewed during the May 2026 inspection.
              </p>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 shadow-sm divide-y divide-slate-200">
              {PREVIOUS_RECOMMENDATIONS.map((prev) => (
                <div key={prev.id} className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs font-mono font-bold bg-slate-100 text-slate-700 px-2 py-0.5 rounded border border-slate-200">
                        REF {prev.id}
                      </span>
                      <h4 className="font-bold text-slate-800">{prev.title}</h4>
                    </div>
                    <p className="text-xs text-slate-500">{prev.desc}</p>
                  </div>
                  <div>
                    <span className={`text-xs font-extrabold tracking-wide uppercase px-3 py-1.5 rounded-full border ${
                      prev.status === 'Closed' 
                        ? 'bg-green-50 border-green-200 text-green-700' 
                        : prev.status === 'Ongoing' 
                          ? 'bg-amber-50 border-amber-200 text-amber-700' 
                          : 'bg-blue-50 border-blue-200 text-blue-700'
                    }`}>
                      {prev.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Previous Approval Remarks */}
            <div className="bg-slate-900 text-slate-100 p-6 rounded-xl border border-slate-800 mt-6 shadow-md">
              <h3 className="font-bold text-base text-white flex items-center gap-2 mb-2">
                <Check className="h-5 w-5 text-green-400" /> Management Approval Notification
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Top management has provided formal approval for the systematic pruning, cutting, and removal of dead palm fronds and overhanging limbs before the end of the year. This effectively resolves and manages active worries raised in 
                <span className="text-amber-300 font-mono"> 25.05.01</span>, <span className="text-amber-300 font-mono"> 25.05.02</span>, and <span className="text-amber-300 font-mono"> 25.05.03</span>.
              </p>
            </div>
          </div>
        )}

        {/* TAB 4: General Info */}
        {activeTab === 'general-info' && (
          <div>
            <div className="mb-6">
              <h2 className="text-xl font-bold text-slate-800">Safety Survey Details</h2>
              <p className="text-sm text-slate-500 mt-1">Core context, scope, and distribution of Safety Survey Report KRM/SR/2605-044.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-4">
                <h3 className="font-bold text-slate-800 text-base border-b border-slate-100 pb-2">Survey Context & Purpose</h3>
                <div className="text-xs text-slate-500 space-y-3 leading-relaxed">
                  <p>
                    <strong>Purpose of Survey:</strong> Identify risks and potential exposures to property and business operations arising from fire and other insured perils. Formulated to adhere to Kuching municipal regulations, safety policies, and legal boundaries.
                  </p>
                  <p>
                    <strong>Property Age & Size:</strong> The property is over 20 years old. It spans a total land area of 16,160.79 square meters (equivalent to 173,953.28 square feet) along Jalan Permata, Kuching center.
                  </p>
                  <p>
                    <strong>Construct Specifications:</strong> Reinforced concrete frames with brick infill. Structural slabs support each floor to serve as reliable structural barriers and provide fire resistance.
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-4">
                <h3 className="font-bold text-slate-800 text-base border-b border-slate-100 pb-2 flex items-center gap-1.5">
                  <Users className="h-5 w-5 text-slate-500" /> Distribution & Personnel List
                </h3>
                
                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Report Audience</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {REPORT_METADATA.distribution.map((dist, idx) => (
                      <div key={idx} className="bg-slate-50 border border-slate-200/80 p-2 rounded-lg text-xs flex flex-col">
                        <strong className="text-slate-700">{dist.name}</strong>
                        <span className="text-slate-400 text-[10px] mt-0.5">{dist.role}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-3 border-t border-slate-100 grid grid-cols-2 gap-4 text-xs">
                    <div>
                      <span className="text-slate-400 block font-medium">Audited By:</span>
                      <strong className="text-slate-600 block mt-0.5">{REPORT_METADATA.preparedBy.join(', ')}</strong>
                      <span className="text-[10px] text-slate-400 font-mono">KTS Risk Management</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block font-medium">Review Checked By:</span>
                      <strong className="text-slate-600 block mt-0.5">{REPORT_METADATA.checkedBy}</strong>
                    </div>
                  </div>
                </div>

              </div>

            </div>
          </div>
        )}

        {/* INTERACTIVE STAKEHOLDER SIGN-OFF SECTION */}
        <section id="signoff-section" className="mt-12 bg-white rounded-xl border border-slate-300 shadow-lg overflow-hidden">
          <div className="bg-slate-950 p-6 text-white border-b border-slate-800">
            <h2 className="text-lg font-bold flex items-center gap-2">
              <PenTool className="h-5 w-5 text-indigo-400" /> Stakeholder Response, Acknowledgment & Dispatch
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Select your name from the presets or type details below to acknowledge this audit. Then dispatch directly to WhatsApp.
            </p>
          </div>

          <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Column 1: Preset Selectors */}
            <div className="space-y-4">
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                1. Choose Stakeholder Preset
              </h3>
              <div className="space-y-2">
                {REPORT_METADATA.distribution.map((stakeholder) => (
                  <button
                    key={stakeholder.name}
                    type="button"
                    onClick={() => selectStakeholderPreset(stakeholder.name, stakeholder.role)}
                    className={`w-full text-left p-3 rounded-lg border text-xs transition-all flex justify-between items-center ${
                      signOffName === stakeholder.name 
                        ? 'bg-indigo-50 border-indigo-500 text-indigo-950 font-semibold' 
                        : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <div>
                      <p className="block">{stakeholder.name}</p>
                      <span className="text-[10px] text-slate-400 font-normal">{stakeholder.role}</span>
                    </div>
                    {signOffName === stakeholder.name && (
                      <span className="bg-indigo-600 text-white rounded-full p-0.5">
                        <Check className="h-3 w-3" />
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Column 2: Sign-off Input Fields */}
            <div className="space-y-4">
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                2. Input Custom or Verify Sign-Off Details
              </h3>
              
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1">Signed Stakeholder Name</label>
                  <input
                    type="text"
                    required
                    value={signOffName}
                    onChange={(e) => setSignOffName(e.target.value)}
                    placeholder="Enter full name"
                    className="w-full text-xs p-2.5 border border-slate-300 rounded-lg focus:ring-1 focus:ring-indigo-500 bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1">Role / Designation</label>
                  <input
                    type="text"
                    value={signOffRole}
                    onChange={(e) => setSignOffRole(e.target.value)}
                    placeholder="e.g. Caretaker / Director"
                    className="w-full text-xs p-2.5 border border-slate-300 rounded-lg focus:ring-1 focus:ring-indigo-500 bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1">Acknowledgment Date</label>
                  <input
                    type="date"
                    value={signOffDate}
                    onChange={(e) => setSignOffDate(e.target.value)}
                    className="w-full text-xs p-2.5 border border-slate-300 rounded-lg focus:ring-1 focus:ring-indigo-500 bg-white font-mono"
                  />
                </div>
              </div>
            </div>

            {/* Column 3: Acknowledgment & Action Box */}
            <div className="bg-slate-50 p-5 rounded-xl border border-slate-200 flex flex-col justify-between">
              <div>
                <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  3. Sign-off Declaration
                </h3>
                
                <div className="space-y-2 text-xs text-slate-500 leading-relaxed mb-4">
                  <div className="flex items-start gap-2">
                    <input 
                      type="checkbox" 
                      id="declare-check" 
                      checked={isSigned} 
                      onChange={(e) => setIsSigned(e.target.checked)}
                      className="mt-0.5 h-4 w-4 text-indigo-600 border-slate-300 rounded" 
                    />
                    <label htmlFor="declare-check" className="cursor-pointer select-none">
                      I hereby declare and sign that the annotations & action steps provided in this compliance tracking portal are true, correct, and will be progressive monitored to assure continuous building safety.
                    </label>
                  </div>
                </div>

                {signOffName && (
                  <div className="bg-slate-100 p-2.5 rounded border border-dashed border-slate-300 text-[11px] font-mono mb-4 text-slate-600">
                    <span className="block font-bold">DIGITAL SIGNATURE STAMP:</span>
                    <span className="block font-semibold">/ {signOffName} /</span>
                    <span className="block mt-1">Role: {signOffRole || 'N/A'}</span>
                    <span>Date: {signOffDate}</span>
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <button
                  type="button"
                  onClick={handleSendWhatsApp}
                  disabled={!isSigned}
                  className={`w-full flex items-center justify-center gap-2 py-3 px-4 rounded-lg font-bold text-xs shadow transition-all ${
                    isSigned 
                      ? 'bg-emerald-600 hover:bg-emerald-500 text-white cursor-pointer' 
                      : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                  }`}
                >
                  <Send className="h-4 w-4" />
                  Dispatch Report via WhatsApp
                </button>
                
                <button
                  type="button"
                  onClick={handleCopyClipboard}
                  disabled={!isSigned}
                  className={`w-full flex items-center justify-center gap-2 py-2 px-4 rounded-lg font-bold text-xs transition-all ${
                    isSigned 
                      ? 'bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 cursor-pointer' 
                      : 'bg-slate-100 text-slate-400 border border-slate-200 cursor-not-allowed'
                  }`}
                >
                  <Copy className="h-3.5 w-3.5" />
                  {copied ? "Copied Output!" : "Copy Raw Report Text"}
                </button>
              </div>

            </div>

          </div>
        </section>

      </main>

      {/* Corporate footer */}
      <footer className="bg-slate-900 border-t border-slate-800 text-slate-400 py-8 mt-16 text-xs text-center">
        <div className="max-w-7xl mx-auto px-4 space-y-2">
          <p className="font-semibold text-slate-200">KTS RISK MANAGEMENT SDN BHD</p>
          <p className="text-[11px]">Company Registration No: 290610-D | Kuching Main Branch Office</p>
          <p className="text-slate-500 pt-4">&copy; {new Date().getFullYear()} KTS Risk Management. All safety structures and information comply with national and local fire guidelines.</p>
        </div>
      </footer>
    </div>
  );
}