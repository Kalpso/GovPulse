import React, { useState } from 'react';
import { UserProfile } from '../../types';
import { DEMO_USERS } from '../../data/initialData';
import { store } from '../../services/store';
import { X, CheckCircle2, Shield, User, KeyRound, Sparkles, Building2, MapPin } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: UserProfile;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, currentUser }) => {
  const [activeTab, setActiveTab] = useState<'personas' | 'login' | 'invite'>('personas');
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteName, setInviteName] = useState('');
  const [inviteRole, setInviteRole] = useState('field_inspector');
  const [notificationMsg, setNotificationMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSelectPersona = (user: UserProfile) => {
    store.setCurrentUser(user);
    setNotificationMsg(`Switched to ${user.name} (${user.roleTitle})`);
    setTimeout(() => {
      setNotificationMsg(null);
      onClose();
    }, 600);
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const found = DEMO_USERS.find((u) => u.email.toLowerCase() === emailInput.toLowerCase());
    if (found) {
      store.setCurrentUser(found);
      setNotificationMsg(`Authenticated successfully as ${found.name}`);
      setTimeout(() => {
        setNotificationMsg(null);
        onClose();
      }, 700);
    } else {
      setNotificationMsg('Unknown institutional account. Select a registered persona.');
    }
  };

  const handleInviteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteEmail || !inviteName) return;
    setNotificationMsg(`Invitation dispatch simulation sent to ${inviteEmail}`);
    store.logAudit({
      action: 'USER_INVITATION_DISPATCHED',
      entityType: 'UserProfile',
      entityId: inviteEmail,
      details: `Invited new officer ${inviteName} with role ${inviteRole}.`,
    });
    setTimeout(() => {
      setNotificationMsg(null);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-6 border-b border-slate-800 flex items-center justify-between bg-slate-950/70">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-cyan-950/80 border border-cyan-800/80 text-cyan-400">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Institutional Identity & Role Switcher</h3>
              <p className="text-xs text-slate-400">
                Multi-Tenant Access Control & Permission Verification
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab selection */}
        <div className="px-6 pt-3 flex gap-2 border-b border-slate-800 bg-slate-950/30">
          <button
            onClick={() => setActiveTab('personas')}
            className={`pb-3 text-xs font-semibold uppercase tracking-wider transition-colors border-b-2 ${
              activeTab === 'personas'
                ? 'border-cyan-400 text-cyan-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Switch Demo Persona ({DEMO_USERS.length})
          </button>
          <button
            onClick={() => setActiveTab('login')}
            className={`pb-3 text-xs font-semibold uppercase tracking-wider transition-colors border-b-2 ${
              activeTab === 'login'
                ? 'border-cyan-400 text-cyan-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Credential Sign-In
          </button>
          <button
            onClick={() => setActiveTab('invite')}
            className={`pb-3 text-xs font-semibold uppercase tracking-wider transition-colors border-b-2 ${
              activeTab === 'invite'
                ? 'border-cyan-400 text-cyan-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Officer Invitation
          </button>
        </div>

        {/* Notification feedback */}
        {notificationMsg && (
          <div className="mx-6 mt-4 p-3 rounded-lg bg-cyan-950/80 border border-cyan-700/80 text-cyan-300 text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
            <span>{notificationMsg}</span>
          </div>
        )}

        {/* Content body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-4">
          {activeTab === 'personas' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {DEMO_USERS.map((user) => {
                const isSelected = user.id === currentUser.id;
                return (
                  <button
                    key={user.id}
                    onClick={() => handleSelectPersona(user)}
                    className={`p-4 rounded-xl text-left border transition-all flex flex-col justify-between ${
                      isSelected
                        ? 'bg-cyan-950/50 border-cyan-500 shadow-md shadow-cyan-500/10'
                        : 'bg-slate-800/60 border-slate-700/70 hover:bg-slate-800 hover:border-slate-600'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-bold text-sm text-white flex items-center gap-1.5">
                          {user.name}
                          {isSelected && (
                            <span className="text-[10px] bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 px-1.5 py-0.2 rounded font-mono">
                              Active
                            </span>
                          )}
                        </span>
                      </div>
                      <p className="text-xs text-cyan-400 font-medium mb-1.5">{user.roleTitle}</p>
                      <div className="flex items-center gap-2 text-[11px] text-slate-400 mb-2">
                        <Building2 className="w-3.5 h-3.5 text-slate-500" />
                        <span className="truncate">{user.institutionName}</span>
                      </div>
                    </div>
                    <div className="pt-2 border-t border-slate-700/50 flex items-center justify-between text-[11px] text-slate-400">
                      <span className="font-mono text-slate-500">{user.email}</span>
                      {user.countyName && (
                        <span className="flex items-center gap-1 text-slate-300">
                          <MapPin className="w-3 h-3 text-cyan-400" />
                          {user.countyName}
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {activeTab === 'login' && (
            <form onSubmit={handleLoginSubmit} className="space-y-4 max-w-md mx-auto py-2">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Institutional Email Address
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                  <input
                    type="email"
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="e.g. grace.wambui@nakuru.go.ke"
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg pl-9 pr-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Passphrase / GovPulse Key
                </label>
                <div className="relative">
                  <KeyRound className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                  <input
                    type="password"
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg pl-9 pr-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                    required
                  />
                </div>
              </div>

              <div className="p-3 rounded-lg bg-slate-950/60 border border-slate-800 text-[11px] text-slate-400">
                Tip: Enter any email from the Demo Personas list (e.g.{' '}
                <span className="text-cyan-400">grace.wambui@nakuru.go.ke</span>) or click "Switch Demo
                Persona" for 1-click authorization.
              </div>

              <button
                type="submit"
                className="w-full py-2.5 px-4 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg text-sm font-semibold transition-colors flex items-center justify-center gap-2"
              >
                Authenticate Session
              </button>
            </form>
          )}

          {activeTab === 'invite' && (
            <form onSubmit={handleInviteSubmit} className="space-y-4 max-w-md mx-auto py-2">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Officer Full Name</label>
                <input
                  type="text"
                  value={inviteName}
                  onChange={(e) => setInviteName(e.target.value)}
                  placeholder="e.g. Eng. Kevin Mutua"
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-cyan-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Official Email</label>
                <input
                  type="email"
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  placeholder="e.g. k.mutua@nakuru.go.ke"
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-cyan-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Authorized Role</label>
                <select
                  value={inviteRole}
                  onChange={(e) => setInviteRole(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-cyan-500"
                >
                  <option value="field_inspector">Field Inspector</option>
                  <option value="department_head">Department Head</option>
                  <option value="asset_manager">Asset Manager</option>
                  <option value="finance_officer">Finance & Expenditure Officer</option>
                  <option value="maintenance_technician">Maintenance Technician</option>
                  <option value="contractor">Registered Contractor</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 px-4 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white rounded-lg text-sm font-semibold transition-all flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4" /> Issue Cryptographic Invitation
              </button>
            </form>
          )}
        </div>

        {/* Footer info */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 text-[11px] text-slate-500 flex items-center justify-between">
          <span>Active Context: {currentUser.institutionName}</span>
          <span className="font-mono">Role: {currentUser.role}</span>
        </div>
      </div>
    </div>
  );
};
