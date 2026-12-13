import React, { useState } from 'react';
import { AssetRecord, MaintenanceRequest, FieldInspection } from '../../types';
import { KENYA_COUNTIES } from '../../data/counties';
import {
  Globe2,
  Building2,
  Layers,
  Wrench,
  CheckCircle2,
  AlertTriangle,
  Coins,
  ShieldCheck,
  BarChart3,
  MapPin,
  FileSpreadsheet,
  Download,
  Filter,
} from 'lucide-react';

interface NationalDashboardProps {
  assets: AssetRecord[];
  maintenance: MaintenanceRequest[];
  inspections: FieldInspection[];
  onSelectView: (view: string) => void;
  onSelectCounty: (code: string) => void;
}

export const NationalDashboard: React.FC<NationalDashboardProps> = ({
  assets,
  maintenance,
  inspections,
  onSelectView,
  onSelectCounty,
}) => {
  const [regionFilter, setRegionFilter] = useState('All');

  // National metrics calculated from stored records
  const totalAssets = assets.length;
  const goodAssets = assets.filter((a) => a.condition === 'Good').length;
  const fairAssets = assets.filter((a) => a.condition === 'Fair').length;
  const poorAssets = assets.filter((a) => a.condition === 'Poor').length;
  const criticalAssets = assets.filter((a) => a.condition === 'Critical').length;

  const totalCapitalValueKES = assets.reduce((sum, a) => sum + a.estimatedValueKES, 0);
  const openCases = maintenance.filter((m) => m.status !== 'Closed').length;
  const criticalCases = maintenance.filter((m) => m.severity === 'Critical').length;
  const closedCases = maintenance.filter((m) => m.status === 'Closed').length;

  const participatingCounties = KENYA_COUNTIES.filter((c) => c.participating);

  const nationalInstitutions = [
    {
      name: 'Kenya National Highways Authority (KeNHA)',
      category: 'Roads & Corridors',
      monitoredAssets: 340,
      status: 'Active Synchronization',
    },
    {
      name: 'National Water Harvesting & Storage Authority',
      category: 'Bulk Dams & Weirs',
      monitoredAssets: 185,
      status: 'Active Synchronization',
    },
    {
      name: 'Kenya Urban Roads Authority (KURA)',
      category: 'Urban Bypass & Arterials',
      monitoredAssets: 210,
      status: 'Active Synchronization',
    },
    {
      name: 'Kenya Rural Roads Authority (KeRRA)',
      category: 'Rural Farm-to-Market',
      monitoredAssets: 490,
      status: 'Active Synchronization',
    },
    {
      name: 'State Department for Medical Services',
      category: 'Referral Facilities & Oxygen',
      monitoredAssets: 95,
      status: 'Active Synchronization',
    },
  ];

  const regions = ['All', 'Rift Valley', 'Nairobi', 'Coast', 'Central', 'Eastern', 'Western', 'Nyanza', 'North Eastern'];

  const filteredCounties = KENYA_COUNTIES.filter(
    (c) => regionFilter === 'All' || c.region === regionFilter
  );

  return (
    <div className="space-y-6 pb-12">
      {/* Top Banner */}
      <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-bold uppercase tracking-wider bg-blue-950 text-blue-400 border border-blue-800/80 px-2 py-0.5 rounded">
              National Government Command Centre · Oversight
            </span>
            <span className="text-[10px] text-amber-400 bg-amber-950/60 border border-amber-800/60 px-2 py-0.5 rounded font-mono">
              AGGREGATED TELEMETRY — STATUTORY SHARING PERMITS ONLY
            </span>
          </div>
          <h2 className="text-2xl font-extrabold text-white flex items-center gap-2">
            <span>Republic of Kenya · Unified Infrastructure Command</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1 max-w-2xl">
            National cross-institution aggregation covering Ministry of Roads, Ministry of Water, Ministry of Health, and 47 Devolved County Governments.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => onSelectView('reports')}
            className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors"
          >
            <Download className="w-3.5 h-3.5 text-cyan-400" />
            National Asset Register
          </button>
          <button
            onClick={() => onSelectView('maps')}
            className="px-3.5 py-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors"
          >
            <MapPin className="w-3.5 h-3.5" />
            National GIS Map
          </button>
        </div>
      </div>

      {/* National Executive Metrics Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
          <div className="text-xs text-slate-400 font-medium">Participating Counties</div>
          <div className="text-2xl font-bold font-mono text-cyan-400 mt-1 tabular-nums">
            {participatingCounties.length} / 47
          </div>
          <div className="text-[11px] text-slate-500 mt-1">Sovereign nodes active</div>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
          <div className="text-xs text-slate-400 font-medium">National Institutions</div>
          <div className="text-2xl font-bold font-mono text-white mt-1 tabular-nums">
            5 State Corps
          </div>
          <div className="text-[11px] text-slate-500 mt-1">KeNHA, KURA, Water, Health</div>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
          <div className="text-xs text-slate-400 font-medium">Monitored Assets</div>
          <div className="text-2xl font-bold font-mono text-emerald-400 mt-1 tabular-nums">
            {totalAssets} Live
          </div>
          <div className="text-[11px] text-slate-500 mt-1">15 Statutory categories</div>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
          <div className="text-xs text-slate-400 font-medium">Active Maintenance</div>
          <div className="text-2xl font-bold font-mono text-amber-400 mt-1 tabular-nums">
            {openCases} Orders
          </div>
          <div className="text-[11px] text-slate-500 mt-1">{criticalCases} critical severity</div>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
          <div className="text-xs text-slate-400 font-medium">Verified Inspections</div>
          <div className="text-2xl font-bold font-mono text-blue-400 mt-1 tabular-nums">
            {inspections.length} Reports
          </div>
          <div className="text-[11px] text-slate-500 mt-1">100% GPS geotagged</div>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
          <div className="text-xs text-slate-400 font-medium">Tracked Valuation</div>
          <div className="text-lg font-bold font-mono text-white mt-1 tabular-nums truncate">
            KES {(totalCapitalValueKES / 1000000000).toFixed(2)}B
          </div>
          <div className="text-[11px] text-slate-500 mt-1">Aggregated public capital</div>
        </div>
      </div>

      {/* Condition Distribution Bar & Participating State Corporations */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column (7 cols): Asset Condition Distribution across Kenya */}
        <div className="lg:col-span-7 rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-cyan-400" />
                <span>National Infrastructure Condition Distribution</span>
              </h3>
              <p className="text-xs text-slate-400">
                Composite health rating based on verified field inspection telemetry
              </p>
            </div>
            <span className="text-xs font-mono text-slate-400">{totalAssets} Assets Evaluated</span>
          </div>

          {/* Condition Stack Bar */}
          <div className="space-y-2">
            <div className="w-full bg-slate-800 rounded-lg h-5 overflow-hidden flex">
              <div
                style={{ width: `${(goodAssets / totalAssets) * 100}%` }}
                className="bg-emerald-500 h-full flex items-center justify-center text-[10px] font-bold text-slate-950 font-mono"
                title={`Good: ${goodAssets} assets`}
              >
                {Math.round((goodAssets / totalAssets) * 100)}%
              </div>
              <div
                style={{ width: `${(fairAssets / totalAssets) * 100}%` }}
                className="bg-blue-500 h-full flex items-center justify-center text-[10px] font-bold text-slate-950 font-mono"
                title={`Fair: ${fairAssets} assets`}
              >
                {Math.round((fairAssets / totalAssets) * 100)}%
              </div>
              <div
                style={{ width: `${(poorAssets / totalAssets) * 100}%` }}
                className="bg-amber-500 h-full flex items-center justify-center text-[10px] font-bold text-slate-950 font-mono"
                title={`Poor: ${poorAssets} assets`}
              >
                {Math.round((poorAssets / totalAssets) * 100)}%
              </div>
              <div
                style={{ width: `${(criticalAssets / totalAssets) * 100}%` }}
                className="bg-rose-500 h-full flex items-center justify-center text-[10px] font-bold text-white font-mono"
                title={`Critical: ${criticalAssets} assets`}
              >
                {criticalAssets > 0 ? `${Math.round((criticalAssets / totalAssets) * 100)}%` : ''}
              </div>
            </div>

            {/* Condition Legend */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 text-xs">
              <div className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800 flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-slate-300">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                  Good Condition
                </span>
                <span className="font-mono font-bold text-emerald-400">{goodAssets}</span>
              </div>

              <div className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800 flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-slate-300">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-500"></span>
                  Fair / Serviceable
                </span>
                <span className="font-mono font-bold text-blue-400">{fairAssets}</span>
              </div>

              <div className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800 flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-slate-300">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
                  Poor (Maint Req)
                </span>
                <span className="font-mono font-bold text-amber-400">{poorAssets}</span>
              </div>

              <div className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800 flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-slate-300">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span>
                  Critical Incident
                </span>
                <span className="font-mono font-bold text-rose-400">{criticalAssets}</span>
              </div>
            </div>
          </div>

          <div className="pt-2 text-[11px] text-slate-400 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-cyan-400 shrink-0" />
            <span>
              National data sharing policy restricts cross-county confidential financial records. Aggregated reports present macro structural statistics only.
            </span>
          </div>
        </div>

        {/* Right Column (5 cols): Participating National Institutions */}
        <div className="lg:col-span-5 rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Building2 className="w-4 h-4 text-blue-400" />
              <span>National Institutions & Authorities</span>
            </h3>
            <span className="text-[10px] text-cyan-400 font-mono bg-cyan-950 px-2 py-0.5 rounded">
              Interoperable API
            </span>
          </div>

          <div className="space-y-2.5">
            {nationalInstitutions.map((inst, idx) => (
              <div
                key={idx}
                className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 flex items-center justify-between text-xs"
              >
                <div>
                  <div className="font-semibold text-white">{inst.name}</div>
                  <div className="text-[11px] text-slate-400">{inst.category}</div>
                </div>
                <div className="text-right">
                  <div className="font-mono text-cyan-400 font-bold">{inst.monitoredAssets} Assets</div>
                  <div className="text-[10px] text-emerald-400 flex items-center justify-end gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                    <span>Synced</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 47 Counties Oversight Grid with Regional Filter */}
      <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Globe2 className="w-4 h-4 text-cyan-400" />
              <span>County Participation & Infrastructure Telemetry Registry</span>
            </h3>
            <p className="text-xs text-slate-400">
              Select any county to inspect sovereign operational status or launch County Command.
            </p>
          </div>

          {/* Regional Filter Segmented Control */}
          <div className="flex items-center gap-1 overflow-x-auto p-1 bg-slate-950 rounded-lg border border-slate-800">
            {regions.slice(0, 5).map((r) => (
              <button
                key={r}
                onClick={() => setRegionFilter(r)}
                className={`px-2.5 py-1 text-xs rounded-md font-medium whitespace-nowrap transition-colors ${
                  regionFilter === r
                    ? 'bg-cyan-600 text-white font-semibold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 pt-2">
          {filteredCounties.map((c) => {
            const isLead = c.code === '032';
            return (
              <div
                key={c.code}
                onClick={() => {
                  onSelectCounty(c.code);
                  onSelectView('county');
                }}
                className={`p-3 rounded-xl border text-left cursor-pointer transition-all ${
                  isLead
                    ? 'bg-cyan-950/60 border-cyan-500 shadow-lg shadow-cyan-500/10'
                    : c.participating
                    ? 'bg-slate-800/80 border-slate-700 hover:border-slate-600'
                    : 'bg-slate-950/40 border-slate-800/80 hover:bg-slate-800/50 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-bold text-white truncate">{c.name}</span>
                  <span className="text-[10px] font-mono text-slate-500">{c.code}</span>
                </div>
                <div className="text-[11px] text-slate-400 truncate">{c.capital}</div>
                <div className="mt-2 flex items-center justify-between text-[10px]">
                  <span className="text-slate-500">{c.region}</span>
                  {isLead ? (
                    <span className="text-cyan-400 font-bold">★ Nakuru Demo</span>
                  ) : c.participating ? (
                    <span className="text-emerald-400 font-medium">Configured</span>
                  ) : (
                    <span className="text-slate-500">Standby</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
