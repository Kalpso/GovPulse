import React, { useState } from 'react';
import { DepartmentBudget, MaintenanceRequest, AssetRecord } from '../../types';
import {
  Coins,
  TrendingUp,
  PieChart,
  Download,
  AlertCircle,
  Building2,
  FileText,
  DollarSign,
  ShieldAlert,
} from 'lucide-react';

interface FinancialIntelligenceProps {
  budgets: DepartmentBudget[];
  maintenance: MaintenanceRequest[];
  assets: AssetRecord[];
  selectedCountyCode: string;
}

export const FinancialIntelligence: React.FC<FinancialIntelligenceProps> = ({
  budgets,
  maintenance,
  assets,
  selectedCountyCode,
}) => {
  const [selectedFiscalYear, setSelectedFiscalYear] = useState('FY 2026/2027');

  const totalAllocated = budgets.reduce((acc, b) => acc + b.allocatedBudgetKES, 0);
  const totalRecorded = budgets.reduce((acc, b) => acc + b.recordedExpenditureKES, 0);
  const totalCommitted = budgets.reduce((acc, b) => acc + b.committedExpenditureKES, 0);
  const totalRemaining = budgets.reduce((acc, b) => acc + b.remainingKES, 0);

  const overallUtilization = totalAllocated > 0 ? Math.round((totalRecorded / totalAllocated) * 100) : 0;

  // Breakdown by Asset Category
  const categoryExpenditures: { [cat: string]: number } = {};
  maintenance.forEach((m) => {
    const cost = m.actualCostKES || m.approvedCostKES || m.estimatedCostKES;
    categoryExpenditures[m.category] = (categoryExpenditures[m.category] || 0) + cost;
  });

  return (
    <div className="space-y-6 pb-12">
      {/* Top Banner with Statutory Notice */}
      <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-bold uppercase tracking-wider bg-emerald-950 text-emerald-400 border border-emerald-800/80 px-2 py-0.5 rounded">
              Fiscal Monitoring & Maintenance Expenditure
            </span>
            <span className="text-[10px] text-amber-400 bg-amber-950/60 border border-amber-800/60 px-2 py-0.5 rounded font-mono">
              OPERATIONAL TOOL — NOT IFMIS OR TREASURY PAYMENT GATEWAY
            </span>
          </div>
          <h2 className="text-2xl font-extrabold text-white flex items-center gap-2">
            <span>Fiscal Intelligence & Budget Execution</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Reconciles approved departmental maintenance ceilings with verified work order delivery invoices.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400">Fiscal Period:</span>
          <select
            value={selectedFiscalYear}
            onChange={(e) => setSelectedFiscalYear(e.target.value)}
            className="bg-slate-950 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white font-mono"
          >
            <option value="FY 2026/2027">FY 2026/2027 (Active)</option>
            <option value="FY 2025/2026">FY 2025/2026 (Audited)</option>
          </select>
        </div>
      </div>

      {/* Top Financial Stat Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800">
          <div className="text-xs text-slate-400 font-medium">Approved Maintenance Budget</div>
          <div className="text-2xl font-bold font-mono text-white mt-1.5 tabular-nums">
            KES {(totalAllocated / 1000000).toFixed(1)}M
          </div>
          <div className="text-[11px] text-slate-500 mt-1 font-mono">
            KES {totalAllocated.toLocaleString()}
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800">
          <div className="text-xs text-slate-400 font-medium">Recorded Expenditure</div>
          <div className="text-2xl font-bold font-mono text-emerald-400 mt-1.5 tabular-nums">
            KES {(totalRecorded / 1000000).toFixed(1)}M
          </div>
          <div className="text-[11px] text-slate-500 mt-1 font-mono">{overallUtilization}% utilized</div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800">
          <div className="text-xs text-slate-400 font-medium">Committed in Active Orders</div>
          <div className="text-2xl font-bold font-mono text-cyan-400 mt-1.5 tabular-nums">
            KES {(totalCommitted / 1000000).toFixed(1)}M
          </div>
          <div className="text-[11px] text-slate-500 mt-1 font-mono">Approved contractor POs</div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800">
          <div className="text-xs text-slate-400 font-medium">Uncommitted Balance</div>
          <div className="text-2xl font-bold font-mono text-blue-400 mt-1.5 tabular-nums">
            KES {(totalRemaining / 1000000).toFixed(1)}M
          </div>
          <div className="text-[11px] text-slate-500 mt-1 font-mono">Available for emergency cases</div>
        </div>
      </div>

      {/* Department Allocations Ledger Table */}
      <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Coins className="w-4 h-4 text-emerald-400" />
            <span>Departmental Budget Allocations & Utilization Ledger</span>
          </h3>
          <span className="text-xs font-mono text-slate-400">{selectedFiscalYear}</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-800 bg-slate-950/60 text-slate-400 uppercase tracking-wider font-semibold text-[10px]">
              <tr>
                <th className="py-3 px-4">Department Name</th>
                <th className="py-3 px-4 text-right">Approved Budget KES</th>
                <th className="py-3 px-4 text-right">Recorded Exp. KES</th>
                <th className="py-3 px-4 text-right">Committed KES</th>
                <th className="py-3 px-4 text-right">Remaining KES</th>
                <th className="py-3 px-4">Utilization</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {budgets.map((b, idx) => {
                const util = Math.min(100, Math.round((b.recordedExpenditureKES / b.allocatedBudgetKES) * 100));
                return (
                  <tr key={idx} className="hover:bg-slate-800/40">
                    <td className="py-3.5 px-4 font-semibold text-white">{b.departmentName}</td>
                    <td className="py-3.5 px-4 text-right font-mono text-slate-300 tabular-nums">
                      {b.allocatedBudgetKES.toLocaleString()}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono text-emerald-400 tabular-nums font-semibold">
                      {b.recordedExpenditureKES.toLocaleString()}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono text-cyan-400 tabular-nums">
                      {b.committedExpenditureKES.toLocaleString()}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono text-slate-300 tabular-nums">
                      {b.remainingKES.toLocaleString()}
                    </td>
                    <td className="py-3.5 px-4 w-44">
                      <div className="flex items-center gap-2">
                        <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              util > 80 ? 'bg-amber-500' : 'bg-emerald-500'
                            }`}
                            style={{ width: `${util}%` }}
                          ></div>
                        </div>
                        <span className="font-mono text-[11px] text-slate-400 tabular-nums">{util}%</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Category Expenditure Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-4">
          <h4 className="text-sm font-bold text-white flex items-center gap-2">
            <PieChart className="w-4 h-4 text-cyan-400" />
            <span>Expenditure by Infrastructure Category</span>
          </h4>
          <div className="space-y-3 pt-2">
            {Object.entries(categoryExpenditures).map(([cat, val], idx) => (
              <div
                key={idx}
                className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 flex items-center justify-between text-xs"
              >
                <span className="font-semibold text-slate-200">{cat}</span>
                <span className="font-mono font-bold text-emerald-400 tabular-nums">
                  KES {val.toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-4">
          <h4 className="text-sm font-bold text-white flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-blue-400" />
            <span>Public Finance Accountability Rules</span>
          </h4>
          <div className="text-xs text-slate-300 space-y-3 leading-relaxed">
            <p>
              Under GovPulse Fiscal Intelligence controls, no work order can exceed its sanctioned departmental budget allocation without explicit County Secretary authorization.
            </p>
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-[11px] text-slate-400">
              <strong className="text-cyan-400">Statutory Notice:</strong> This application monitors engineering progress and approved cost ceilings. Formal warrant payments are disbursed through government banking channels.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
