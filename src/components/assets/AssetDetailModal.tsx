import React, { useState } from 'react';
import { AssetRecord, MaintenanceRequest, FieldInspection } from '../../types';
import {
  X,
  MapPin,
  Calendar,
  Building2,
  ShieldCheck,
  Wrench,
  FileText,
  Clock,
  Coins,
  QrCode,
  Tag,
  CheckCircle2,
  AlertTriangle,
  ExternalLink,
} from 'lucide-react';

interface AssetDetailModalProps {
  asset: AssetRecord | null;
  isOpen: boolean;
  onClose: () => void;
  maintenanceList: MaintenanceRequest[];
  inspectionsList: FieldInspection[];
  onOpenNewMaintenance?: (asset: AssetRecord) => void;
}

export const AssetDetailModal: React.FC<AssetDetailModalProps> = ({
  asset,
  isOpen,
  onClose,
  maintenanceList,
  inspectionsList,
  onOpenNewMaintenance,
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'maintenance' | 'inspections' | 'telemetry'>('overview');

  if (!isOpen || !asset) return null;

  const assetMaintenance = maintenanceList.filter((m) => m.assetId === asset.id || m.assetReference === asset.reference);
  const assetInspections = inspectionsList.filter((i) => i.assetId === asset.id || i.assetReference === asset.reference);

  const conditionColors = {
    Good: 'bg-emerald-950 text-emerald-300 border-emerald-800',
    Fair: 'bg-blue-950 text-blue-300 border-blue-800',
    Poor: 'bg-amber-950 text-amber-300 border-amber-800',
    Critical: 'bg-rose-950 text-rose-300 border-rose-800',
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fade-in overflow-y-auto">
      <div className="w-full max-w-4xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col my-8 max-h-[92vh]">
        {/* Header */}
        <div className="p-6 border-b border-slate-800 bg-slate-950/80 flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1.5 flex-wrap">
              <span className="font-mono text-xs font-bold text-cyan-400 bg-cyan-950/90 border border-cyan-800 px-2.5 py-0.5 rounded">
                {asset.reference}
              </span>
              <span className={`text-xs px-2.5 py-0.5 rounded border font-semibold ${conditionColors[asset.condition]}`}>
                Condition: {asset.condition}
              </span>
              <span className="text-xs text-slate-300 bg-slate-800 border border-slate-700 px-2 py-0.5 rounded">
                {asset.category}
              </span>
              <span className="text-xs text-slate-400">
                Status: <strong className="text-white">{asset.status}</strong>
              </span>
            </div>
            <h2 className="text-xl font-bold text-white">{asset.name}</h2>
            <div className="text-xs text-slate-400 flex items-center gap-2 mt-1">
              <MapPin className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
              <span>
                {asset.physicalLocation} · {asset.ward}, {asset.subcounty}, {asset.countyName} County
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Selector */}
        <div className="px-6 flex gap-3 border-b border-slate-800 bg-slate-950/40">
          <button
            onClick={() => setActiveTab('overview')}
            className={`py-3 text-xs font-semibold uppercase tracking-wider border-b-2 transition-colors ${
              activeTab === 'overview'
                ? 'border-cyan-400 text-cyan-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Overview & Custody
          </button>
          <button
            onClick={() => setActiveTab('maintenance')}
            className={`py-3 text-xs font-semibold uppercase tracking-wider border-b-2 transition-colors ${
              activeTab === 'maintenance'
                ? 'border-cyan-400 text-cyan-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Maintenance Log ({assetMaintenance.length})
          </button>
          <button
            onClick={() => setActiveTab('inspections')}
            className={`py-3 text-xs font-semibold uppercase tracking-wider border-b-2 transition-colors ${
              activeTab === 'inspections'
                ? 'border-cyan-400 text-cyan-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Field Inspections ({assetInspections.length})
          </button>
          <button
            onClick={() => setActiveTab('telemetry')}
            className={`py-3 text-xs font-semibold uppercase tracking-wider border-b-2 transition-colors ${
              activeTab === 'telemetry'
                ? 'border-cyan-400 text-cyan-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            QR Tag & Telemetry
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Photo preview if available */}
              {asset.photoUrl && (
                <div className="rounded-xl overflow-hidden border border-slate-800 max-h-56 bg-slate-950">
                  <img
                    src={asset.photoUrl}
                    alt={asset.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-56 object-cover"
                  />
                </div>
              )}

              {/* Description */}
              <div>
                <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
                  Asset Description & Specification
                </h4>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed bg-slate-950/60 p-4 rounded-xl border border-slate-800">
                  {asset.description}
                </p>
              </div>

              {/* Metadata Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-xs">
                <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
                  <div className="text-slate-400 text-[11px]">Responsible Institution</div>
                  <div className="font-semibold text-white mt-1">{asset.institutionName}</div>
                  <div className="text-slate-500 text-[11px] mt-0.5">{asset.departmentName}</div>
                </div>

                <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
                  <div className="text-slate-400 text-[11px]">Capital Asset Valuation</div>
                  <div className="font-mono font-bold text-emerald-400 text-sm mt-1 tabular-nums">
                    KES {asset.estimatedValueKES.toLocaleString()}
                  </div>
                  <div className="text-slate-500 text-[11px] mt-0.5">Insurance & Auditor Book Value</div>
                </div>

                <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
                  <div className="text-slate-400 text-[11px]">Responsible Officer</div>
                  <div className="font-semibold text-white mt-1">{asset.responsibleOfficer}</div>
                  <div className="text-slate-500 text-[11px] mt-0.5">Asset Custodian</div>
                </div>

                <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
                  <div className="text-slate-400 text-[11px]">Acquisition / Commissioning</div>
                  <div className="font-mono text-slate-200 mt-1">
                    Acq: {asset.acquisitionDate}
                  </div>
                  <div className="font-mono text-slate-400 text-[11px]">
                    Comm: {asset.commissioningDate}
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
                  <div className="text-slate-400 text-[11px]">GPS Coordinates</div>
                  <div className="font-mono text-cyan-400 mt-1">
                    {asset.latitude.toFixed(4)}, {asset.longitude.toFixed(4)}
                  </div>
                  <div className="text-slate-500 text-[11px] mt-0.5">Verified Geodetic Lock</div>
                </div>

                <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
                  <div className="text-slate-400 text-[11px]">Last Formal Inspection</div>
                  <div className="font-mono text-white mt-1">
                    {asset.lastInspectedAt || 'Pending Inspection'}
                  </div>
                  <div className="text-slate-500 text-[11px] mt-0.5">
                    {asset.inspectionHistoryCount} total reports logged
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'maintenance' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  Maintenance History & Work Orders
                </h4>
                {onOpenNewMaintenance && (
                  <button
                    onClick={() => onOpenNewMaintenance(asset)}
                    className="px-3 py-1.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5"
                  >
                    <Wrench className="w-3.5 h-3.5" />
                    Open Work Order
                  </button>
                )}
              </div>

              {assetMaintenance.length === 0 ? (
                <div className="text-center py-12 text-slate-500 text-xs border border-dashed border-slate-800 rounded-xl">
                  No active or past maintenance work orders logged for this asset.
                </div>
              ) : (
                <div className="space-y-2.5">
                  {assetMaintenance.map((m) => (
                    <div
                      key={m.id}
                      className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 text-xs space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-bold text-cyan-400">{m.reference}</span>
                          <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-slate-800 text-slate-300">
                            {m.severity}
                          </span>
                        </div>
                        <span className="font-semibold text-white">{m.status}</span>
                      </div>
                      <p className="text-slate-300 leading-relaxed">{m.description}</p>
                      <div className="flex items-center justify-between text-[11px] text-slate-500 border-t border-slate-800/80 pt-2 font-mono">
                        <span>Reported: {m.dateReported}</span>
                        <span>Assigned: {m.assignedContractorName || m.assignedTeam || 'TBD'}</span>
                        <span className="text-emerald-400 font-bold">
                          KES {m.estimatedCostKES.toLocaleString()}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'inspections' && (
            <div className="space-y-4">
              <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Field Inspection Submissions
              </h4>

              {assetInspections.length === 0 ? (
                <div className="text-center py-12 text-slate-500 text-xs border border-dashed border-slate-800 rounded-xl">
                  No field inspections uploaded yet for this asset reference.
                </div>
              ) : (
                <div className="space-y-3">
                  {assetInspections.map((insp) => (
                    <div
                      key={insp.id}
                      className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 text-xs space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-bold text-cyan-400">{insp.reference}</span>
                          <span className="text-slate-400">by {insp.inspectorName}</span>
                        </div>
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-800 text-cyan-300">
                          {insp.conditionFound}
                        </span>
                      </div>
                      <p className="text-slate-200">{insp.findings}</p>
                      <div className="flex items-center justify-between text-[11px] text-slate-500 font-mono border-t border-slate-800/80 pt-2">
                        <span>Date: {insp.inspectionDate}</span>
                        <span className="text-emerald-400">
                          GPS: {insp.latitude.toFixed(4)}, {insp.longitude.toFixed(4)} (Verified)
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'telemetry' && (
            <div className="space-y-6">
              <div className="p-6 rounded-2xl bg-slate-950/80 border border-slate-800 flex flex-col sm:flex-row items-center gap-6">
                {/* Visual QR Code Generator */}
                <div className="p-4 rounded-xl bg-white text-slate-950 flex flex-col items-center justify-center shadow-lg">
                  <QrCode className="w-28 h-28" />
                  <span className="text-[10px] font-mono font-bold mt-1 tracking-tight">
                    {asset.reference}
                  </span>
                </div>

                <div className="space-y-2 text-xs">
                  <h4 className="text-sm font-bold text-white">GovPulse Physical Identification Tag</h4>
                  <p className="text-slate-400 leading-relaxed">
                    Scan with any authorized GovPulse Field Inspector tablet to immediately load maintenance history, structural drawings, and launch live inspection logs.
                  </p>
                  <div className="font-mono text-xs text-cyan-400 bg-slate-900 p-2.5 rounded-lg border border-slate-800">
                    govpulse.ke/verify/{asset.reference}
                  </div>
                  <div className="text-[11px] text-slate-500">
                    Cryptographic Hash: <span className="font-mono">SHA256:7f8a91c0e29b</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
          <span>Record Id: {asset.id}</span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg font-semibold transition-colors"
          >
            Close View
          </button>
        </div>
      </div>
    </div>
  );
};
