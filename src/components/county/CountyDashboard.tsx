import React, { useState } from 'react';
import { CountyInfo, AssetRecord, MaintenanceRequest, FieldInspection, Contractor, DepartmentBudget } from '../../types';
import {
  Building2,
  Layers,
  Wrench,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Coins,
  MapPin,
  TrendingUp,
  FileText,
  UserCheck,
  ChevronRight,
  Shield,
  Plus,
} from 'lucide-react';
import { KENYA_COUNTIES } from '../../data/counties';

interface CountyDashboardProps {
  county: CountyInfo;
  assets: AssetRecord[];
  maintenance: MaintenanceRequest[];
  inspections: FieldInspection[];
  contractors: Contractor[];
  budgets: DepartmentBudget[];
  onSelectView: (view: string) => void;
  onSelectCounty: (code: string) => void;
  onOpenNewAssetModal?: () => void;
  onOpenNewMaintenanceModal?: () => void;
}

export const CountyDashboard: React.FC<CountyDashboardProps> = ({
  county,
  assets,
  maintenance,
  inspections,
  contractors,
  budgets,
  onSelectView,
  onSelectCounty,
  onOpenNewAssetModal,
  onOpenNewMaintenanceModal,
}) => {
  const [selectedDeptFilter, setSelectedDeptFilter] = useState('All');

  // Filter records by this county (e.g. 032)
  const countyAssets = assets.filter((a) => a.countyCode === county.code);
  const countyMaintenance = maintenance.filter((m) => m.countyCode === county.code);
  const countyInspections = inspections.filter((i) => i.countyCode === county.code);
  const countyContractors = contractors.filter((c) => c.countyCode === county.code);
  const countyBudgets = budgets.filter((b) => b.countyCode === county.code);

  const totalAssetsCount = countyAssets.length;
  const operationalCount = countyAssets.filter((a) => a.status === 'Operational').length;
  const requiresMaintCount = countyAssets.filter((a) => a.status === 'Requires Maintenance' || a.condition === 'Poor' || a.condition === 'Critical').length;
  const criticalIncidentsCount = countyMaintenance.filter((m) => m.severity === 'Critical' && m.status !== 'Closed').length;
  const openWorkOrdersCount = countyMaintenance.filter((m) => m.status !== 'Closed').length;
  const completedMaintCount = countyMaintenance.filter((m) => m.status === 'Closed').length;

  const totalValuationKES = countyAssets.reduce((acc, curr) => acc + curr.estimatedValueKES, 0);
  const totalAllocatedKES = countyBudgets.reduce((acc, curr) => acc + curr.allocatedBudgetKES, 0);
  const totalRecordedExpKES = countyBudgets.reduce((acc, curr) => acc + curr.recordedExpenditureKES, 0);

  const departments = [
    'Roads, Transport & Energy',
    'Health Services',
    'Water, Environment & Natural Resources',
    'Infrastructure & Public Works',
    'Agriculture, Livestock & Fisheries',
  ];

  return (
    <div className="space-y-6 pb-12">
      {/* Top Banner: Demonstration Flag & County Context Bar */}
      <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-bold uppercase tracking-wider bg-cyan-950 text-cyan-400 border border-cyan-800/80 px-2 py-0.5 rounded">
              County Command Centre · County {county.code}
            </span>
            <span className="text-[10px] text-amber-400 bg-amber-950/60 border border-amber-800/60 px-2 py-0.5 rounded font-mono">
              DEMONSTRATION DATA — NOT OFFICIAL GOVERNMENT RECORDS
            </span>
          </div>
          <h2 className="text-2xl font-extrabold text-white flex items-center gap-2">
            <span>County Government of {county.name}</span>
            {county.code === '032' && (
              <span className="text-xs bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 px-2 py-0.5 rounded-full font-medium">
                Lead Demonstration Environment
              </span>
            )}
          </h2>
          <div className="text-xs text-slate-400 flex items-center gap-3 mt-1">
            <span>Capital: {county.capital}</span>
            <span>·</span>
            <span>Region: {county.region}</span>
            <span>·</span>
            <span className="font-mono">Pop. {county.population.toLocaleString()}</span>
            <span>·</span>
            <span>{county.subcounties.length} Subcounties</span>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2.5 w-full md:w-auto">
          {onOpenNewAssetModal && (
            <button
              onClick={onOpenNewAssetModal}
              className="flex-1 md:flex-initial px-3.5 py-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors shadow-sm"
            >
              <Plus className="w-3.5 h-3.5" />
              Register Asset
            </button>
          )}
          {onOpenNewMaintenanceModal && (
            <button
              onClick={onOpenNewMaintenanceModal}
              className="flex-1 md:flex-initial px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white border border-slate-700 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
            >
              <Wrench className="w-3.5 h-3.5 text-cyan-400" />
              Report Incident
            </button>
          )}
          <button
            onClick={() => onSelectView('maps')}
            className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg text-xs font-semibold flex items-center gap-1.5"
            title="Open GIS map for this county"
          >
            <MapPin className="w-3.5 h-3.5 text-emerald-400" />
            GIS Map
          </button>
        </div>
      </div>

      {/* Primary KPI Grid (Tabular Numerals) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
          <div className="text-xs text-slate-400 font-medium flex items-center justify-between">
            <span>Registered Assets</span>
            <Layers className="w-3.5 h-3.5 text-cyan-400" />
          </div>
          <div className="text-2xl font-bold font-mono text-white mt-1 tabular-nums">
            {totalAssetsCount}
          </div>
          <div className="text-[11px] text-slate-500 mt-1">In active custody</div>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
          <div className="text-xs text-slate-400 font-medium flex items-center justify-between">
            <span>Operational Assets</span>
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
          </div>
          <div className="text-2xl font-bold font-mono text-emerald-400 mt-1 tabular-nums">
            {operationalCount}
          </div>
          <div className="text-[11px] text-slate-500 mt-1">
            {totalAssetsCount > 0 ? Math.round((operationalCount / totalAssetsCount) * 100) : 0}% uptime
          </div>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
          <div className="text-xs text-slate-400 font-medium flex items-center justify-between">
            <span>Needs Maintenance</span>
            <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
          </div>
          <div className="text-2xl font-bold font-mono text-amber-400 mt-1 tabular-nums">
            {requiresMaintCount}
          </div>
          <div className="text-[11px] text-slate-500 mt-1">Fair, poor or critical</div>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
          <div className="text-xs text-slate-400 font-medium flex items-center justify-between">
            <span>Critical Incidents</span>
            <AlertTriangle className="w-3.5 h-3.5 text-rose-500" />
          </div>
          <div className="text-2xl font-bold font-mono text-rose-400 mt-1 tabular-nums">
            {criticalIncidentsCount}
          </div>
          <div className="text-[11px] text-slate-500 mt-1">Immediate dispatch</div>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
          <div className="text-xs text-slate-400 font-medium flex items-center justify-between">
            <span>Active Work Orders</span>
            <Wrench className="w-3.5 h-3.5 text-blue-400" />
          </div>
          <div className="text-2xl font-bold font-mono text-cyan-400 mt-1 tabular-nums">
            {openWorkOrdersCount}
          </div>
          <div className="text-[11px] text-slate-500 mt-1">{completedMaintCount} closed this quarter</div>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
          <div className="text-xs text-slate-400 font-medium flex items-center justify-between">
            <span>Tracked Value</span>
            <Coins className="w-3.5 h-3.5 text-emerald-400" />
          </div>
          <div className="text-lg font-bold font-mono text-white mt-1 tabular-nums truncate">
            KES {(totalValuationKES / 1000000).toFixed(1)}M
          </div>
          <div className="text-[11px] text-slate-500 mt-1">Capital valuation</div>
        </div>
      </div>

      {/* Operational Highlights Split: Active Maintenance Work Orders & Department Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column (8 cols): Work Order Pipeline */}
        <div className="lg:col-span-8 rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <span>Active County Work Orders & Maintenance Pipeline</span>
                <span className="text-xs bg-slate-800 text-slate-300 px-2 py-0.5 rounded-full font-mono">
                  {countyMaintenance.length} Cases
                </span>
              </h3>
              <p className="text-xs text-slate-400">
                Live dispatch tracking from inspection verification to closure
              </p>
            </div>
            <button
              onClick={() => onSelectView('maintenance')}
              className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 flex items-center gap-1"
            >
              <span>Manage All</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-800 text-slate-400 uppercase tracking-wider font-semibold text-[10px]">
                <tr>
                  <th className="py-2.5 px-3">Reference / Asset</th>
                  <th className="py-2.5 px-3">Category</th>
                  <th className="py-2.5 px-3">Severity</th>
                  <th className="py-2.5 px-3">Status</th>
                  <th className="py-2.5 px-3">Assigned Provider</th>
                  <th className="py-2.5 px-3 text-right">Est. Cost KES</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {countyMaintenance.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="text-center py-8 text-slate-500">
                      No open maintenance cases recorded for {county.name}.
                    </td>
                  </tr>
                ) : (
                  countyMaintenance.map((m) => (
                    <tr
                      key={m.id}
                      onClick={() => onSelectView('maintenance')}
                      className="hover:bg-slate-800/40 cursor-pointer transition-colors"
                    >
                      <td className="py-3 px-3">
                        <div className="font-mono text-cyan-400 font-semibold">{m.reference}</div>
                        <div className="text-slate-300 text-xs truncate max-w-[200px]">{m.assetName}</div>
                      </td>
                      <td className="py-3 px-3 text-slate-400">{m.category}</td>
                      <td className="py-3 px-3">
                        <span
                          className={`inline-block px-2 py-0.5 rounded text-[10px] font-semibold ${
                            m.severity === 'Critical'
                              ? 'bg-rose-950 text-rose-300 border border-rose-800'
                              : m.severity === 'High'
                              ? 'bg-amber-950 text-amber-300 border border-amber-800'
                              : 'bg-slate-800 text-slate-300 border border-slate-700'
                          }`}
                        >
                          {m.severity}
                        </span>
                      </td>
                      <td className="py-3 px-3">
                        <span className="font-medium text-slate-200">{m.status}</span>
                      </td>
                      <td className="py-3 px-3 text-slate-300 truncate max-w-[140px]">
                        {m.assignedContractorName || m.assignedTeam || 'Unassigned'}
                      </td>
                      <td className="py-3 px-3 text-right font-mono text-slate-200 tabular-nums font-semibold">
                        {m.estimatedCostKES.toLocaleString()}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Column (4 cols): Departmental Budget & Fiscal Tracking */}
        <div className="lg:col-span-4 rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-white flex items-center gap-1.5">
              <Coins className="w-4 h-4 text-emerald-400" />
              <span>Departmental Budgets</span>
            </h3>
            <button
              onClick={() => onSelectView('finance')}
              className="text-xs text-cyan-400 hover:text-cyan-300 font-medium"
            >
              Full Ledger
            </button>
          </div>

          <p className="text-[11px] text-slate-400">
            FY 2026/2027 Maintenance Allocations vs Recorded Expenditures
          </p>

          <div className="space-y-3.5 pt-1">
            {countyBudgets.map((b, idx) => {
              const utilPercent = Math.min(
                100,
                Math.round((b.recordedExpenditureKES / b.allocatedBudgetKES) * 100)
              );
              return (
                <div key={idx} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-200 truncate max-w-[170px]">
                      {b.departmentName}
                    </span>
                    <span className="font-mono text-slate-400 tabular-nums">
                      {utilPercent}%
                    </span>
                  </div>

                  {/* Progress Bar */}
                  <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${
                        utilPercent > 85 ? 'bg-amber-500' : 'bg-cyan-500'
                      }`}
                      style={{ width: `${utilPercent}%` }}
                    ></div>
                  </div>

                  <div className="flex items-center justify-between text-[10px] text-slate-500 font-mono">
                    <span>Exp: KES {(b.recordedExpenditureKES / 1000000).toFixed(1)}M</span>
                    <span>Cap: KES {(b.allocatedBudgetKES / 1000000).toFixed(1)}M</span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-3 border-t border-slate-800 text-[11px] text-slate-500 flex items-center justify-between">
            <span>Total Recorded Expenditure:</span>
            <span className="font-mono font-bold text-white">
              KES {(totalRecordedExpKES / 1000000).toFixed(1)}M
            </span>
          </div>
        </div>
      </div>

      {/* Subcounty Asset Density & Registered Contractors */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Subcounties */}
        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-3">
          <h4 className="text-sm font-bold text-white flex items-center gap-2">
            <MapPin className="w-4 h-4 text-cyan-400" />
            <span>Subcounty Administrative Breakdown ({county.subcounties.length})</span>
          </h4>
          <p className="text-xs text-slate-400">
            Decentralized operational zones within {county.name} County.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-2">
            {county.subcounties.map((sub, idx) => {
              const subAssetCount = countyAssets.filter((a) => a.subcounty === sub).length;
              return (
                <div
                  key={idx}
                  className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800 flex items-center justify-between"
                >
                  <span className="text-xs text-slate-300 font-medium truncate">{sub}</span>
                  <span className="text-[10px] font-mono text-cyan-400 bg-cyan-950/80 px-1.5 py-0.5 rounded">
                    {subAssetCount} assets
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Registered Contractors */}
        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-bold text-white flex items-center gap-2">
              <UserCheck className="w-4 h-4 text-emerald-400" />
              <span>Registered Service Providers ({countyContractors.length})</span>
            </h4>
            <button
              onClick={() => onSelectView('contractors')}
              className="text-xs text-cyan-400 hover:text-cyan-300 font-semibold"
            >
              Contractor Hub
            </button>
          </div>
          <p className="text-xs text-slate-400">
            NCA-certified contractors assigned to county civil works and emergency repairs.
          </p>

          <div className="space-y-2 pt-2">
            {countyContractors.map((c) => (
              <div
                key={c.id}
                className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 flex items-center justify-between"
              >
                <div>
                  <div className="font-semibold text-xs text-white">{c.name}</div>
                  <div className="text-[11px] text-slate-400">
                    Reg: <span className="font-mono">{c.registrationNumber}</span> · {c.serviceCategories.slice(0, 2).join(', ')}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs font-mono font-bold text-emerald-400">
                    {c.onTimeCompletionRate}% on-time
                  </div>
                  <div className="text-[10px] text-slate-500 font-mono">
                    {c.completedWorkOrdersCount} jobs completed
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
