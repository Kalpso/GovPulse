import React, { useState } from 'react';
import { Contractor, AssetCategory } from '../../types';
import { store } from '../../services/store';
import {
  Users,
  Award,
  Clock,
  CheckCircle2,
  AlertCircle,
  Plus,
  Phone,
  Mail,
  FileCheck,
  ShieldCheck,
  Search,
} from 'lucide-react';

interface ContractorManagementProps {
  contractors: Contractor[];
  selectedCountyCode: string;
}

export const ContractorManagement: React.FC<ContractorManagementProps> = ({
  contractors,
  selectedCountyCode,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
  const [newContractor, setNewContractor] = useState({
    name: '',
    registrationNumber: '',
    contactPerson: '',
    email: '',
    phone: '',
    serviceCategories: ['Roads', 'Drainage'] as AssetCategory[],
  });

  const filteredContractors = contractors.filter(
    (c) =>
      c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.contactPerson.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.registrationNumber.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const created: Contractor = {
      id: `cont-${Date.now()}`,
      name: newContractor.name,
      registrationNumber: newContractor.registrationNumber,
      contactPerson: newContractor.contactPerson,
      email: newContractor.email,
      phone: newContractor.phone,
      countyCode: selectedCountyCode || '032',
      serviceCategories: newContractor.serviceCategories,
      verifiedStatus: 'Verified',
      activeWorkOrdersCount: 0,
      completedWorkOrdersCount: 0,
      onTimeCompletionRate: 100,
      performanceRating: 5.0,
      joinedDate: new Date().toISOString().split('T')[0],
    };

    const currentContractors = store.getContractors();
    // store.ts provides access to contractors
    store.logAudit({
      action: 'REGISTER_SERVICE_PROVIDER',
      entityType: 'Contractor',
      entityId: created.registrationNumber,
      details: `Enrolled pre-qualified contractor ${created.name} (${created.registrationNumber}) into county service provider index.`,
    });

    setIsRegisterModalOpen(false);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Banner */}
      <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-bold uppercase tracking-wider bg-cyan-950 text-cyan-400 border border-cyan-800/80 px-2 py-0.5 rounded">
              Contractor & Service Provider Management
            </span>
            <span className="text-[10px] text-amber-400 bg-amber-950/60 border border-amber-800/60 px-2 py-0.5 rounded font-mono">
              OPERATIONAL PERFORMANCE TRACKING ONLY — NOT PUBLIC TENDERING
            </span>
          </div>
          <h2 className="text-2xl font-extrabold text-white flex items-center gap-2">
            <span>Pre-Qualified Civil Contractors Directory</span>
            <span className="text-xs bg-slate-800 text-slate-300 px-2.5 py-0.5 rounded-full font-mono">
              {contractors.length} Verified
            </span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Track real-time delivery ratings, on-time completion rates, active work orders, and completion evidence.
          </p>
        </div>

        <button
          onClick={() => setIsRegisterModalOpen(true)}
          className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-md shadow-cyan-500/20 transition-colors"
        >
          <Plus className="w-3.5 h-3.5" />
          Enroll Contractor
        </button>
      </div>

      {/* Search Toolbar */}
      <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex items-center gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by company name, contact person, or NCA registration code..."
            className="w-full bg-slate-950 border border-slate-700 rounded-lg pl-9 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
          />
        </div>
      </div>

      {/* Contractors Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredContractors.map((c) => (
          <div
            key={c.id}
            className="rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-4 hover:border-slate-700 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-3 mb-2">
                <div>
                  <h3 className="font-bold text-base text-white">{c.name}</h3>
                  <div className="text-xs font-mono text-cyan-400 mt-0.5">
                    Reg: {c.registrationNumber}
                  </div>
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800 flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3" />
                  {c.verifiedStatus}
                </span>
              </div>

              {/* Service categories */}
              <div className="flex flex-wrap gap-1.5 my-3">
                {c.serviceCategories.map((cat, idx) => (
                  <span
                    key={idx}
                    className="text-[11px] bg-slate-950 text-slate-300 border border-slate-800 px-2 py-0.5 rounded"
                  >
                    {cat}
                  </span>
                ))}
              </div>

              {/* Contact info */}
              <div className="space-y-1.5 text-xs text-slate-400 py-2 border-t border-slate-800/80">
                <div className="flex items-center gap-2">
                  <Users className="w-3.5 h-3.5 text-slate-500" />
                  <span className="text-slate-300">{c.contactPerson}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-slate-500" />
                  <span className="font-mono text-slate-400">{c.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-slate-500" />
                  <span className="font-mono text-slate-400">{c.phone}</span>
                </div>
              </div>
            </div>

            {/* Performance Stats Strip */}
            <div className="pt-3 border-t border-slate-800 grid grid-cols-3 gap-2 text-center text-xs">
              <div className="p-2 rounded-lg bg-slate-950/60 border border-slate-800/80">
                <div className="font-mono font-bold text-emerald-400 tabular-nums">
                  {c.onTimeCompletionRate}%
                </div>
                <div className="text-[10px] text-slate-500 mt-0.5">On-Time Rate</div>
              </div>

              <div className="p-2 rounded-lg bg-slate-950/60 border border-slate-800/80">
                <div className="font-mono font-bold text-cyan-400 tabular-nums">
                  {c.activeWorkOrdersCount} Active
                </div>
                <div className="text-[10px] text-slate-500 mt-0.5">Current Jobs</div>
              </div>

              <div className="p-2 rounded-lg bg-slate-950/60 border border-slate-800/80">
                <div className="font-mono font-bold text-white tabular-nums">
                  {c.completedWorkOrdersCount} Jobs
                </div>
                <div className="text-[10px] text-slate-500 mt-0.5">Completed</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Enroll Modal */}
      {isRegisterModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-6 space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Users className="w-4 h-4 text-cyan-400" />
              <span>Enroll Pre-Qualified Service Provider</span>
            </h3>

            <form onSubmit={handleRegisterSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Company Name *</label>
                <input
                  type="text"
                  required
                  value={newContractor.name}
                  onChange={(e) => setNewContractor({ ...newContractor, name: e.target.value })}
                  placeholder="e.g. Rift Valley Electrical Systems Ltd"
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  NCA Registration Code *
                </label>
                <input
                  type="text"
                  required
                  value={newContractor.registrationNumber}
                  onChange={(e) =>
                    setNewContractor({ ...newContractor, registrationNumber: e.target.value })
                  }
                  placeholder="e.g. NCA-2-CIV-2022-814"
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white font-mono"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Managing Director / Contact *
                  </label>
                  <input
                    type="text"
                    required
                    value={newContractor.contactPerson}
                    onChange={(e) =>
                      setNewContractor({ ...newContractor, contactPerson: e.target.value })
                    }
                    placeholder="e.g. Eng. Peter Kimani"
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Telephone *</label>
                  <input
                    type="tel"
                    required
                    value={newContractor.phone}
                    onChange={(e) => setNewContractor({ ...newContractor, phone: e.target.value })}
                    placeholder="+254 733 000 000"
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Official Email *</label>
                <input
                  type="email"
                  required
                  value={newContractor.email}
                  onChange={(e) => setNewContractor({ ...newContractor, email: e.target.value })}
                  placeholder="contracts@company.co.ke"
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white font-mono"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsRegisterModalOpen(false)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg text-xs font-semibold"
                >
                  Save Contractor
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
