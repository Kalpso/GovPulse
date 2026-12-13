import React, { useState } from 'react';
import { CitizenReport, AssetCategory } from '../../types';
import { store } from '../../services/store';
import { KENYA_COUNTIES } from '../../data/counties';
import {
  MessageSquare,
  Search,
  CheckCircle2,
  Clock,
  Camera,
  MapPin,
  ShieldCheck,
  AlertCircle,
  Sparkles,
  Phone,
  ArrowRight,
} from 'lucide-react';

interface CitizenPortalProps {
  reports: CitizenReport[];
  selectedCountyCode: string;
}

export const CitizenPortal: React.FC<CitizenPortalProps> = ({ reports, selectedCountyCode }) => {
  const [activeTab, setActiveTab] = useState<'report' | 'track'>('report');
  const [trackingQuery, setTrackingQuery] = useState('');
  const [trackedReport, setTrackedReport] = useState<CitizenReport | null>(null);
  const [trackError, setTrackError] = useState(false);

  // New Report Form state
  const [reportForm, setReportForm] = useState({
    category: 'Roads' as AssetCategory,
    description: '',
    countyCode: selectedCountyCode || '032',
    subcounty: 'Nakuru Town East',
    physicalLocation: '',
    contactPhone: '+254 712 345 678',
    photoUrl: '/src/assets/images/field_inspection_asset_1793704095395.jpg',
  });
  const [submittedToken, setSubmittedToken] = useState<string | null>(null);

  const categories: AssetCategory[] = [
    'Roads',
    'Streetlights',
    'Drainage',
    'Water infrastructure',
    'Public sanitation',
    'Bridges',
    'Health centres',
    'Schools',
    'Other public facilities',
  ];

  const currentCounty = KENYA_COUNTIES.find((c) => c.code === reportForm.countyCode) || KENYA_COUNTIES[31];

  const handleReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reportForm.description || !reportForm.physicalLocation) return;

    const newReport = store.addCitizenReport({
      category: reportForm.category,
      description: reportForm.description,
      countyCode: reportForm.countyCode,
      countyName: currentCounty.name,
      subcounty: reportForm.subcounty,
      physicalLocation: reportForm.physicalLocation,
      photoUrl: reportForm.photoUrl,
      contactPhone: reportForm.contactPhone,
    });

    setSubmittedToken(newReport.referenceToken);
    setReportForm({
      category: 'Roads',
      description: '',
      countyCode: selectedCountyCode || '032',
      subcounty: currentCounty.subcounties[0] || 'Central',
      physicalLocation: '',
      contactPhone: '',
      photoUrl: '/src/assets/images/field_inspection_asset_1793704095395.jpg',
    });
  };

  const handleLookupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTrackError(false);
    const cleaned = trackingQuery.trim().toUpperCase();
    const found = reports.find((r) => r.referenceToken.toUpperCase() === cleaned);
    if (found) {
      setTrackedReport(found);
    } else {
      setTrackedReport(null);
      setTrackError(true);
    }
  };

  return (
    <div className="space-y-6 pb-12 max-w-4xl mx-auto">
      {/* Top Banner */}
      <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 text-center space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950 text-cyan-400 border border-cyan-800 text-[11px] font-semibold">
          <MessageSquare className="w-3.5 h-3.5" />
          Public Infrastructure Accountability Portal
        </div>
        <h2 className="text-3xl font-extrabold text-white">
          Citizen Infrastructure Reporting & Tracking
        </h2>
        <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto leading-relaxed">
          Report damaged roads, broken streetlights, water pipeline bursts, or blocked stormwater drains directly to county public works departments.
        </p>

        {/* Tab switcher */}
        <div className="pt-4 flex items-center justify-center gap-2">
          <button
            onClick={() => {
              setActiveTab('report');
              setSubmittedToken(null);
            }}
            className={`px-5 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeTab === 'report'
                ? 'bg-cyan-600 text-white shadow-md shadow-cyan-500/20'
                : 'bg-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            Submit Infrastructure Report
          </button>
          <button
            onClick={() => setActiveTab('track')}
            className={`px-5 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeTab === 'track'
                ? 'bg-cyan-600 text-white shadow-md shadow-cyan-500/20'
                : 'bg-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            Track Existing Case Progress
          </button>
        </div>
      </div>

      {/* Success Token Banner */}
      {submittedToken && (
        <div className="p-6 rounded-2xl bg-cyan-950/80 border border-cyan-700 text-center space-y-3 animate-fade-in shadow-xl">
          <CheckCircle2 className="w-10 h-10 text-cyan-400 mx-auto" />
          <h3 className="text-lg font-bold text-white">Your Infrastructure Report Has Been Registered</h3>
          <p className="text-xs text-slate-300">
            Please record your unique tracking reference token to check real-time resolution progress:
          </p>
          <div className="inline-block p-3 rounded-xl bg-slate-950 border border-cyan-500/80 font-mono text-base font-bold text-cyan-400 tracking-wider">
            {submittedToken}
          </div>
          <div className="text-[11px] text-slate-400">
            Assigned to County Public Works Dispatch. Resolution updates are published directly to this reference.
          </div>
          <div>
            <button
              onClick={() => {
                setTrackingQuery(submittedToken);
                setActiveTab('track');
                const found = reports.find((r) => r.referenceToken === submittedToken);
                if (found) setTrackedReport(found);
              }}
              className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg text-xs font-semibold"
            >
              Track This Case Now
            </button>
          </div>
        </div>
      )}

      {/* Mode A: Submit Form */}
      {activeTab === 'report' && !submittedToken && (
        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 sm:p-8 space-y-6">
          <form onSubmit={handleReportSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Infrastructure Category *
                </label>
                <select
                  value={reportForm.category}
                  onChange={(e) =>
                    setReportForm({ ...reportForm, category: e.target.value as AssetCategory })
                  }
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-500"
                >
                  {categories.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Target County *</label>
                <select
                  value={reportForm.countyCode}
                  onChange={(e) => {
                    const c = KENYA_COUNTIES.find((k) => k.code === e.target.value);
                    setReportForm({
                      ...reportForm,
                      countyCode: e.target.value,
                      subcounty: c?.subcounties[0] || 'Central',
                    });
                  }}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3.5 py-2.5 text-xs text-white"
                >
                  {KENYA_COUNTIES.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.name} ({c.code})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Subcounty Zone *
                </label>
                <select
                  value={reportForm.subcounty}
                  onChange={(e) => setReportForm({ ...reportForm, subcounty: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3.5 py-2.5 text-xs text-white"
                >
                  {currentCounty.subcounties.map((sub, idx) => (
                    <option key={idx} value={sub}>
                      {sub}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Street / Landmark Location *
                </label>
                <input
                  type="text"
                  required
                  value={reportForm.physicalLocation}
                  onChange={(e) => setReportForm({ ...reportForm, physicalLocation: e.target.value })}
                  placeholder="e.g. Kenyatta Avenue near Town Hall roundabout"
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Description of Defect or Hazard *
              </label>
              <textarea
                rows={3}
                required
                value={reportForm.description}
                onChange={(e) => setReportForm({ ...reportForm, description: e.target.value })}
                placeholder="Describe the severity: e.g. Deep pothole damaging tyres, open manhole cover, or overflowing drain..."
                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-500"
              ></textarea>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Your Contact Phone (Protected & Anonymized) *
              </label>
              <input
                type="tel"
                required
                value={reportForm.contactPhone}
                onChange={(e) => setReportForm({ ...reportForm, contactPhone: e.target.value })}
                placeholder="+254 712 345 678"
                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3.5 py-2.5 text-xs text-white"
              />
              <span className="text-[11px] text-slate-500 mt-1 block">
                Your contact details are encrypted and will never appear on public reference lookups.
              </span>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-3.5 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold rounded-xl text-sm transition-all shadow-md shadow-cyan-500/20"
              >
                Submit Citizen Report & Generate Tracking Token
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Mode B: Track Case */}
      {activeTab === 'track' && (
        <div className="space-y-6">
          {/* Tracking Search Bar */}
          <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6">
            <form onSubmit={handleLookupSubmit} className="space-y-3">
              <label className="block text-xs font-semibold text-slate-300">
                Enter Your GovPulse Reference Token:
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={trackingQuery}
                  onChange={(e) => setTrackingQuery(e.target.value)}
                  placeholder="e.g. GPK-2026-NKR-8942"
                  className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white font-mono focus:outline-none focus:border-cyan-500 uppercase"
                  required
                />
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5"
                >
                  <Search className="w-4 h-4" />
                  Lookup
                </button>
              </div>

              <div className="text-[11px] text-slate-500">
                Sample tokens to try: <span className="font-mono text-cyan-400">GPK-2026-NKR-8942</span> (Nakuru),{' '}
                <span className="font-mono text-cyan-400">GPK-2026-NBI-4112</span> (Nairobi),{' '}
                <span className="font-mono text-cyan-400">GPK-2026-NKR-8955</span>.
              </div>
            </form>

            {trackError && (
              <div className="mt-4 p-3 rounded-xl bg-rose-950/60 border border-rose-800 text-rose-300 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>Reference token not found. Please verify the code or submit a new inquiry.</span>
              </div>
            )}
          </div>

          {/* Tracked Case Details */}
          {trackedReport && (
            <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 sm:p-8 space-y-6 animate-fade-in shadow-xl">
              <div className="flex items-start justify-between flex-wrap gap-3 border-b border-slate-800 pb-4">
                <div>
                  <span className="font-mono text-xs font-bold text-cyan-400 bg-cyan-950 border border-cyan-800 px-2.5 py-0.5 rounded">
                    {trackedReport.referenceToken}
                  </span>
                  <h3 className="text-lg font-bold text-white mt-1.5">{trackedReport.category} Issue</h3>
                  <div className="text-xs text-slate-400 mt-0.5">
                    {trackedReport.physicalLocation} · {trackedReport.subcounty}, {trackedReport.countyName} County
                  </div>
                </div>

                <div className="text-right">
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-cyan-950 text-cyan-300 border border-cyan-800">
                    Status: {trackedReport.status}
                  </span>
                  <div className="text-[11px] text-slate-500 font-mono mt-1">
                    Logged: {trackedReport.dateReported}
                  </div>
                </div>
              </div>

              {/* Citizen Description */}
              <div>
                <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
                  Reported Issue
                </div>
                <p className="text-xs sm:text-sm text-slate-200 bg-slate-950 p-4 rounded-xl border border-slate-800 leading-relaxed">
                  {trackedReport.description}
                </p>
              </div>

              {/* Progress Milestones Timeline */}
              <div>
                <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
                  Resolution Audit Progress
                </div>

                <div className="space-y-3">
                  {trackedReport.statusUpdates.map((step, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 text-xs flex items-start gap-3"
                    >
                      <div className="w-6 h-6 rounded-full bg-cyan-950 border border-cyan-700 text-cyan-400 flex items-center justify-center font-bold shrink-0 text-xs font-mono">
                        {idx + 1}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-white">{step.stage}</span>
                          <span className="text-[10px] text-slate-500 font-mono">{step.timestamp}</span>
                        </div>
                        <p className="text-slate-300 text-[11px] mt-0.5 leading-relaxed">
                          {step.notes}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800/80 text-[11px] text-slate-500 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>
                  Privacy Protection: Citizen contact credentials are cryptographic and shielded from public display under Kenya Data Protection Act 2019.
                </span>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
