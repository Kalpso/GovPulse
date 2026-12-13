import React, { useState } from 'react';
import { GovPulseLogo } from './GovPulseLogo';
import { UserProfile, AppNotification } from '../../types';
import {
  Bell,
  Sun,
  Moon,
  Shield,
  Layers,
  ChevronDown,
  ExternalLink,
  MapPin,
  Building,
} from 'lucide-react';
import { KENYA_COUNTIES } from '../../data/counties';

interface HeaderProps {
  activeView: string;
  onSelectView: (view: string) => void;
  currentUser: UserProfile;
  selectedCountyCode: string;
  onSelectCounty: (code: string) => void;
  isDarkMode: boolean;
  onToggleTheme: () => void;
  notifications: AppNotification[];
  onOpenNotifications: () => void;
  onOpenAuth: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeView,
  onSelectView,
  currentUser,
  selectedCountyCode,
  onSelectCounty,
  isDarkMode,
  onToggleTheme,
  notifications,
  onOpenNotifications,
  onOpenAuth,
}) => {
  const [showCountyDropdown, setShowCountyDropdown] = useState(false);
  const unreadCount = notifications.filter((n) => !n.read).length;
  const currentCounty = KENYA_COUNTIES.find((c) => c.code === selectedCountyCode) || KENYA_COUNTIES[31];

  const isPublicSite = activeView === 'website';

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-800 bg-slate-950/90 backdrop-blur-md">
      {/* Permanent Disclaimer Strip */}
      <div className="bg-slate-900/90 border-b border-slate-800/80 px-4 py-1 text-center text-[11px] text-slate-400 flex items-center justify-center gap-2">
        <span className="font-semibold text-cyan-400">INDEPENDENT ENTERPRISE PROPOSAL:</span>
        <span className="truncate">
          GovPulse Kenya is an independently proposed technology platform. It is not an official Government of Kenya agency or endorsed system.
        </span>
      </div>

      {/* Main Top Bar (Strict 3-Zone Contract) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-8 h-16">
        {/* Zone 1: Brand Wordmark */}
        <div
          onClick={() => onSelectView('website')}
          className="cursor-pointer shrink-0"
        >
          <GovPulseLogo size="md" showTagline={false} />
        </div>

        {/* Zone 2: Navigation Links (single-line, concise) */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-300">
          {isPublicSite ? (
            <>
              <button
                onClick={() => onSelectView('website')}
                className="hover:text-cyan-400 transition-colors whitespace-nowrap shrink-0 text-cyan-400"
              >
                Platform Overview
              </button>
              <button
                onClick={() => onSelectView('national')}
                className="hover:text-cyan-400 transition-colors whitespace-nowrap shrink-0 text-slate-300"
              >
                National Command
              </button>
              <button
                onClick={() => onSelectView('county')}
                className="hover:text-cyan-400 transition-colors whitespace-nowrap shrink-0 text-slate-300"
              >
                47 Counties Hub
              </button>
              <button
                onClick={() => onSelectView('citizen')}
                className="hover:text-cyan-400 transition-colors whitespace-nowrap shrink-0 text-slate-300"
              >
                Citizen Portal
              </button>
              <button
                onClick={() => onSelectView('maps')}
                className="hover:text-cyan-400 transition-colors whitespace-nowrap shrink-0 text-slate-300"
              >
                GIS Intelligence
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => onSelectView('county')}
                className={`transition-colors whitespace-nowrap shrink-0 ${
                  activeView === 'county' ? 'text-cyan-400 font-semibold' : 'hover:text-cyan-400'
                }`}
              >
                County Console
              </button>
              <button
                onClick={() => onSelectView('national')}
                className={`transition-colors whitespace-nowrap shrink-0 ${
                  activeView === 'national' ? 'text-cyan-400 font-semibold' : 'hover:text-cyan-400'
                }`}
              >
                National Oversight
              </button>
              <button
                onClick={() => onSelectView('assets')}
                className={`transition-colors whitespace-nowrap shrink-0 ${
                  activeView === 'assets' ? 'text-cyan-400 font-semibold' : 'hover:text-cyan-400'
                }`}
              >
                Asset Registry
              </button>
              <button
                onClick={() => onSelectView('maintenance')}
                className={`transition-colors whitespace-nowrap shrink-0 ${
                  activeView === 'maintenance' ? 'text-cyan-400 font-semibold' : 'hover:text-cyan-400'
                }`}
              >
                Maintenance Workflow
              </button>
              <button
                onClick={() => onSelectView('inspections')}
                className={`transition-colors whitespace-nowrap shrink-0 ${
                  activeView === 'inspections' ? 'text-cyan-400 font-semibold' : 'hover:text-cyan-400'
                }`}
              >
                Field Ops
              </button>
              <button
                onClick={() => onSelectView('finance')}
                className={`transition-colors whitespace-nowrap shrink-0 ${
                  activeView === 'finance' ? 'text-cyan-400 font-semibold' : 'hover:text-cyan-400'
                }`}
              >
                Fiscal Intel
              </button>
              <button
                onClick={() => onSelectView('reports')}
                className={`transition-colors whitespace-nowrap shrink-0 ${
                  activeView === 'reports' ? 'text-cyan-400 font-semibold' : 'hover:text-cyan-400'
                }`}
              >
                Reports
              </button>
              <button
                onClick={() => onSelectView('admin')}
                className={`transition-colors whitespace-nowrap shrink-0 ${
                  activeView === 'admin' ? 'text-cyan-400 font-semibold' : 'hover:text-cyan-400'
                }`}
              >
                Governance
              </button>
            </>
          )}
        </nav>

        {/* Zone 3: Primary Action & Session Context */}
        <div className="flex items-center gap-3 shrink-0">
          {/* Active County Selector Dropdown */}
          {!isPublicSite && (
            <div className="relative">
              <button
                onClick={() => setShowCountyDropdown(!showCountyDropdown)}
                className="hidden sm:flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded-lg bg-slate-900 border border-slate-700 hover:border-slate-600 text-slate-200 transition-colors"
                title="Select County operational context"
              >
                <MapPin className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span className="font-semibold text-white">{currentCounty.name}</span>
                <span className="text-[10px] text-slate-400 font-mono">({currentCounty.code})</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {showCountyDropdown && (
                <div className="absolute right-0 mt-2 w-64 max-h-80 overflow-y-auto bg-slate-900 border border-slate-700 rounded-xl shadow-2xl p-1 z-50">
                  <div className="px-3 py-2 text-[10px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-800">
                    Switch County (47 Available)
                  </div>
                  {KENYA_COUNTIES.map((c) => (
                    <button
                      key={c.code}
                      onClick={() => {
                        onSelectCounty(c.code);
                        setShowCountyDropdown(false);
                      }}
                      className={`w-full text-left px-3 py-2 rounded-lg text-xs flex items-center justify-between transition-colors ${
                        c.code === selectedCountyCode
                          ? 'bg-cyan-950 text-cyan-300 font-semibold'
                          : 'hover:bg-slate-800 text-slate-300'
                      }`}
                    >
                      <span>
                        {c.name} {c.code === '032' ? '★ (Demo)' : ''}
                      </span>
                      <span className="font-mono text-[10px] text-slate-500">{c.code}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Persona Switcher Trigger Button */}
          <button
            onClick={onOpenAuth}
            className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs text-slate-200 transition-colors"
            title="Switch User Role Persona"
          >
            <Shield className="w-3.5 h-3.5 text-cyan-400" />
            <div className="text-left hidden sm:block">
              <div className="text-[11px] font-bold text-white leading-tight truncate max-w-[120px]">
                {currentUser.name}
              </div>
              <div className="text-[10px] text-cyan-400/90 leading-tight truncate max-w-[120px]">
                {currentUser.roleTitle}
              </div>
            </div>
            <span className="text-[9px] bg-cyan-950 text-cyan-400 border border-cyan-800/80 px-1 py-0.2 rounded font-mono">
              Switch
            </span>
          </button>

          {/* Notification Bell */}
          <button
            onClick={onOpenNotifications}
            className="relative p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-900 transition-colors"
            title="Notifications Engine"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-cyan-500 text-slate-950 font-bold text-[9px] flex items-center justify-center font-mono">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Theme Toggle */}
          <button
            onClick={onToggleTheme}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-900 transition-colors"
            title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Primary View Toggle CTA */}
          {isPublicSite ? (
            <button
              onClick={() => onSelectView('county')}
              className="px-4 py-2 text-xs font-semibold text-slate-950 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-lg hover:from-cyan-300 hover:to-blue-400 transition-all shadow-md shadow-cyan-500/20 whitespace-nowrap shrink-0 flex items-center gap-1.5"
            >
              <Layers className="w-3.5 h-3.5" />
              Launch Console
            </button>
          ) : (
            <button
              onClick={() => onSelectView('website')}
              className="px-3.5 py-1.5 text-xs font-semibold text-slate-300 hover:text-white bg-slate-900 hover:bg-slate-800 border border-slate-700 rounded-lg transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Public Portal
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
