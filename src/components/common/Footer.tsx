import React from 'react';
import { GovPulseLogo } from './GovPulseLogo';
import { ShieldCheck, MapPin, Building2, Phone, Mail, Award, Lock } from 'lucide-react';

interface FooterProps {
  onSelectView: (view: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectView }) => {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 text-slate-400 text-xs">
      {/* Permanent Disclaimer Box */}
      <div className="border-b border-slate-800/80 bg-slate-900/60 py-4 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <div className="flex items-center gap-2 text-amber-400">
            <Lock className="w-4 h-4 shrink-0" />
            <span className="font-semibold text-xs tracking-wide">LEGAL & INSTITUTIONAL NOTICE</span>
          </div>
          <p className="text-[11px] text-slate-400 max-w-4xl">
            GOVPULSE KENYA is an independently proposed enterprise technology platform for demonstration and institutional evaluation.
            It is not an official Government of Kenya agency, ministry, or endorsed state corporation. All data marked with demonstration flags is fictional.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          {/* Brand Column */}
          <div className="md:col-span-2 space-y-4">
            <GovPulseLogo size="md" showTagline={true} />
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              The unified digital operating system for government operations, public asset lifecycle monitoring, infrastructure telemetry, and citizen accountability across National Ministries and all 47 County Governments.
            </p>
            <div className="flex items-center gap-4 text-[11px] text-slate-500 pt-2">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-cyan-400" />
                Kenya Data Protection Act 2019
              </span>
              <span>·</span>
              <span className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-emerald-400" />
                47 Counties Architecture
              </span>
            </div>
          </div>

          {/* Column 2: Platform Modules */}
          <div className="space-y-3">
            <div className="text-xs font-bold text-white uppercase tracking-wider">Operations Suite</div>
            <ul className="space-y-2 text-slate-400 text-xs">
              <li>
                <button onClick={() => onSelectView('county')} className="hover:text-cyan-400 transition-colors">
                  County Command Centre
                </button>
              </li>
              <li>
                <button onClick={() => onSelectView('national')} className="hover:text-cyan-400 transition-colors">
                  National Oversight Portal
                </button>
              </li>
              <li>
                <button onClick={() => onSelectView('assets')} className="hover:text-cyan-400 transition-colors">
                  Public Asset Registry
                </button>
              </li>
              <li>
                <button onClick={() => onSelectView('maintenance')} className="hover:text-cyan-400 transition-colors">
                  Work Order Dispatch
                </button>
              </li>
              <li>
                <button onClick={() => onSelectView('inspections')} className="hover:text-cyan-400 transition-colors">
                  Field Inspection Console
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Intelligence & Public */}
          <div className="space-y-3">
            <div className="text-xs font-bold text-white uppercase tracking-wider">Public & Intelligence</div>
            <ul className="space-y-2 text-slate-400 text-xs">
              <li>
                <button onClick={() => onSelectView('citizen')} className="hover:text-cyan-400 transition-colors">
                  Citizen Reporting Portal
                </button>
              </li>
              <li>
                <button onClick={() => onSelectView('maps')} className="hover:text-cyan-400 transition-colors">
                  GIS Geospatial Map
                </button>
              </li>
              <li>
                <button onClick={() => onSelectView('finance')} className="hover:text-cyan-400 transition-colors">
                  Fiscal Expenditure Tracking
                </button>
              </li>
              <li>
                <button onClick={() => onSelectView('reports')} className="hover:text-cyan-400 transition-colors">
                  Statutory & Audit Reports
                </button>
              </li>
              <li>
                <button onClick={() => onSelectView('admin')} className="hover:text-cyan-400 transition-colors">
                  Governance & Security Logs
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Demonstration Contacts */}
          <div className="space-y-3">
            <div className="text-xs font-bold text-white uppercase tracking-wider">Demonstration Inquiries</div>
            <p className="text-[11px] text-slate-400">
              For technical pilot demonstrations and institutional sandbox access:
            </p>
            <div className="space-y-2 text-xs">
              <div className="flex items-center gap-2 text-slate-300">
                <Mail className="w-3.5 h-3.5 text-cyan-400" />
                <span>pilot@govpulse.co.ke</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <Phone className="w-3.5 h-3.5 text-cyan-400" />
                <span>+254 (0) 20 790 0000</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <Building2 className="w-3.5 h-3.5 text-cyan-400" />
                <span>Nairobi & Nakuru Innovation Nodes</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <div>
            © 2026 GOVPULSE KENYA Enterprise Systems. Architecture built for 47 County Governments.
          </div>
          <div className="flex items-center gap-4">
            <span className="text-slate-400">ISO/IEC 27001 Prepared Architecture</span>
            <span>·</span>
            <span className="text-slate-400">ODPC Privacy Aligned</span>
            <span>·</span>
            <span className="text-slate-400">v2.4-Production Spec</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
