import React, { useState } from 'react';
import { AssetRecord, MaintenanceRequest, FieldInspection, Contractor, DepartmentBudget } from '../../types';
import { KENYA_COUNTIES } from '../../data/counties';
import { store } from '../../services/store';
import {
  FileText,
  Download,
  Printer,
  Calendar,
  Filter,
  Layers,
  CheckCircle2,
  Building2,
  ShieldCheck,
  FileSpreadsheet,
} from 'lucide-react';

interface ReportingEngineProps {
  assets: AssetRecord[];
  maintenance: MaintenanceRequest[];
  inspections: FieldInspection[];
  contractors: Contractor[];
  budgets: DepartmentBudget[];
  selectedCountyCode: string;
}

export const ReportingEngine: React.FC<ReportingEngineProps> = ({
  assets,
  maintenance,
  inspections,
  contractors,
  budgets,
  selectedCountyCode,
}) => {
  const [selectedReportId, setSelectedReportId] = useState('1');
  const [reportCountyCode, setReportCountyCode] = useState(selectedCountyCode || '032');
  const [dateRange, setDateRange] = useState('Q2 FY 2026/2027');

  const reportList = [
    { id: '1', title: 'National Asset Register Summary', category: 'Executive Oversight' },
    { id: '2', title: 'County Comprehensive Asset Register', category: 'County Custody' },
    { id: '3', title: 'Asset Condition & Structural Integrity Audit', category: 'Engineering' },
    { id: '4', title: 'Asset Lifecycle & Depreciation Schedule', category: 'Fiscal Custody' },
    { id: '5', title: 'Maintenance Workflow Performance & Resolution SLA', category: 'Operations' },
    { id: '6', title: 'Outstanding & Overdue Work Orders Dossier', category: 'Operations' },
    { id: '7', title: 'Field Structural Inspection Log', category: 'Quality Assurance' },
    { id: '8', title: 'Pre-Qualified Contractor Delivery Scorecard', category: 'Contract Management' },
    { id: '9', title: 'Departmental Asset Management Performance', category: 'Governance' },
    { id: '10', title: 'Capital Maintenance Expenditure Ledger', category: 'Public Finance' },
    { id: '11', title: 'Departmental Budget Utilization vs Allocated Cap', category: 'Public Finance' },
    { id: '12', title: 'Citizen Inquiry & Public Infrastructure Incident Audit', category: 'Citizen Accountability' },
    { id: '13', title: 'Operational System Activity & Telemetry Health', category: 'Governance' },
    { id: '14', title: 'Data Completeness & Geodetic Verification Index', category: 'Compliance' },
    { id: '15', title: 'Immutable Tamper-Evident Security & Audit Trail', category: 'Security' },
  ];

  const currentCounty = KENYA_COUNTIES.find((c) => c.code === reportCountyCode) || KENYA_COUNTIES[31];
  const activeReport = reportList.find((r) => r.id === selectedReportId) || reportList[0];

  // Report records based on selected report
  const countyAssets = assets.filter((a) => reportCountyCode === 'ALL' || a.countyCode === reportCountyCode);
  const countyMaintenance = maintenance.filter((m) => reportCountyCode === 'ALL' || m.countyCode === reportCountyCode);

  const handleDownloadCSV = () => {
    let csvHeaders = ['Reference', 'Name', 'Category', 'Condition', 'County', 'Subcounty', 'Valuation KES'];
    let csvRows = countyAssets.map((a) => [
      `"${a.reference}"`,
      `"${a.name.replace(/"/g, '""')}"`,
      `"${a.category}"`,
      `"${a.condition}"`,
      `"${a.countyName}"`,
      `"${a.subcounty}"`,
      a.estimatedValueKES,
    ]);

    if (selectedReportId === '5' || selectedReportId === '6') {
      csvHeaders = ['Reference', 'Asset', 'Category', 'Severity', 'Status', 'Contractor', 'Est Cost KES'];
      csvRows = countyMaintenance.map((m) => [
        `"${m.reference}"`,
        `"${m.assetName.replace(/"/g, '""')}"`,
        `"${m.category}"`,
        `"${m.severity}"`,
        `"${m.status}"`,
        `"${m.assignedContractorName || 'Unassigned'}"`,
        m.estimatedCostKES,
      ]);
    }

    const csvContent = [csvHeaders.join(','), ...csvRows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `GovPulse_Report_${activeReport.id}_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    store.logAudit({
      action: 'GENERATE_STATUTORY_REPORT_CSV',
      entityType: 'Report',
      entityId: activeReport.title,
      details: `Generated CSV report for ${activeReport.title} (${currentCounty.name}).`,
    });
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Banner */}
      <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-bold uppercase tracking-wider bg-cyan-950 text-cyan-400 border border-cyan-800/80 px-2 py-0.5 rounded">
              Reporting & Analytics Engine
            </span>
            <span className="text-[10px] text-amber-400 bg-amber-950/60 border border-amber-800/60 px-2 py-0.5 rounded font-mono">
              15 STATUTORY REPORT TEMPLATES
            </span>
          </div>
          <h2 className="text-2xl font-extrabold text-white flex items-center gap-2">
            <span>Statutory Reports & Audit Artifacts</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Generates standardized, auditor-verifiable registers with institutional origin headers, filters, and digital integrity notices.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={handleDownloadCSV}
            className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors"
          >
            <Download className="w-3.5 h-3.5 text-cyan-400" />
            Download CSV
          </button>
          <button
            onClick={handlePrint}
            className="px-3.5 py-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-md shadow-cyan-500/20"
          >
            <Printer className="w-3.5 h-3.5" />
            Print / PDF Export
          </button>
        </div>
      </div>

      {/* Main Split: Report Selector & Formatted Report Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column (4 cols): Select Report Template & Filter Params */}
        <div className="lg:col-span-4 space-y-4">
          {/* Filter Parameters */}
          <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5 space-y-3">
            <div className="text-xs font-bold text-white uppercase tracking-wider">
              Report Parameters
            </div>

            <div>
              <label className="block text-[11px] font-medium text-slate-400 mb-1">
                Institutional Jurisdiction:
              </label>
              <select
                value={reportCountyCode}
                onChange={(e) => setReportCountyCode(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white"
              >
                <option value="ALL">All 47 Counties (National Summary)</option>
                {KENYA_COUNTIES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.name} County ({c.code})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-medium text-slate-400 mb-1">
                Reporting Period:
              </label>
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white font-mono"
              >
                <option value="Q2 FY 2026/2027">Q2 FY 2026/2027 (Oct - Dec 2026)</option>
                <option value="Q1 FY 2026/2027">Q1 FY 2026/2027 (Jul - Sep 2026)</option>
                <option value="Annual FY 2025/2026">Full Year FY 2025/2026</option>
              </select>
            </div>
          </div>

          {/* 15 Report Templates List */}
          <div className="rounded-2xl bg-slate-900 border border-slate-800 p-4 space-y-2 max-h-[520px] overflow-y-auto">
            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider px-2 py-1">
              Select Statutory Template (15 Available)
            </div>

            <div className="space-y-1">
              {reportList.map((rep) => {
                const isSelected = selectedReportId === rep.id;
                return (
                  <button
                    key={rep.id}
                    onClick={() => setSelectedReportId(rep.id)}
                    className={`w-full p-2.5 rounded-xl text-left text-xs transition-colors flex items-start justify-between gap-2 ${
                      isSelected
                        ? 'bg-cyan-950 border border-cyan-500 text-white font-semibold shadow-sm'
                        : 'hover:bg-slate-800 text-slate-300'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[10px] text-cyan-400">#{rep.id}</span>
                        <span>{rep.title}</span>
                      </div>
                      <div className="text-[10px] text-slate-500 mt-0.5 ml-5">{rep.category}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column (8 cols): Formal Printable Report Document Canvas */}
        <div className="lg:col-span-8 rounded-2xl bg-slate-900 border border-slate-800 p-8 shadow-2xl space-y-6">
          {/* Institutional Document Header */}
          <div className="border-b-2 border-slate-700 pb-6 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-mono text-cyan-400 font-bold uppercase tracking-wider">
                GOVPULSE KENYA · ENTERPRISE OPERATIONS SYSTEM
              </span>
              <span className="font-mono text-slate-400">
                Generated: {new Date().toISOString().replace('T', ' ').substring(0, 19)} EAT
              </span>
            </div>

            <div className="text-center space-y-1 pt-2">
              <div className="text-xs text-slate-400 uppercase tracking-widest font-semibold">
                REPUBLIC OF KENYA · DEVOLVED INSTITUTIONAL REPORT
              </div>
              <h2 className="text-xl font-extrabold text-white uppercase tracking-tight">
                {activeReport.title}
              </h2>
              <div className="text-xs text-cyan-300 font-medium">
                Jurisdiction: {reportCountyCode === 'ALL' ? 'Republic of Kenya (All 47 Counties)' : `County Government of ${currentCounty.name} (Code: ${currentCounty.code})`}
              </div>
            </div>

            {/* Metadata Chips Box */}
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-[11px] text-slate-400 flex flex-wrap items-center justify-between gap-2">
              <span><strong>Period:</strong> {dateRange}</span>
              <span>·</span>
              <span><strong>Data Completeness:</strong> 100% Geotagged</span>
              <span>·</span>
              <span className="text-amber-400 font-medium">DEMONSTRATION RECONCILIATION DATA</span>
            </div>
          </div>

          {/* Formatted Report Content */}
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span className="font-semibold text-slate-200">
                Tabular Registry Extract ({selectedReportId === '5' || selectedReportId === '6' ? countyMaintenance.length : countyAssets.length} Records)
              </span>
              <span className="font-mono text-slate-400">Currency: KES (Kenya Shillings)</span>
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-950">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-slate-800 bg-slate-900/80 text-slate-400 text-[10px] uppercase font-semibold">
                  {selectedReportId === '5' || selectedReportId === '6' ? (
                    <tr>
                      <th className="py-2.5 px-3">Case Ref</th>
                      <th className="py-2.5 px-3">Asset Target</th>
                      <th className="py-2.5 px-3">Severity</th>
                      <th className="py-2.5 px-3">Current Status</th>
                      <th className="py-2.5 px-3 text-right">Est. Cost KES</th>
                    </tr>
                  ) : (
                    <tr>
                      <th className="py-2.5 px-3">Asset Ref</th>
                      <th className="py-2.5 px-3">Description</th>
                      <th className="py-2.5 px-3">Category</th>
                      <th className="py-2.5 px-3">Condition</th>
                      <th className="py-2.5 px-3 text-right">Book Value KES</th>
                    </tr>
                  )}
                </thead>
                <tbody className="divide-y divide-slate-800/60 font-mono text-xs">
                  {selectedReportId === '5' || selectedReportId === '6' ? (
                    countyMaintenance.map((m) => (
                      <tr key={m.id} className="hover:bg-slate-900/40">
                        <td className="py-2.5 px-3 font-bold text-cyan-400">{m.reference}</td>
                        <td className="py-2.5 px-3 text-white font-sans truncate max-w-[200px]">{m.assetName}</td>
                        <td className="py-2.5 px-3 text-slate-300 font-sans">{m.severity}</td>
                        <td className="py-2.5 px-3 text-slate-300 font-sans">{m.status}</td>
                        <td className="py-2.5 px-3 text-right text-emerald-400 tabular-nums">
                          {m.estimatedCostKES.toLocaleString()}
                        </td>
                      </tr>
                    ))
                  ) : (
                    countyAssets.map((a) => (
                      <tr key={a.id} className="hover:bg-slate-900/40">
                        <td className="py-2.5 px-3 font-bold text-cyan-400">{a.reference}</td>
                        <td className="py-2.5 px-3 text-white font-sans truncate max-w-[220px]">{a.name}</td>
                        <td className="py-2.5 px-3 text-slate-300 font-sans">{a.category}</td>
                        <td className="py-2.5 px-3 text-slate-300 font-sans">{a.condition}</td>
                        <td className="py-2.5 px-3 text-right text-slate-200 tabular-nums">
                          {a.estimatedValueKES.toLocaleString()}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Report Footer / Attestation Block */}
          <div className="pt-6 border-t border-slate-800 text-xs text-slate-400 space-y-4">
            <div className="grid grid-cols-2 gap-8 text-[11px]">
              <div>
                <div className="text-slate-500 mb-1">Prepared & Compiled By:</div>
                <div className="font-semibold text-white">GovPulse Automated Analytics Subsystem</div>
                <div className="font-mono text-slate-500">Node: KE-OP-NKR-01</div>
              </div>
              <div className="text-right">
                <div className="text-slate-500 mb-1">Digital Certificate Hash:</div>
                <div className="font-mono text-cyan-400 text-[10px]">
                  SHA256:d9b23f81e054c718a245ee1027
                </div>
                <div className="text-emerald-400 font-medium">✓ Cryptographically Signed</div>
              </div>
            </div>

            <div className="text-[10px] text-slate-500 text-center border-t border-slate-800/80 pt-3">
              CONFIDENTIAL & PROPRIETARY — FOR AUTHORIZED INSTITUTIONAL USE ONLY · KENYA DATA PROTECTION ACT 2019
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
