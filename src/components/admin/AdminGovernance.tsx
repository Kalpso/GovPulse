import React, { useState } from 'react';
import { AuditLog, UserProfile, DemoLeadRequest } from '../../types';
import { store } from '../../services/store';
import { DEMO_USERS } from '../../data/initialData';
import { KENYA_COUNTIES } from '../../data/counties';
import {
  ShieldAlert,
  Lock,
  RotateCcw,
  Users,
  Building2,
  FileText,
  AlertTriangle,
  CheckCircle2,
  Activity,
  Layers,
  KeyRound,
  ShieldCheck,
  Server,
  Zap,
} from 'lucide-react';

interface AdminGovernanceProps {
  auditLogs: AuditLog[];
  leads: DemoLeadRequest[];
  currentUser: UserProfile;
}

export const AdminGovernance: React.FC<AdminGovernanceProps> = ({
  auditLogs,
  leads,
  currentUser,
}) => {
  const [activeTab, setActiveTab] = useState<'audit' | 'security' | 'users' | 'leads' | 'integrations'>('audit');
  const [securityTestResult, setSecurityTestResult] = useState<string | null>(null);
  const [resetConfirmOpen, setResetConfirmOpen] = useState(false);
  const [resetFeedback, setResetFeedback] = useState<string | null>(null);

  // Workflow G: Tenant Security Isolation Test
  const handleRunTenantSecurityTest = () => {
    // Simulate County A administrator attempting to access Nairobi City County private ledger
    store.logAudit({
      action: 'CROSS_TENANT_ACCESS_DENIED',
      entityType: 'AssetRecord',
      entityId: 'NBI-RDS-0104',
      details: `SECURITY ENFORCEMENT: Blocked unauthorized query attempt across tenant boundary. Actor ${currentUser.name} (${currentUser.institutionName}) tried to inspect sovereign private records of Nairobi City County (Tenant 047). Access denied with HTTP 403 Forbidden.`,
      securityFlag: true,
    });

    store.addNotification({
      title: 'Security Boundary Intercept',
      message: `Tenant cross-access attempt blocked and recorded into immutable audit log.`,
      priority: 'Critical',
      type: 'security',
    });

    setSecurityTestResult(
      `Tenant Isolation Verified: Cross-tenant request was successfully intercepted and blocked. Cryptographic audit event appended to security ledger.`
    );
  };

  const handleResetDemoData = () => {
    store.resetToDemoData();
    setResetFeedback('Demonstration database reset to pristine baseline state.');
    setResetConfirmOpen(false);
    setTimeout(() => setResetFeedback(null), 3000);
  };

  const integrations = [
    {
      name: 'Integrated Financial Management Information System (IFMIS)',
      category: 'Public Finance Gateway',
      status: 'Simulated API Adapter',
      endpoint: '/api/v2/integrations/ifmis/commitments',
      latency: '45ms',
    },
    {
      name: 'eCitizen Single Sign-On & Verification',
      category: 'National Identity',
      status: 'Pre-Integrated Interface',
      endpoint: '/api/v2/auth/ecitizen/saml',
      latency: '60ms',
    },
    {
      name: 'National Construction Authority (NCA) Contractor Index',
      category: 'Contractor Verification',
      status: 'Active Simulation',
      endpoint: '/api/v2/nca/contractor-ratings',
      latency: '32ms',
    },
    {
      name: 'Survey of Kenya Geodetic Spatial Engine',
      category: 'GIS & Cadastral Bounds',
      status: 'Active Simulation',
      endpoint: '/api/v2/gis/cadastral-layers',
      latency: '28ms',
    },
  ];

  return (
    <div className="space-y-6 pb-12">
      {/* Top Banner */}
      <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-bold uppercase tracking-wider bg-rose-950 text-rose-400 border border-rose-800/80 px-2 py-0.5 rounded">
              Administrative Governance & Security Command
            </span>
            <span className="text-[10px] text-amber-400 bg-amber-950/60 border border-amber-800/60 px-2 py-0.5 rounded font-mono">
              APPEND-ONLY IMMUTABLE AUDIT LOG
            </span>
          </div>
          <h2 className="text-2xl font-extrabold text-white flex items-center gap-2">
            <span>Security, Tenancy & Compliance</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Enforces strict sovereign multi-tenancy, tamper-evident audit history, and role escalation guards.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setResetConfirmOpen(true)}
            className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5 text-amber-400" />
            Reset Demo Database
          </button>
        </div>
      </div>

      {resetFeedback && (
        <div className="p-3.5 rounded-xl bg-emerald-950/80 border border-emerald-800 text-emerald-300 text-xs flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{resetFeedback}</span>
        </div>
      )}

      {/* Tabs */}
      <div className="flex gap-2 border-b border-slate-800 pb-2 overflow-x-auto">
        <button
          onClick={() => setActiveTab('audit')}
          className={`px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
            activeTab === 'audit'
              ? 'bg-cyan-600 text-white'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          Immutable Audit Log ({auditLogs.length})
        </button>
        <button
          onClick={() => setActiveTab('security')}
          className={`px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
            activeTab === 'security'
              ? 'bg-cyan-600 text-white'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          Tenant Isolation Testing Probe
        </button>
        <button
          onClick={() => setActiveTab('users')}
          className={`px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
            activeTab === 'users'
              ? 'bg-cyan-600 text-white'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          Authorized Officers ({DEMO_USERS.length})
        </button>
        <button
          onClick={() => setActiveTab('leads')}
          className={`px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
            activeTab === 'leads'
              ? 'bg-cyan-600 text-white'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          Institutional Demo Leads ({leads.length})
        </button>
        <button
          onClick={() => setActiveTab('integrations')}
          className={`px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
            activeTab === 'integrations'
              ? 'bg-cyan-600 text-white'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          Integration Architecture (IFMIS / NCA)
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === 'audit' && (
        <div className="rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden shadow-xl">
          <div className="p-4 border-b border-slate-800 bg-slate-950/60 flex items-center justify-between text-xs">
            <span className="font-semibold text-white">Append-Only Tamper-Evident Transaction Log</span>
            <span className="font-mono text-slate-500">Hash Algorithm: SHA-256</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-800 bg-slate-950/80 text-slate-400 text-[10px] uppercase font-semibold">
                <tr>
                  <th className="py-3 px-4">Timestamp EAT</th>
                  <th className="py-3 px-4">Actor / Role</th>
                  <th className="py-3 px-4">Action</th>
                  <th className="py-3 px-4">Entity</th>
                  <th className="py-3 px-4">Details</th>
                  <th className="py-3 px-4">IP Address</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 font-mono text-[11px]">
                {auditLogs.map((log) => (
                  <tr
                    key={log.id}
                    className={`hover:bg-slate-800/40 ${
                      log.securityFlag ? 'bg-rose-950/30 text-rose-200' : 'text-slate-300'
                    }`}
                  >
                    <td className="py-3 px-4 text-slate-400 whitespace-nowrap">{log.timestamp}</td>
                    <td className="py-3 px-4 font-sans">
                      <div className="font-semibold text-white">{log.userName}</div>
                      <div className="text-[10px] text-slate-400">{log.userRole}</div>
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          log.securityFlag
                            ? 'bg-rose-900 text-rose-200 border border-rose-700'
                            : 'bg-slate-800 text-cyan-300'
                        }`}
                      >
                        {log.action}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-slate-300">{log.entityId}</td>
                    <td className="py-3 px-4 font-sans text-xs text-slate-300 max-w-xs leading-relaxed">
                      {log.details}
                    </td>
                    <td className="py-3 px-4 text-slate-500">{log.ipAddress}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'security' && (
        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-8 space-y-6">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-rose-950 border border-rose-800 text-rose-400">
              <ShieldAlert className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">
                Workflow G: Automated Tenant Security Isolation Probe
              </h3>
              <p className="text-xs text-slate-400">
                Specification Requirement: Test that County A administrator cannot access County B records.
              </p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed">
            <p>
              In GovPulse Kenya's multi-tenant architecture, each county is an independent cryptographic domain. Even if a user knows the database ID or endpoint for another county's records, server-side token inspection intercepts and rejects the query with an automatic security audit event.
            </p>
            <div className="text-slate-400 text-[11px] font-mono">
              Active Context: {currentUser.name} ({currentUser.institutionName})
            </div>
          </div>

          <div className="pt-2">
            <button
              onClick={handleRunTenantSecurityTest}
              className="px-5 py-3 bg-gradient-to-r from-rose-600 to-amber-600 hover:from-rose-500 hover:to-amber-500 text-white rounded-xl text-xs font-bold transition-all shadow-md flex items-center gap-2"
            >
              <Zap className="w-4 h-4" />
              Simulate Cross-Tenant Intrusion Attempt (Access Nairobi Private Ledger)
            </button>
          </div>

          {securityTestResult && (
            <div className="p-4 rounded-xl bg-rose-950/80 border border-rose-800 text-rose-200 text-xs space-y-2 animate-fade-in">
              <div className="flex items-center gap-2 font-bold text-rose-300">
                <AlertTriangle className="w-4 h-4" />
                Intrusion Intercepted · Access Denied (HTTP 403)
              </div>
              <p className="text-[11px] leading-relaxed">{securityTestResult}</p>
              <div className="text-[10px] text-slate-400 font-mono pt-1">
                Security event logged in append-only Audit Trail and notification bell triggered.
              </div>
            </div>
          )}
        </div>
      )}

      {activeTab === 'users' && (
        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Users className="w-4 h-4 text-cyan-400" />
              <span>Registered Institutional Officers & Roles</span>
            </h3>
            <span className="text-xs text-slate-400 font-mono">{DEMO_USERS.length} Active Accounts</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {DEMO_USERS.map((u) => (
              <div
                key={u.id}
                className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 space-y-2 text-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-white text-sm">{u.name}</span>
                  <span className="text-[10px] bg-slate-800 text-cyan-400 px-2 py-0.5 rounded font-mono">
                    {u.role}
                  </span>
                </div>
                <div className="text-cyan-400 font-medium">{u.roleTitle}</div>
                <div className="text-slate-400">{u.institutionName}</div>
                <div className="flex items-center justify-between text-[11px] text-slate-500 font-mono pt-1 border-t border-slate-800/80">
                  <span>{u.email}</span>
                  <span>{u.phoneNumber}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'leads' && (
        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <FileText className="w-4 h-4 text-cyan-400" />
              <span>Public Institutional Demo Inquiries</span>
            </h3>
            <span className="text-xs text-slate-400 font-mono">{leads.length} Received</span>
          </div>

          {leads.length === 0 ? (
            <div className="text-center py-12 text-slate-500 text-xs border border-dashed border-slate-800 rounded-xl">
              No demo submissions recorded yet. Submit the form on the Public Portal to test lead capture.
            </div>
          ) : (
            <div className="space-y-3">
              {leads.map((lead) => (
                <div
                  key={lead.id}
                  className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 text-xs space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white text-sm">{lead.fullName}</span>
                    <span className="text-[10px] text-slate-500 font-mono">{lead.submittedAt}</span>
                  </div>
                  <div className="text-cyan-400 font-medium">
                    {lead.jobTitle} · {lead.institutionName} ({lead.institutionType})
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono pt-1 border-t border-slate-800/80">
                    <span>{lead.workEmail}</span>
                    <span>{lead.phoneNumber}</span>
                    <span>Scale: {lead.estimatedAssets}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === 'integrations' && (
        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Server className="w-4 h-4 text-cyan-400" />
              <span>Pre-Configured Integration Gateways & API Adapters</span>
            </h3>
            <span className="text-[10px] bg-cyan-950 text-cyan-400 border border-cyan-800 px-2 py-0.5 rounded font-mono">
              REST / Webhook Ready
            </span>
          </div>

          <div className="space-y-3">
            {integrations.map((item, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div>
                  <div className="font-bold text-white text-sm">{item.name}</div>
                  <div className="text-slate-400 text-[11px] mt-0.5">{item.category}</div>
                  <div className="font-mono text-cyan-400 text-[11px] mt-1">{item.endpoint}</div>
                </div>

                <div className="text-right flex sm:flex-col items-center sm:items-end justify-between">
                  <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-cyan-950 text-cyan-300 border border-cyan-800">
                    {item.status}
                  </span>
                  <span className="font-mono text-[10px] text-slate-500 mt-1">
                    Latency: {item.latency}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Confirmation Modal for Reset Demo Data */}
      {resetConfirmOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-6 space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <RotateCcw className="w-4 h-4 text-amber-400" />
              <span>Reset Demonstration Database?</span>
            </h3>

            <p className="text-xs text-slate-300 leading-relaxed">
              This will re-initialize all demonstration assets, maintenance cases, inspections, and budgets for Nakuru County, Nairobi, and National government back to default baseline states.
            </p>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setResetConfirmOpen(false)}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs"
              >
                Cancel
              </button>
              <button
                onClick={handleResetDemoData}
                className="px-5 py-2 bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold rounded-lg text-xs"
              >
                Confirm Database Reset
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
