import React, { useState } from 'react';
import { AssetRecord, MaintenanceRequest, AssetCondition } from '../../types';
import { KENYA_COUNTIES } from '../../data/counties';
import {
  MapPin,
  Layers,
  Filter,
  Search,
  Eye,
  Crosshair,
  Compass,
  AlertTriangle,
  CheckCircle2,
  Maximize2,
  Minimize2,
  Info,
} from 'lucide-react';

interface GeospatialMapProps {
  assets: AssetRecord[];
  maintenance: MaintenanceRequest[];
  selectedCountyCode: string;
  onSelectCounty: (code: string) => void;
  onOpenAssetDetail?: (asset: AssetRecord) => void;
}

export const GeospatialMap: React.FC<GeospatialMapProps> = ({
  assets,
  maintenance,
  selectedCountyCode,
  onSelectCounty,
  onOpenAssetDetail,
}) => {
  const [selectedPin, setSelectedPin] = useState<AssetRecord | null>(assets[0] || null);
  const [activeLayer, setActiveLayer] = useState<'all' | 'roads' | 'water' | 'hospitals' | 'critical'>('all');
  const [mapZoom, setMapZoom] = useState<'national' | 'county'>('national');
  const [searchQuery, setSearchQuery] = useState('');

  const currentCounty = KENYA_COUNTIES.find((c) => c.code === selectedCountyCode) || KENYA_COUNTIES[31];

  // Map coordinates projection for Kenya
  // Lat: 4.5° N to -4.5° S (Span: 9.0°)
  // Lng: 34.0° E to 42.0° E (Span: 8.0°)
  const projectCoordinates = (lat: number, lng: number) => {
    const minLat = -4.8;
    const maxLat = 4.6;
    const minLng = 33.8;
    const maxLng = 42.0;

    // x percent from left (lng)
    const x = ((lng - minLng) / (maxLng - minLng)) * 100;
    // y percent from top (lat inverted)
    const y = ((maxLat - lat) / (maxLat - minLat)) * 100;

    return { x: Math.max(5, Math.min(95, x)), y: Math.max(5, Math.min(95, y)) };
  };

  const filteredAssets = assets.filter((asset) => {
    const matchesSearch =
      asset.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      asset.reference.toLowerCase().includes(searchQuery.toLowerCase()) ||
      asset.physicalLocation.toLowerCase().includes(searchQuery.toLowerCase());

    if (!matchesSearch) return false;

    if (activeLayer === 'roads') return asset.category === 'Roads' || asset.category === 'Bridges';
    if (activeLayer === 'water') return asset.category === 'Water infrastructure' || asset.category === 'Drainage';
    if (activeLayer === 'hospitals') return asset.category === 'Hospitals' || asset.category === 'Health centres';
    if (activeLayer === 'critical') return asset.condition === 'Critical' || asset.condition === 'Poor';

    return true;
  });

  const getPinColor = (condition: AssetCondition) => {
    switch (condition) {
      case 'Good':
        return '#10b981'; // emerald
      case 'Fair':
        return '#3b82f6'; // blue
      case 'Poor':
        return '#f59e0b'; // amber
      case 'Critical':
        return '#ef4444'; // red
      default:
        return '#06b6d4'; // cyan
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Banner */}
      <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-bold uppercase tracking-wider bg-cyan-950 text-cyan-400 border border-cyan-800/80 px-2 py-0.5 rounded">
              Geographic Information System (GIS) Engine
            </span>
            <span className="text-[10px] text-amber-400 bg-amber-950/60 border border-amber-800/60 px-2 py-0.5 rounded font-mono">
              SIMULATED & VERIFIED GEODETIC COORDINATES
            </span>
          </div>
          <h2 className="text-2xl font-extrabold text-white flex items-center gap-2">
            <span>Kenya Infrastructure Geospatial Telemetry</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Visualizing public capital assets, critical failure nodes, and subcounty maintenance distribution.
          </p>
        </div>

        {/* Layer Controls */}
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={() => setActiveLayer('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              activeLayer === 'all'
                ? 'bg-cyan-600 text-white'
                : 'bg-slate-800 text-slate-300 hover:text-white border border-slate-700'
            }`}
          >
            All Layers
          </button>
          <button
            onClick={() => setActiveLayer('roads')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              activeLayer === 'roads'
                ? 'bg-cyan-600 text-white'
                : 'bg-slate-800 text-slate-300 hover:text-white border border-slate-700'
            }`}
          >
            Roads & Bridges
          </button>
          <button
            onClick={() => setActiveLayer('water')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              activeLayer === 'water'
                ? 'bg-cyan-600 text-white'
                : 'bg-slate-800 text-slate-300 hover:text-white border border-slate-700'
            }`}
          >
            Water & Drainage
          </button>
          <button
            onClick={() => setActiveLayer('hospitals')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              activeLayer === 'hospitals'
                ? 'bg-cyan-600 text-white'
                : 'bg-slate-800 text-slate-300 hover:text-white border border-slate-700'
            }`}
          >
            Health Infrastructure
          </button>
          <button
            onClick={() => setActiveLayer('critical')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              activeLayer === 'critical'
                ? 'bg-rose-600 text-white'
                : 'bg-slate-800 text-rose-300 hover:text-white border border-slate-700'
            }`}
          >
            Critical Incidents Only
          </button>
        </div>
      </div>

      {/* Main Map Canvas Area */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Visual Map Canvas (8 cols) */}
        <div className="lg:col-span-8 rounded-2xl bg-slate-950 border border-slate-800 p-4 relative overflow-hidden shadow-2xl flex flex-col justify-between min-h-[580px]">
          {/* Map Top Bar */}
          <div className="flex items-center justify-between z-10 bg-slate-900/80 backdrop-blur-md p-3 rounded-xl border border-slate-800">
            <div className="flex items-center gap-3">
              <Compass className="w-5 h-5 text-cyan-400" />
              <div>
                <div className="text-xs font-bold text-white">Interactive Kenya Geospatial Grid</div>
                <div className="text-[10px] text-slate-400">
                  Showing {filteredAssets.length} asset coordinate nodes
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[11px] text-slate-400 hidden sm:inline">Active Region:</span>
              <span className="text-xs font-mono font-bold text-cyan-400 bg-cyan-950 border border-cyan-800 px-2 py-0.5 rounded">
                {currentCounty.name} ({currentCounty.code})
              </span>
            </div>
          </div>

          {/* SVG Map of Kenya & Regional Marker Pins */}
          <div className="relative w-full h-[460px] my-auto flex items-center justify-center">
            {/* Kenya Outline & Regional Corridors Vector */}
            <svg
              viewBox="0 0 800 650"
              className="w-full h-full opacity-60 pointer-events-none"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Kenya Geographic Boundary Silhouette */}
              <path
                d="M 280 60 L 390 40 L 460 70 L 610 90 L 690 190 L 710 330 L 680 410 L 620 480 L 580 540 L 510 610 L 440 570 L 370 540 L 320 540 L 290 590 L 260 520 L 220 510 L 170 470 L 150 390 L 170 300 L 200 230 L 230 180 L 240 100 Z"
                fill="#0f172a"
                stroke="#1e293b"
                strokeWidth="2.5"
              />

              {/* Major Highway Corridors (Mombasa - Nairobi - Nakuru - Kisumu - Malaba) */}
              <path
                d="M 580 540 Q 420 460 380 430 Q 320 370 290 350 Q 240 340 190 330"
                stroke="#0ea5e9"
                strokeWidth="2"
                strokeDasharray="4 4"
                strokeOpacity="0.6"
              />

              {/* Lake Victoria Indicative Vector */}
              <ellipse cx="170" cy="380" rx="40" ry="60" fill="#082f49" stroke="#0284c7" strokeWidth="1" strokeOpacity="0.4" />
              <text x="145" y="385" fill="#38bdf8" fontSize="10" opacity="0.6" fontFamily="sans-serif">
                Lake Victoria
              </text>

              {/* Lake Turkana Indicative Vector */}
              <path
                d="M 280 90 Q 290 160 300 230"
                stroke="#0284c7"
                strokeWidth="6"
                strokeLinecap="round"
                strokeOpacity="0.5"
              />
              <text x="290" y="160" fill="#38bdf8" fontSize="10" opacity="0.6" fontFamily="sans-serif">
                L. Turkana
              </text>

              {/* Major City Nodes */}
              <circle cx="380" cy="430" r="4" fill="#38bdf8" />
              <text x="390" y="435" fill="#94a3b8" fontSize="11" fontFamily="sans-serif" fontWeight="bold">
                Nairobi City
              </text>

              <circle cx="290" cy="350" r="5" fill="#06b6d4" />
              <text x="298" y="354" fill="#38bdf8" fontSize="11" fontFamily="sans-serif" fontWeight="bold">
                Nakuru (Hub)
              </text>

              <circle cx="210" cy="340" r="4" fill="#38bdf8" />
              <text x="218" y="344" fill="#94a3b8" fontSize="11" fontFamily="sans-serif">
                Kisumu
              </text>

              <circle cx="580" cy="540" r="4" fill="#38bdf8" />
              <text x="590" y="545" fill="#94a3b8" fontSize="11" fontFamily="sans-serif">
                Mombasa
              </text>

              <circle cx="270" cy="290" r="3.5" fill="#64748b" />
              <text x="278" y="294" fill="#94a3b8" fontSize="10" fontFamily="sans-serif">
                Eldoret
              </text>

              <circle cx="510" cy="370" r="3.5" fill="#64748b" />
              <text x="518" y="374" fill="#94a3b8" fontSize="10" fontFamily="sans-serif">
                Garissa
              </text>
            </svg>

            {/* Projected Asset Pin Overlays */}
            {filteredAssets.map((asset) => {
              const pos = projectCoordinates(asset.latitude, asset.longitude);
              const isSelected = selectedPin?.id === asset.id;
              const pinColor = getPinColor(asset.condition);

              return (
                <div
                  key={asset.id}
                  style={{
                    position: 'absolute',
                    left: `${pos.x}%`,
                    top: `${pos.y}%`,
                    transform: 'translate(-50%, -50%)',
                  }}
                  className="cursor-pointer group z-20"
                  onClick={() => setSelectedPin(asset)}
                >
                  <div
                    className={`relative p-1.5 rounded-full shadow-lg transition-transform ${
                      isSelected
                        ? 'scale-130 ring-2 ring-white ring-offset-2 ring-offset-slate-950'
                        : 'group-hover:scale-115'
                    }`}
                    style={{ backgroundColor: pinColor }}
                  >
                    <div className="w-2.5 h-2.5 rounded-full bg-slate-950"></div>
                  </div>

                  {/* Tooltip on hover */}
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 px-2 py-1 rounded bg-slate-900 border border-slate-700 text-[10px] text-white whitespace-nowrap pointer-events-none shadow-xl z-30 font-semibold">
                    {asset.reference}: {asset.name}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Map Bottom Bar Legend */}
          <div className="z-10 bg-slate-900/80 backdrop-blur-md p-3 rounded-xl border border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-4 text-[11px]">
              <span className="flex items-center gap-1.5 text-slate-300">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span> Good Condition
              </span>
              <span className="flex items-center gap-1.5 text-slate-300">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-500"></span> Fair / Serviceable
              </span>
              <span className="flex items-center gap-1.5 text-slate-300">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span> Needs Maintenance
              </span>
              <span className="flex items-center gap-1.5 text-slate-300">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span> Critical Incident
              </span>
            </div>

            <div className="text-[10px] text-slate-500 font-mono">
              Projection: WGS84 Geodetic
            </div>
          </div>
        </div>

        {/* Selected Asset GIS Flyout Card (4 cols) */}
        <div className="lg:col-span-4 space-y-4">
          {selectedPin ? (
            <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <span className="font-mono text-xs font-bold text-cyan-400">
                    {selectedPin.reference}
                  </span>
                  <h3 className="text-sm font-bold text-white mt-1">{selectedPin.name}</h3>
                </div>
                <span
                  className="px-2 py-0.5 rounded text-[10px] font-bold text-white"
                  style={{ backgroundColor: getPinColor(selectedPin.condition) }}
                >
                  {selectedPin.condition}
                </span>
              </div>

              {selectedPin.photoUrl && (
                <div className="rounded-xl overflow-hidden border border-slate-800 h-36 bg-slate-950">
                  <img
                    src={selectedPin.photoUrl}
                    alt={selectedPin.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <p className="text-xs text-slate-300 leading-relaxed bg-slate-950/60 p-3 rounded-xl border border-slate-800">
                {selectedPin.description}
              </p>

              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between text-slate-400">
                  <span>Physical Location:</span>
                  <span className="text-slate-200 font-medium text-right truncate max-w-[180px]">
                    {selectedPin.physicalLocation}
                  </span>
                </div>

                <div className="flex items-center justify-between text-slate-400 font-mono">
                  <span>Coordinates:</span>
                  <span className="text-cyan-400">
                    {selectedPin.latitude.toFixed(4)}, {selectedPin.longitude.toFixed(4)}
                  </span>
                </div>

                <div className="flex items-center justify-between text-slate-400">
                  <span>County / Subcounty:</span>
                  <span className="text-white font-medium">
                    {selectedPin.countyName} ({selectedPin.subcounty})
                  </span>
                </div>

                <div className="flex items-center justify-between text-slate-400 font-mono">
                  <span>Asset Valuation:</span>
                  <span className="text-emerald-400 font-bold">
                    KES {selectedPin.estimatedValueKES.toLocaleString()}
                  </span>
                </div>

                <div className="flex items-center justify-between text-slate-400">
                  <span>Asset Custodian:</span>
                  <span className="text-slate-200">{selectedPin.responsibleOfficer}</span>
                </div>
              </div>

              {onOpenAssetDetail && (
                <div className="pt-2 border-t border-slate-800">
                  <button
                    onClick={() => onOpenAssetDetail(selectedPin)}
                    className="w-full py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    Open Full Asset Dossier
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="rounded-2xl bg-slate-900 border border-slate-800 p-8 text-center text-slate-500 text-xs">
              Click any infrastructure node pin on the map to inspect its real-time telemetry card.
            </div>
          )}

          {/* Quick County Switcher for Map */}
          <div className="rounded-2xl bg-slate-900 border border-slate-800 p-4 space-y-2">
            <div className="text-xs font-bold text-white uppercase tracking-wider">
              Focus Geographic Node
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {['032', '047', '042', '001'].map((code) => {
                const c = KENYA_COUNTIES.find((k) => k.code === code);
                if (!c) return null;
                return (
                  <button
                    key={code}
                    onClick={() => onSelectCounty(code)}
                    className={`p-2 rounded-lg text-left transition-colors border ${
                      selectedCountyCode === code
                        ? 'bg-cyan-950 border-cyan-500 text-cyan-300 font-semibold'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    <div className="font-semibold">{c.name}</div>
                    <div className="text-[10px] text-slate-500 font-mono">Code {c.code}</div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
