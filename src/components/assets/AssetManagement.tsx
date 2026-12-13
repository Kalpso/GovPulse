import React, { useState } from 'react';
import { AssetRecord, AssetCategory, AssetCondition, MaintenanceRequest, FieldInspection } from '../../types';
import { store } from '../../services/store';
import { AssetDetailModal } from './AssetDetailModal';
import {
  Layers,
  Search,
  Plus,
  Download,
  Upload,
  Filter,
  CheckCircle2,
  AlertTriangle,
  Archive,
  ChevronRight,
  MapPin,
  Building2,
  Eye,
  FileSpreadsheet,
} from 'lucide-react';
import { KENYA_COUNTIES } from '../../data/counties';

interface AssetManagementProps {
  assets: AssetRecord[];
  maintenance: MaintenanceRequest[];
  inspections: FieldInspection[];
  selectedCountyCode: string;
  onOpenNewMaintenance?: (asset: AssetRecord) => void;
}

export const AssetManagement: React.FC<AssetManagementProps> = ({
  assets,
  maintenance,
  inspections,
  selectedCountyCode,
  onOpenNewMaintenance,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [conditionFilter, setConditionFilter] = useState<string>('All');
  const [selectedAsset, setSelectedAsset] = useState<AssetRecord | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  // New Asset Form state
  const [newAssetData, setNewAssetData] = useState({
    reference: '',
    name: '',
    category: 'Roads' as AssetCategory,
    description: '',
    countyCode: selectedCountyCode || '032',
    subcounty: 'Nakuru Town East',
    ward: 'Biashara',
    physicalLocation: '',
    latitude: -0.2831,
    longitude: 36.0645,
    acquisitionDate: '2024-01-15',
    commissioningDate: '2024-06-30',
    estimatedValueKES: 25000000,
    condition: 'Good' as AssetCondition,
    status: 'Operational' as const,
    responsibleOfficer: 'Eng. David Korir',
    departmentName: 'Roads, Transport & Energy',
    documentCount: 3,
  });

  const categories: (AssetCategory | 'All')[] = [
    'All',
    'Roads',
    'Bridges',
    'Hospitals',
    'Health centres',
    'Schools',
    'Public buildings',
    'Water infrastructure',
    'Sewerage infrastructure',
    'Drainage',
    'Streetlights',
    'Public vehicles',
    'Electrical infrastructure',
    'Public sanitation',
    'Agricultural infrastructure',
    'Other public facilities',
  ];

  const currentCounty = KENYA_COUNTIES.find((c) => c.code === selectedCountyCode) || KENYA_COUNTIES[31];

  // Filtering
  const filteredAssets = assets.filter((asset) => {
    const matchesSearch =
      asset.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      asset.reference.toLowerCase().includes(searchTerm.toLowerCase()) ||
      asset.physicalLocation.toLowerCase().includes(searchTerm.toLowerCase()) ||
      asset.subcounty.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory = categoryFilter === 'All' || asset.category === categoryFilter;
    const matchesCondition = conditionFilter === 'All' || asset.condition === conditionFilter;

    return matchesSearch && matchesCategory && matchesCondition;
  });

  const handleOpenDetail = (asset: AssetRecord) => {
    setSelectedAsset(asset);
    setIsDetailOpen(true);
  };

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const countyObj = KENYA_COUNTIES.find((c) => c.code === newAssetData.countyCode) || currentCounty;
    const ref =
      newAssetData.reference ||
      `${countyObj.name.substring(0, 3).toUpperCase()}-${newAssetData.category.substring(0, 3).toUpperCase()}-${Math.floor(
        1000 + Math.random() * 9000
      )}`;

    store.addAsset({
      ...newAssetData,
      reference: ref,
      countyName: countyObj.name,
      institutionId: `inst-${countyObj.name.toLowerCase()}-${countyObj.code}`,
      institutionName: `County Government of ${countyObj.name}`,
    });

    setIsCreateOpen(false);
  };

  const handleExportCSV = () => {
    const headers = [
      'Reference',
      'Asset Name',
      'Category',
      'Condition',
      'Status',
      'County',
      'Subcounty',
      'Physical Location',
      'Valuation KES',
      'Custodian',
      'Commissioned Date',
    ];

    const rows = filteredAssets.map((a) => [
      `"${a.reference}"`,
      `"${a.name.replace(/"/g, '""')}"`,
      `"${a.category}"`,
      `"${a.condition}"`,
      `"${a.status}"`,
      `"${a.countyName}"`,
      `"${a.subcounty}"`,
      `"${a.physicalLocation.replace(/"/g, '""')}"`,
      a.estimatedValueKES,
      `"${a.responsibleOfficer}"`,
      `"${a.commissioningDate}"`,
    ]);

    const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `GovPulse_Asset_Register_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    store.logAudit({
      action: 'EXPORT_ASSET_REGISTER_CSV',
      entityType: 'AssetRegister',
      entityId: 'ALL',
      details: `Exported ${filteredAssets.length} asset records to CSV.`,
    });
  };

  const conditionBadgeColors = {
    Good: 'bg-emerald-950 text-emerald-300 border-emerald-800',
    Fair: 'bg-blue-950 text-blue-300 border-blue-800',
    Poor: 'bg-amber-950 text-amber-300 border-amber-800',
    Critical: 'bg-rose-950 text-rose-300 border-rose-800',
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Banner */}
      <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-bold uppercase tracking-wider bg-cyan-950 text-cyan-400 border border-cyan-800/80 px-2 py-0.5 rounded">
              Public Asset Custody & Lifecycle Management
            </span>
            <span className="text-[10px] text-amber-400 bg-amber-950/60 border border-amber-800/60 px-2 py-0.5 rounded font-mono">
              DEMONSTRATION DATA — NOT OFFICIAL GOVERNMENT RECORDS
            </span>
          </div>
          <h2 className="text-2xl font-extrabold text-white flex items-center gap-2">
            <span>Public Asset Register</span>
            <span className="text-xs bg-slate-800 text-slate-300 px-2.5 py-0.5 rounded-full font-mono">
              {filteredAssets.length} Records
            </span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Official asset inventory across roads, healthcare facilities, water schemes, education, and civil works.
          </p>
        </div>

        <div className="flex items-center gap-2.5 w-full md:w-auto">
          <button
            onClick={handleExportCSV}
            className="flex-1 md:flex-initial px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
          >
            <Download className="w-3.5 h-3.5 text-cyan-400" />
            Export CSV
          </button>
          <button
            onClick={() => setIsCreateOpen(true)}
            className="flex-1 md:flex-initial px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors shadow-md shadow-cyan-500/20"
          >
            <Plus className="w-3.5 h-3.5" />
            Register Asset
          </button>
        </div>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex flex-col md:flex-row items-center gap-3">
        {/* Search Input */}
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search assets by name, reference (e.g. NAK-RDS-0042), location or subcounty..."
            className="w-full bg-slate-950 border border-slate-700 rounded-lg pl-9 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
          />
        </div>

        {/* Category Dropdown */}
        <div className="w-full md:w-48">
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat === 'All' ? 'All Categories' : cat}
              </option>
            ))}
          </select>
        </div>

        {/* Condition Dropdown */}
        <div className="w-full md:w-36">
          <select
            value={conditionFilter}
            onChange={(e) => setConditionFilter(e.target.value)}
            className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
          >
            <option value="All">All Conditions</option>
            <option value="Good">Good</option>
            <option value="Fair">Fair</option>
            <option value="Poor">Poor</option>
            <option value="Critical">Critical</option>
          </select>
        </div>
      </div>

      {/* Asset Table */}
      <div className="rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-800 bg-slate-950/60 text-slate-400 uppercase tracking-wider font-semibold text-[10px]">
              <tr>
                <th className="py-3 px-4">Reference</th>
                <th className="py-3 px-4">Asset Name & Location</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Condition</th>
                <th className="py-3 px-4">County / Subcounty</th>
                <th className="py-3 px-4 text-right">Valuation KES</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {filteredAssets.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-12 text-slate-500 text-xs">
                    No public assets match the selected filters or search terms.
                  </td>
                </tr>
              ) : (
                filteredAssets.map((asset) => (
                  <tr
                    key={asset.id}
                    onClick={() => handleOpenDetail(asset)}
                    className="hover:bg-slate-800/40 cursor-pointer transition-colors"
                  >
                    <td className="py-3.5 px-4 font-mono font-bold text-cyan-400">
                      {asset.reference}
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-white text-xs">{asset.name}</div>
                      <div className="text-[11px] text-slate-400 flex items-center gap-1 mt-0.5 truncate max-w-sm">
                        <MapPin className="w-3 h-3 text-cyan-500 shrink-0" />
                        <span>{asset.physicalLocation}</span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-slate-300">{asset.category}</td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-block px-2 py-0.5 rounded text-[10px] font-semibold border ${
                          conditionBadgeColors[asset.condition]
                        }`}
                      >
                        {asset.condition}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="text-slate-200 font-medium">{asset.countyName}</div>
                      <div className="text-[11px] text-slate-500">{asset.subcounty}</div>
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono font-bold text-slate-200 tabular-nums">
                      {asset.estimatedValueKES.toLocaleString()}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleOpenDetail(asset);
                        }}
                        className="p-1 rounded hover:bg-slate-800 text-cyan-400 hover:text-cyan-300"
                        title="View Complete Asset Dossier"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Asset Detail Modal */}
      <AssetDetailModal
        asset={selectedAsset}
        isOpen={isDetailOpen}
        onClose={() => setIsDetailOpen(false)}
        maintenanceList={maintenance}
        inspectionsList={inspections}
        onOpenNewMaintenance={onOpenNewMaintenance}
      />

      {/* Create New Asset Modal */}
      {isCreateOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fade-in overflow-y-auto">
          <div className="w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden my-8">
            <div className="p-6 border-b border-slate-800 bg-slate-950/80 flex items-center justify-between">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Plus className="w-5 h-5 text-cyan-400" />
                <span>Register New Public Infrastructure Asset</span>
              </h3>
              <button
                onClick={() => setIsCreateOpen(false)}
                className="text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Asset Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={newAssetData.name}
                    onChange={(e) => setNewAssetData({ ...newAssetData, name: e.target.value })}
                    placeholder="e.g. Rongai Modern Grain Silo Complex"
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Asset Category *
                  </label>
                  <select
                    value={newAssetData.category}
                    onChange={(e) =>
                      setNewAssetData({ ...newAssetData, category: e.target.value as AssetCategory })
                    }
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500"
                  >
                    {categories
                      .filter((c) => c !== 'All')
                      .map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Asset Description & Scope *
                </label>
                <textarea
                  rows={3}
                  required
                  value={newAssetData.description}
                  onChange={(e) => setNewAssetData({ ...newAssetData, description: e.target.value })}
                  placeholder="Detailed engineering and capacity notes..."
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500"
                ></textarea>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">County</label>
                  <select
                    value={newAssetData.countyCode}
                    onChange={(e) => setNewAssetData({ ...newAssetData, countyCode: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white"
                  >
                    {KENYA_COUNTIES.map((c) => (
                      <option key={c.code} value={c.code}>
                        {c.name} ({c.code})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Subcounty</label>
                  <input
                    type="text"
                    required
                    value={newAssetData.subcounty}
                    onChange={(e) => setNewAssetData({ ...newAssetData, subcounty: e.target.value })}
                    placeholder="e.g. Naivasha"
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Ward</label>
                  <input
                    type="text"
                    required
                    value={newAssetData.ward}
                    onChange={(e) => setNewAssetData({ ...newAssetData, ward: e.target.value })}
                    placeholder="e.g. Hell's Gate"
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Physical Location Address *
                </label>
                <input
                  type="text"
                  required
                  value={newAssetData.physicalLocation}
                  onChange={(e) => setNewAssetData({ ...newAssetData, physicalLocation: e.target.value })}
                  placeholder="e.g. Mai Mahiu - Naivasha Road Km 12"
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Asset Valuation (KES) *
                  </label>
                  <input
                    type="number"
                    required
                    value={newAssetData.estimatedValueKES}
                    onChange={(e) =>
                      setNewAssetData({ ...newAssetData, estimatedValueKES: Number(e.target.value) })
                    }
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Initial Condition Rating *
                  </label>
                  <select
                    value={newAssetData.condition}
                    onChange={(e) =>
                      setNewAssetData({ ...newAssetData, condition: e.target.value as AssetCondition })
                    }
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white"
                  >
                    <option value="Good">Good</option>
                    <option value="Fair">Fair</option>
                    <option value="Poor">Poor</option>
                    <option value="Critical">Critical</option>
                  </select>
                </div>
              </div>

              <div className="pt-4 flex items-center justify-end gap-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsCreateOpen(false)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg text-xs font-semibold"
                >
                  Save & Register Asset
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
