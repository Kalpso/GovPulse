import React, { useState } from 'react';
import { store } from '../../services/store';
import {
  ShieldCheck,
  Building2,
  MapPin,
  ArrowRight,
  Activity,
  Layers,
  Wrench,
  Smartphone,
  Users,
  Coins,
  Map,
  MessageSquare,
  CheckCircle2,
  Lock,
  Search,
  Sparkles,
} from 'lucide-react';
import { KENYA_COUNTIES } from '../../data/counties';

interface PublicWebsiteProps {
  onSelectView: (view: string) => void;
  onOpenAuth: () => void;
}

export const PublicWebsite: React.FC<PublicWebsiteProps> = ({ onSelectView, onOpenAuth }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    workEmail: '',
    institutionType: 'County Government' as const,
    institutionName: 'County Government of Nakuru',
    jobTitle: 'County Secretary / Operations Director',
    phoneNumber: '+254 722 000 000',
    estimatedAssets: '500 - 2,500 Assets',
  });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const handleSubmitLead = (e: React.FormEvent) => {
    e.preventDefault();
    store.addDemoLead(formData);
    setFormSubmitted(true);
  };

  const faqs = [
    {
      q: 'How does GovPulse Kenya align with Kenya\'s devolved government structure?',
      a: 'GovPulse Kenya implements strict multi-tenant institutional isolation. Each of the 47 County Governments operates its own sovereign administrative environment with private asset registers, departmental workflows, and finance monitoring. National aggregation is strictly governed by statutory data-sharing permissions without compromising county autonomy.',
    },
    {
      q: 'Is GovPulse Kenya connected to IFMIS or eCitizen?',
      a: 'GovPulse is an operational asset management and maintenance workflow engine. It records approved maintenance budgets, cost estimates, and verifiable contractor delivery milestones. It is not an official government payment gateway or IFMIS replacement, but provides clean API structures for prospective authorized integration.',
    },
    {
      q: 'Can field inspectors operate in rural locations with low mobile connectivity?',
      a: 'Yes. The field inspection engine is designed with offline-first local queue storage. Inspectors record asset conditions, attach geotagged inspection evidence, and capture hardware readings offline. When connectivity is restored, submissions are safely synchronized with tamper-proof cryptographic timestamps.',
    },
    {
      q: 'How does the Citizen Reporting Portal protect whistleblower and public privacy?',
      a: 'Citizens receive a unique reference tracking token (e.g. GPK-2026-NKR-8942) to monitor resolution progress publicly. No personal phone numbers, names, or internal officer notes are ever exposed on the public lookup endpoint, aligning with the Kenya Data Protection Act 2019.',
    },
  ];

  return (
    <div className="bg-slate-950 text-slate-100 min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-12 pb-24 overflow-hidden border-b border-slate-800">
        <div className="absolute inset-0 z-0 opacity-20 pointer-events-none bg-[radial-gradient(#0ea5e9_1px,transparent_1px)] [background-size:24px_24px]"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-950/80 border border-cyan-800/80 text-xs text-cyan-300">
                <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
                <span className="font-medium">One Nation · 47 Counties · One Intelligent Platform</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
                Intelligence Behind Every{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-400">
                  Public Asset.
                </span>
              </h1>

              <p className="text-lg text-slate-300 max-w-2xl leading-relaxed">
                Connecting national ministries, county governments, and public service operations through intelligent digital infrastructure management. Real-time condition telemetry, automated maintenance dispatch, and citizen accountability.
              </p>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  onClick={() => onSelectView('county')}
                  className="px-6 py-3.5 rounded-xl font-semibold text-sm bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 shadow-lg shadow-cyan-500/25 transition-all flex items-center gap-2 group cursor-pointer"
                >
                  <span>Explore Platform (Nakuru Demo)</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  onClick={() => {
                    const el = document.getElementById('demo-request-section');
                    el?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-6 py-3.5 rounded-xl font-semibold text-sm bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 hover:text-white transition-colors cursor-pointer"
                >
                  Request Institutional Demo
                </button>
              </div>

              {/* KPI Strip */}
              <div className="pt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-slate-800/80">
                <div>
                  <div className="text-2xl font-bold font-mono text-cyan-400">47</div>
                  <div className="text-xs text-slate-400 font-medium mt-0.5">Counties Ready</div>
                </div>
                <div>
                  <div className="text-2xl font-bold font-mono text-white">KES 84.6B</div>
                  <div className="text-xs text-slate-400 font-medium mt-0.5">Tracked Valuation</div>
                </div>
                <div>
                  <div className="text-2xl font-bold font-mono text-emerald-400">1,420+</div>
                  <div className="text-xs text-slate-400 font-medium mt-0.5">Monitored Assets</div>
                </div>
                <div>
                  <div className="text-2xl font-bold font-mono text-blue-400">96.4%</div>
                  <div className="text-xs text-slate-400 font-medium mt-0.5">SLA Verification</div>
                </div>
              </div>
            </div>

            {/* Right Media Column: Generated Hero Image */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden border border-slate-800 shadow-2xl bg-slate-900 group">
                <img
                  src="/src/assets/images/govpulse_hero_network_1793704093682.jpg"
                  alt="GovPulse Kenya Infrastructure Digital Network"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-cover transform group-hover:scale-102 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>

                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-slate-950/80 backdrop-blur-md border border-slate-800/90 flex items-center justify-between">
                  <div>
                    <div className="text-xs font-semibold text-white flex items-center gap-1.5">
                      <Activity className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                      Nakuru - Nairobi Infrastructure Grid
                    </div>
                    <div className="text-[11px] text-slate-400 mt-0.5">
                      Real-time GIS telemetry & bridge vibration nodes
                    </div>
                  </div>
                  <button
                    onClick={() => onSelectView('maps')}
                    className="px-3 py-1.5 bg-cyan-600/30 hover:bg-cyan-600/50 text-cyan-300 border border-cyan-500/30 rounded-lg text-xs font-medium transition-colors"
                  >
                    Open GIS
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Pillars / Enterprise Architecture Grid */}
      <section className="py-20 border-b border-slate-800 bg-slate-950/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-xs uppercase tracking-widest font-bold text-cyan-400">
              Enterprise Ecosystem
            </h2>
            <h3 className="text-3xl font-bold text-white">
              End-to-End Governance of Public Infrastructure
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Designed from first principles to meet the operational demands of county departments, statutory authorities, national ministries, and citizens.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 transition-all space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-xl bg-cyan-950/80 border border-cyan-800 text-cyan-400 flex items-center justify-center">
                  <Layers className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-bold text-white">Public Asset Registry</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Full lifecycle custody for 15 public asset categories including roads, bridges, hospitals, bulk water extraction, streetlights, and educational complexes. Automated depreciation and maintenance audits.
                </p>
              </div>
              <button
                onClick={() => onSelectView('assets')}
                className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 flex items-center gap-1.5 transition-colors pt-2"
              >
                <span>Inspect Asset Registry</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Card 2 */}
            <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 transition-all space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-xl bg-blue-950/80 border border-blue-800 text-blue-400 flex items-center justify-center">
                  <Wrench className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-bold text-white">8-Stage Maintenance Workflow</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Strict administrative progression: Incident Reporting ➔ Field Inspection ➔ Engineering Verification ➔ Work Order Creation ➔ Contractor Assignment ➔ Executive Approval ➔ Execution ➔ Audit Closure.
                </p>
              </div>
              <button
                onClick={() => onSelectView('maintenance')}
                className="text-xs font-semibold text-blue-400 hover:text-blue-300 flex items-center gap-1.5 transition-colors pt-2"
              >
                <span>Track Maintenance Pipeline</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Card 3 */}
            <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 transition-all space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-xl bg-indigo-950/80 border border-indigo-800 text-indigo-400 flex items-center justify-center">
                  <Smartphone className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-bold text-white">Mobile Field Telemetry</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Rugged field inspection console for civil engineers. Real-time GPS coordinate capture, photographic condition evidence, offline storage sync, and automated structural health score calculations.
                </p>
              </div>
              <button
                onClick={() => onSelectView('inspections')}
                className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 flex items-center gap-1.5 transition-colors pt-2"
              >
                <span>Open Field Operations</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Field Inspection Spotlight with Generated Image */}
      <section className="py-20 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 relative">
              <div className="rounded-2xl overflow-hidden border border-slate-800 shadow-xl bg-slate-900">
                <img
                  src="/src/assets/images/field_inspection_asset_1793704095395.jpg"
                  alt="Senior Inspector Assessing Water Infrastructure in Nakuru"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-cover"
                />
              </div>
              <div className="mt-4 flex items-center justify-between text-xs text-slate-400 px-2">
                <span>Field Structural Assessment · Nakuru Municipal Water</span>
                <span className="font-mono text-cyan-400">NAK-WAT-0077 Verified</span>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cyan-400">
                <ShieldCheck className="w-4 h-4" />
                Rigorous Accountability & Field Evidence
              </div>

              <h3 className="text-3xl font-bold text-white">
                Eliminating Ghost Projects and Disconnected Infrastructure Reports
              </h3>

              <p className="text-sm text-slate-300 leading-relaxed">
                Traditional paper-based maintenance forms lead to inaccurate condition reports, inflated billings, and overlooked infrastructure fatigue. GovPulse requires cryptographic device timestamps, tamper-resistant GPS location telemetry, and photographic proof before any work order can be closed or funds disbursed.
              </p>

              <div className="space-y-3 pt-2">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-sm font-semibold text-white">Verified Geolocation Capture</div>
                    <div className="text-xs text-slate-400">Inspectors cannot sign off from an office; device telemetry confirms physical site presence.</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-sm font-semibold text-white">Contractor Performance Rating</div>
                    <div className="text-xs text-slate-400">Real-time track record of on-time delivery, structural defect rates, and verified invoice milestones.</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-sm font-semibold text-white">Citizen Verification Loop</div>
                    <div className="text-xs text-slate-400">Direct feedback loop where citizens see when potholes, bursts, or broken streetlights are restored.</div>
                  </div>
                </div>
              </div>

              <div className="pt-4 flex items-center gap-4">
                <button
                  onClick={() => onSelectView('citizen')}
                  className="px-5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 hover:border-slate-600 text-xs font-semibold text-white flex items-center gap-2"
                >
                  <MessageSquare className="w-4 h-4 text-cyan-400" />
                  Test Citizen Portal
                </button>
                <button
                  onClick={() => onSelectView('finance')}
                  className="px-5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 hover:border-slate-600 text-xs font-semibold text-white flex items-center gap-2"
                >
                  <Coins className="w-4 h-4 text-emerald-400" />
                  View Fiscal Intelligence
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 47 Counties Architectural Readiness */}
      <section className="py-20 border-b border-slate-800 bg-slate-950/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="text-xs uppercase tracking-widest font-bold text-cyan-400 mb-2">
                Decentralized & Multi-Tenant
              </div>
              <h3 className="text-3xl font-bold text-white">
                Pre-Configured Architecture for All 47 Counties
              </h3>
              <p className="text-sm text-slate-400 mt-2 max-w-2xl">
                Every county in Kenya possesses a dedicated institutional tenant identifier, configurable departmental structure, and sovereign audit isolation.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-400">Lead Pilot County:</span>
              <span className="text-xs font-bold text-white bg-cyan-950 border border-cyan-800 px-3 py-1.5 rounded-lg">
                Nakuru County (032)
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {KENYA_COUNTIES.slice(0, 18).map((county) => (
              <div
                key={county.code}
                onClick={() => {
                  store.setSelectedCountyCode(county.code);
                  onSelectView('county');
                }}
                className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                  county.code === '032'
                    ? 'bg-cyan-950/60 border-cyan-500 shadow-md shadow-cyan-500/10'
                    : 'bg-slate-900/60 border-slate-800 hover:border-slate-700 hover:bg-slate-900'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-bold text-white truncate">{county.name}</span>
                  <span className="text-[10px] font-mono text-slate-500">{county.code}</span>
                </div>
                <div className="text-[11px] text-slate-400 truncate">{county.capital}</div>
                <div className="mt-2 text-[10px] text-cyan-400/80 font-mono">
                  {county.code === '032' ? '★ Live Demo' : `${county.subcounties.length} Subcounties`}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <button
              onClick={() => onSelectView('county')}
              className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 inline-flex items-center gap-1.5"
            >
              <span>View complete 47-county command console</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* Institutional Demonstration Request Form */}
      <section id="demo-request-section" className="py-20 border-b border-slate-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="rounded-3xl bg-slate-900/80 border border-slate-800 p-8 sm:p-12 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>

            <div className="text-center max-w-xl mx-auto mb-10 space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950 border border-cyan-800 text-[11px] font-semibold text-cyan-400">
                <Sparkles className="w-3.5 h-3.5" /> Institutional Demonstration Request
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white">
                Schedule a Tailored Demonstration
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                Experience GovPulse Kenya configured specifically for your ministry, county department, or public agency asset inventory.
              </p>
            </div>

            {formSubmitted ? (
              <div className="p-8 text-center space-y-4 rounded-2xl bg-cyan-950/40 border border-cyan-800">
                <CheckCircle2 className="w-12 h-12 text-cyan-400 mx-auto" />
                <h4 className="text-lg font-bold text-white">Demonstration Request Recorded</h4>
                <p className="text-xs text-slate-300 max-w-md mx-auto">
                  Thank you, <span className="text-white font-medium">{formData.fullName}</span>. Your institutional submission has been securely recorded into the GovPulse administrative queue. An enterprise solutions specialist will contact you at <span className="text-cyan-300 font-mono">{formData.workEmail}</span>.
                </p>
                <div className="pt-2">
                  <button
                    onClick={() => {
                      setFormSubmitted(false);
                      onSelectView('county');
                    }}
                    className="px-5 py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg text-xs font-semibold transition-colors"
                  >
                    Enter Live Demo Environment
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmitLead} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">
                      Officer Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="e.g. Eng. Mary Kariuki"
                      className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">
                      Official Work Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.workEmail}
                      onChange={(e) => setFormData({ ...formData, workEmail: e.target.value })}
                      placeholder="e.g. m.kariuki@nakuru.go.ke"
                      className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">
                      Institution Category *
                    </label>
                    <select
                      value={formData.institutionType}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          institutionType: e.target.value as any,
                        })
                      }
                      className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-500"
                    >
                      <option value="County Government">County Government</option>
                      <option value="National Ministry">National Ministry / Department</option>
                      <option value="State Agency">State Corporation / Authority</option>
                      <option value="Municipality">City / Municipality Board</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">
                      Institution / County Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.institutionName}
                      onChange={(e) => setFormData({ ...formData, institutionName: e.target.value })}
                      placeholder="e.g. County Government of Nakuru"
                      className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">
                      Official Job Title *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.jobTitle}
                      onChange={(e) => setFormData({ ...formData, jobTitle: e.target.value })}
                      placeholder="e.g. County Executive Committee Member"
                      className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">
                      Direct Telephone *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phoneNumber}
                      onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                      placeholder="+254 722 000 000"
                      className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-3.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold rounded-xl text-sm transition-all shadow-lg shadow-cyan-500/20"
                  >
                    Submit Institutional Demonstration Request
                  </button>
                </div>

                <div className="text-[11px] text-center text-slate-500 pt-1">
                  Submissions are handled pursuant to the Kenya Data Protection Act 2019. Non-disclosure agreements available upon request.
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="py-20 border-b border-slate-800 bg-slate-950/60">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12 space-y-2">
            <h3 className="text-2xl font-bold text-white">Frequently Addressed Questions</h3>
            <p className="text-xs text-slate-400">Institutional Governance & System Boundaries</p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-slate-800 bg-slate-900/60 overflow-hidden"
              >
                <button
                  onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                  className="w-full p-4 text-left font-semibold text-sm text-white flex items-center justify-between gap-4"
                >
                  <span>{faq.q}</span>
                  <span className="text-cyan-400 text-lg leading-none">
                    {activeFaq === idx ? '−' : '+'}
                  </span>
                </button>
                {activeFaq === idx && (
                  <div className="px-4 pb-4 text-xs text-slate-300 leading-relaxed border-t border-slate-800/60 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
