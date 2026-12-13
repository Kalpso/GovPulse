import React, { useState } from 'react';
import { MaintenanceRequest, MaintenanceStatus, MaintenanceSeverity, Contractor, AssetRecord } from '../../types';
import { store } from '../../services/store';
import {
  Wrench,
  AlertTriangle,
  CheckCircle2,
  Clock,
  UserCheck,
  Plus,
  Filter,
  Search,
  ChevronRight,
  ShieldAlert,
  Coins,
  MapPin,
  FileCheck,
} from 'lucide-react';

interface MaintenanceManagementProps {
  maintenance: MaintenanceRequest[];
  contractors: Contractor[];
  assets: AssetRecord[];
  selectedCountyCode: string;
}

export const MaintenanceManagement: React.FC<MaintenanceManagementProps> = ({
  maintenance,
  contractors,
  assets,
  selectedCountyCode,
}) => {
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [severityFilter, setSeverityFilter] = useState<string>('All');
  const [selectedRequest, setSelectedRequest] = useState<MaintenanceRequest | null>(null);
  const [isNewModalOpen, setIsNewModalOpen] = useState(false);
  const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
  const [assignContractorId, setAssignContractorId] = useState('');

  // New Case State
  const [newCase, setNewCase] = useState({
    assetId: assets[0]?.id || '',
    description: '',
    severity: 'High' as MaintenanceSeverity,
    estimatedCostKES: 2500000,
    departmentName: 'Roads, Transport & Energy',
    completionDeadline: '2026-11-20',
  });

  const statuses: (MaintenanceStatus | 'All')[] = [
    'All',
    'Reported',
    'Inspection',
    'Verified',
    'Work Order Created',
    'Assigned',
    'Approved',
    'In Execution',
    'Pending Verification',
    'Closed',
  ];

  const filteredMaintenance = maintenance.filter((m) => {
    const matchesStatus = statusFilter === 'All' || m.status === statusFilter;
    const matchesSeverity = severityFilter === 'All' || m.severity === severityFilter;
    return matchesStatus && matchesSeverity;
  });

  const handleAdvanceStatus = (req: MaintenanceRequest, nextStatus: MaintenanceStatus) => {
    store.updateMaintenanceStatus(req.id, nextStatus);
    if (selectedRequest?.id === req.id) {
      setSelectedRequest({ ...selectedRequest, status: nextStatus });
    }
  };

  const handleAssignContractor = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRequest || !assignContractorId) return;

    const contractorObj = contractors.find((c) => c.id === assignContractorId);
    if (!contractorObj) return;

    store.updateMaintenanceStatus(selectedRequest.id, 'Assigned', {
      assignedContractorId: contractorObj.id,
      assignedContractorName: contractorObj.name,
    });

    setSelectedRequest({
      ...selectedRequest,
      status: 'Assigned',
      assignedContractorId: contractorObj.id,
      assignedContractorName: contractorObj.name,
    });

    setIsAssignModalOpen(false);
  };

  const handleCreateCaseSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const assetObj = assets.find((a) => a.id === newCase.assetId) || assets[0];
    const ref = `MR-2026-${assetObj?.countyName?.substring(0, 3)?.toUpperCase() || 'KEN'}-${Math.floor(
      1000 + Math.random() * 9000
    )}`;

    store.addMaintenanceRequest({
      reference: ref,
      assetId: assetObj.id,
      assetReference: assetObj.reference,
      assetName: assetObj.name,
      category: assetObj.category,
      description: newCase.description,
      severity: newCase.severity,
      dateReported: new Date().toISOString().split('T')[0],
      reportingOfficer: store.getCurrentUser().name,
      institutionId: assetObj.institutionId,
      countyCode: assetObj.countyCode,
      departmentName: newCase.departmentName,
      physicalLocation: assetObj.physicalLocation,
      estimatedCostKES: newCase.estimatedCostKES,
      status: 'Reported',
      completionDeadline: newCase.completionDeadline,
    });

    setIsNewModalOpen(false);
  };

  const workflowStages: MaintenanceStatus[] = [
    'Reported',
    'Inspection',
    'Verified',
    'Work Order Created',
    'Assigned',
    'Approved',
    'In Execution',
    'Pending Verification',
    'Closed',
  ];

  return (
    <div className="space-y-6 pb-12">
      {/* Top Banner */}
      <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-bold uppercase tracking-wider bg-cyan-950 text-cyan-400 border border-cyan-800/80 px-2 py-0.5 rounded">
              Maintenance Workflow & Work Order Engine
            </span>
            <span className="text-[10px] text-amber-400 bg-amber-950/60 border border-amber-800/60 px-2 py-0.5 rounded font-mono">
              8-STAGE VERIFICATION PROTOCOL
            </span>
          </div>
          <h2 className="text-2xl font-extrabold text-white flex items-center gap-2">
            <span>Work Orders & Dispatch Pipeline</span>
            <span className="text-xs bg-slate-800 text-slate-300 px-2.5 py-0.5 rounded-full font-mono">
              {filteredMaintenance.length} Cases
            </span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Guaranteed audit chain: Incident Reported ➔ Field Inspection ➔ Verification ➔ Work Order ➔ Assignment ➔ Approval ➔ Execution ➔ Closure.
          </p>
        </div>

        <button
          onClick={() => setIsNewModalOpen(true)}
          className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-md shadow-cyan-500/20 transition-colors"
        >
          <Plus className="w-3.5 h-3.5" />
          Report Incident / Create Work Order
        </button>
      </div>

      {/* Filter Bar */}
      <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-cyan-400" />
          <span className="text-xs font-semibold text-slate-300">Workflow Stage:</span>
        </div>

        <div className="flex items-center gap-1 overflow-x-auto p-1 bg-slate-950 rounded-lg border border-slate-800 flex-1">
          {statuses.slice(0, 6).map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1 text-xs rounded-md font-medium whitespace-nowrap transition-colors ${
                statusFilter === st
                  ? 'bg-cyan-600 text-white font-semibold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {st}
            </button>
          ))}
        </div>

        <select
          value={severityFilter}
          onChange={(e) => setSeverityFilter(e.target.value)}
          className="bg-slate-950 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-slate-200"
        >
          <option value="All">All Severities</option>
          <option value="Critical">Critical</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>
      </div>

      {/* Main Split: Cases Queue & Interactive Workflow Step Transition View */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Cases List (7 cols) */}
        <div className="lg:col-span-7 space-y-3">
          {filteredMaintenance.length === 0 ? (
            <div className="text-center py-12 text-slate-500 text-xs bg-slate-900 border border-slate-800 rounded-2xl">
              No maintenance work orders found matching the filter criteria.
            </div>
          ) : (
            filteredMaintenance.map((item) => {
              const isSelected = selectedRequest?.id === item.id;
              return (
                <div
                  key={item.id}
                  onClick={() => setSelectedRequest(item)}
                  className={`p-4 rounded-xl border text-left cursor-pointer transition-all space-y-3 ${
                    isSelected
                      ? 'bg-cyan-950/40 border-cyan-500 shadow-lg shadow-cyan-500/10'
                      : 'bg-slate-900 border-slate-800 hover:border-slate-700 hover:bg-slate-900/80'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-xs text-cyan-400">{item.reference}</span>
                      <span
                        className={`text-[10px] font-semibold px-2 py-0.5 rounded border ${
                          item.severity === 'Critical'
                            ? 'bg-rose-950 text-rose-300 border-rose-800'
                            : item.severity === 'High'
                            ? 'bg-amber-950 text-amber-300 border-amber-800'
                            : 'bg-slate-800 text-slate-300 border-slate-700'
                        }`}
                      >
                        {item.severity}
                      </span>
                    </div>

                    <span className="text-xs font-semibold text-white bg-slate-800/80 border border-slate-700 px-2 py-0.5 rounded">
                      {item.status}
                    </span>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-white">{item.assetName}</h4>
                    <p className="text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-slate-500 pt-2 border-t border-slate-800/80 font-mono">
                    <span>Deadline: {item.completionDeadline}</span>
                    <span className="text-slate-400">
                      Assigned: {item.assignedContractorName || item.assignedTeam || 'Unassigned'}
                    </span>
                    <span className="text-emerald-400 font-bold">
                      KES {item.estimatedCostKES.toLocaleString()}
                    </span>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Selected Case Workflow Stepper & Operations Controller (5 cols) */}
        <div className="lg:col-span-5">
          {selectedRequest ? (
            <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-6 sticky top-24">
              <div className="flex items-start justify-between border-b border-slate-800 pb-4">
                <div>
                  <span className="font-mono text-xs font-bold text-cyan-400">
                    {selectedRequest.reference}
                  </span>
                  <h3 className="text-sm font-bold text-white mt-1">{selectedRequest.assetName}</h3>
                  <div className="text-[11px] text-slate-400 mt-0.5">
                    {selectedRequest.departmentName} · {selectedRequest.physicalLocation}
                  </div>
                </div>
                <span
                  className={`text-[10px] font-semibold px-2 py-0.5 rounded border ${
                    selectedRequest.severity === 'Critical'
                      ? 'bg-rose-950 text-rose-300 border-rose-800'
                      : 'bg-amber-950 text-amber-300 border-amber-800'
                  }`}
                >
                  {selectedRequest.severity}
                </span>
              </div>

              {/* Workflow Stepper Visualizer */}
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-3">
                  Workflow Lifecycle State (Active: {selectedRequest.status})
                </div>

                <div className="space-y-1.5 text-xs">
                  {workflowStages.map((stage, idx) => {
                    const currentIdx = workflowStages.indexOf(selectedRequest.status);
                    const isDone = idx < currentIdx;
                    const isCurrent = idx === currentIdx;

                    return (
                      <div
                        key={stage}
                        className={`p-2 rounded-lg flex items-center justify-between transition-colors ${
                          isCurrent
                            ? 'bg-cyan-950/80 border border-cyan-700 text-white font-semibold'
                            : isDone
                            ? 'bg-slate-950/40 text-slate-400'
                            : 'text-slate-600'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-mono border border-current">
                            {isDone ? '✓' : idx + 1}
                          </span>
                          <span>{stage}</span>
                        </div>
                        {isCurrent && (
                          <span className="text-[10px] font-mono text-cyan-400 uppercase font-bold">
                            Current Stage
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Action Buttons for advancing status */}
              <div className="space-y-2 pt-2 border-t border-slate-800">
                <div className="text-xs font-semibold text-slate-300">Administrative Actions:</div>

                {selectedRequest.status === 'Reported' && (
                  <button
                    onClick={() => handleAdvanceStatus(selectedRequest, 'Inspection')}
                    className="w-full py-2.5 px-4 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <UserCheck className="w-4 h-4" /> Dispatch Field Inspection
                  </button>
                )}

                {selectedRequest.status === 'Inspection' && (
                  <button
                    onClick={() => handleAdvanceStatus(selectedRequest, 'Verified')}
                    className="w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <FileCheck className="w-4 h-4" /> Verify Engineering Findings
                  </button>
                )}

                {selectedRequest.status === 'Verified' && (
                  <button
                    onClick={() => handleAdvanceStatus(selectedRequest, 'Work Order Created')}
                    className="w-full py-2.5 px-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Wrench className="w-4 h-4" /> Issue Formal Work Order
                  </button>
                )}

                {selectedRequest.status === 'Work Order Created' && (
                  <button
                    onClick={() => setIsAssignModalOpen(true)}
                    className="w-full py-2.5 px-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <UserCheck className="w-4 h-4" /> Assign Registered Contractor
                  </button>
                )}

                {selectedRequest.status === 'Assigned' && (
                  <button
                    onClick={() => handleAdvanceStatus(selectedRequest, 'Approved')}
                    className="w-full py-2.5 px-4 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <CheckCircle2 className="w-4 h-4" /> Executive Budget Approval (Sanction KES {selectedRequest.estimatedCostKES.toLocaleString()})
                  </button>
                )}

                {selectedRequest.status === 'Approved' && (
                  <button
                    onClick={() => handleAdvanceStatus(selectedRequest, 'In Execution')}
                    className="w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Wrench className="w-4 h-4" /> Mobilize Contractor & Start Execution
                  </button>
                )}

                {selectedRequest.status === 'In Execution' && (
                  <button
                    onClick={() => handleAdvanceStatus(selectedRequest, 'Pending Verification')}
                    className="w-full py-2.5 px-4 bg-amber-600 hover:bg-amber-500 text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <CheckCircle2 className="w-4 h-4" /> Submit Contractor Completion Certificate
                  </button>
                )}

                {selectedRequest.status === 'Pending Verification' && (
                  <button
                    onClick={() => handleAdvanceStatus(selectedRequest, 'Closed')}
                    className="w-full py-2.5 px-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <CheckCircle2 className="w-4 h-4" /> Verify Physical Works & Close Work Order
                  </button>
                )}

                {selectedRequest.status === 'Closed' && (
                  <div className="p-3 rounded-lg bg-emerald-950/60 border border-emerald-800 text-emerald-300 text-xs text-center flex items-center justify-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>Work order fully executed, audited, and closed.</span>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="rounded-2xl bg-slate-900 border border-slate-800 p-8 text-center text-slate-500 text-xs space-y-3">
              <Wrench className="w-8 h-8 mx-auto text-slate-600" />
              <p>Select any maintenance incident from the queue to view its active approval chain and trigger administrative workflow transitions.</p>
            </div>
          )}
        </div>
      </div>

      {/* New Maintenance Case Modal */}
      {isNewModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fade-in overflow-y-auto">
          <div className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden my-8">
            <div className="p-6 border-b border-slate-800 bg-slate-950/80 flex items-center justify-between">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Wrench className="w-4 h-4 text-cyan-400" />
                <span>Report Infrastructure Incident / Open Work Order</span>
              </h3>
              <button
                onClick={() => setIsNewModalOpen(false)}
                className="text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateCaseSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Target Infrastructure Asset *
                </label>
                <select
                  value={newCase.assetId}
                  onChange={(e) => setNewCase({ ...newCase, assetId: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white"
                >
                  {assets.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.reference} - {a.name} ({a.countyName})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Defect Description & Engineering Scope *
                </label>
                <textarea
                  rows={3}
                  required
                  value={newCase.description}
                  onChange={(e) => setNewCase({ ...newCase, description: e.target.value })}
                  placeholder="Describe failure mode, siltation, crack length, electrical fault..."
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white"
                ></textarea>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Severity *</label>
                  <select
                    value={newCase.severity}
                    onChange={(e) =>
                      setNewCase({ ...newCase, severity: e.target.value as MaintenanceSeverity })
                    }
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white"
                  >
                    <option value="Critical">Critical (Immediate Hazard)</option>
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Estimated Cost (KES) *
                  </label>
                  <input
                    type="number"
                    required
                    value={newCase.estimatedCostKES}
                    onChange={(e) =>
                      setNewCase({ ...newCase, estimatedCostKES: Number(e.target.value) })
                    }
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Completion Target Deadline *
                </label>
                <input
                  type="date"
                  required
                  value={newCase.completionDeadline}
                  onChange={(e) => setNewCase({ ...newCase, completionDeadline: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white font-mono"
                />
              </div>

              <div className="pt-4 flex items-center justify-end gap-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsNewModalOpen(false)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg text-xs font-semibold"
                >
                  File Incident & Dispatch
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Assign Contractor Modal */}
      {isAssignModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-6 space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <UserCheck className="w-4 h-4 text-emerald-400" />
              <span>Assign Service Provider / Contractor</span>
            </h3>

            <p className="text-xs text-slate-400">
              Select an approved NCA contractor to execute work order {selectedRequest?.reference}.
            </p>

            <form onSubmit={handleAssignContractor} className="space-y-4">
              <div className="space-y-2">
                {contractors.map((c) => (
                  <label
                    key={c.id}
                    className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer text-xs transition-colors ${
                      assignContractorId === c.id
                        ? 'bg-cyan-950/60 border-cyan-500 text-white'
                        : 'bg-slate-950/60 border-slate-800 hover:bg-slate-800 text-slate-300'
                    }`}
                  >
                    <div>
                      <div className="font-semibold">{c.name}</div>
                      <div className="text-[11px] text-slate-400">
                        {c.registrationNumber} · {c.onTimeCompletionRate}% on-time
                      </div>
                    </div>
                    <input
                      type="radio"
                      name="contractor"
                      value={c.id}
                      checked={assignContractorId === c.id}
                      onChange={() => setAssignContractorId(c.id)}
                      className="text-cyan-500"
                    />
                  </label>
                ))}
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAssignModalOpen(false)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!assignContractorId}
                  className="px-5 py-2 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white rounded-lg text-xs font-semibold"
                >
                  Confirm Assignment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
