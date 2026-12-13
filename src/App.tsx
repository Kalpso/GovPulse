import React, { useState, useEffect } from 'react';
import { store } from './services/store';
import { Header } from './components/common/Header';
import { Footer } from './components/common/Footer';
import { PublicWebsite } from './components/website/PublicWebsite';
import { CountyDashboard } from './components/county/CountyDashboard';
import { NationalDashboard } from './components/national/NationalDashboard';
import { AssetManagement } from './components/assets/AssetManagement';
import { MaintenanceManagement } from './components/maintenance/MaintenanceManagement';
import { FieldInspectionConsole } from './components/inspections/FieldInspectionConsole';
import { ContractorManagement } from './components/contractors/ContractorManagement';
import { FinancialIntelligence } from './components/finance/FinancialIntelligence';
import { GeospatialMap } from './components/maps/GeospatialMap';
import { CitizenPortal } from './components/citizen/CitizenPortal';
import { ReportingEngine } from './components/reports/ReportingEngine';
import { AdminGovernance } from './components/admin/AdminGovernance';
import { NotificationDrawer } from './components/common/NotificationDrawer';
import { AuthModal } from './components/auth/AuthModal';
import { AssetDetailModal } from './components/assets/AssetDetailModal';
import { AssetRecord } from './types';

export default function App() {
  // Sync state with store
  const [activeView, setActiveView] = useState(store.getActiveView());
  const [currentUser, setCurrentUser] = useState(store.getCurrentUser());
  const [selectedCountyCode, setSelectedCountyCode] = useState(store.getSelectedCountyCode());
  const [assets, setAssets] = useState(store.getAssets());
  const [maintenance, setMaintenance] = useState(store.getMaintenanceRequests());
  const [inspections, setInspections] = useState(store.getInspections());
  const [contractors, setContractors] = useState(store.getContractors());
  const [budgets, setBudgets] = useState(store.getBudgets());
  const [citizenReports, setCitizenReports] = useState(store.getCitizenReports());
  const [auditLogs, setAuditLogs] = useState(store.getAuditLogs());
  const [notifications, setNotifications] = useState(store.getNotifications());
  const [leads, setLeads] = useState(store.getLeads());
  const [isDarkMode, setIsDarkMode] = useState(store.getIsDarkMode());

  // Modal states
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [modalAsset, setModalAsset] = useState<AssetRecord | null>(null);
  const [isAssetDetailOpen, setIsAssetDetailOpen] = useState(false);

  useEffect(() => {
    const unsubscribe = store.subscribe(() => {
      setActiveView(store.getActiveView());
      setCurrentUser(store.getCurrentUser());
      setSelectedCountyCode(store.getSelectedCountyCode());
      setAssets(store.getAssets());
      setMaintenance(store.getMaintenanceRequests());
      setInspections(store.getInspections());
      setContractors(store.getContractors());
      setBudgets(store.getBudgets());
      setCitizenReports(store.getCitizenReports());
      setAuditLogs(store.getAuditLogs());
      setNotifications(store.getNotifications());
      setLeads(store.getLeads());
      setIsDarkMode(store.getIsDarkMode());
    });
    return unsubscribe;
  }, []);

  const handleSelectView = (view: string) => {
    store.setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectCounty = (code: string) => {
    store.setSelectedCountyCode(code);
  };

  const handleOpenAssetDetail = (asset: AssetRecord) => {
    setModalAsset(asset);
    setIsAssetDetailOpen(true);
  };

  const currentCounty = store.getSelectedCounty();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* 3-Zone Header Contract */}
      <Header
        activeView={activeView}
        onSelectView={handleSelectView}
        currentUser={currentUser}
        selectedCountyCode={selectedCountyCode}
        onSelectCounty={handleSelectCounty}
        isDarkMode={isDarkMode}
        onToggleTheme={() => store.toggleDarkMode()}
        notifications={notifications}
        onOpenNotifications={() => setIsNotificationsOpen(true)}
        onOpenAuth={() => setIsAuthOpen(true)}
      />

      {/* Main Content Viewport */}
      <main className="flex-1">
        {activeView === 'website' ? (
          <PublicWebsite
            onSelectView={handleSelectView}
            onOpenAuth={() => setIsAuthOpen(true)}
          />
        ) : (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-6">
            {activeView === 'county' && (
              <CountyDashboard
                county={currentCounty}
                assets={assets}
                maintenance={maintenance}
                inspections={inspections}
                contractors={contractors}
                budgets={budgets}
                onSelectView={handleSelectView}
                onSelectCounty={handleSelectCounty}
                onOpenNewAssetModal={() => handleSelectView('assets')}
                onOpenNewMaintenanceModal={() => handleSelectView('maintenance')}
              />
            )}

            {activeView === 'national' && (
              <NationalDashboard
                assets={assets}
                maintenance={maintenance}
                inspections={inspections}
                onSelectView={handleSelectView}
                onSelectCounty={handleSelectCounty}
              />
            )}

            {activeView === 'assets' && (
              <AssetManagement
                assets={assets}
                maintenance={maintenance}
                inspections={inspections}
                selectedCountyCode={selectedCountyCode}
                onOpenNewMaintenance={(asset) => {
                  handleSelectView('maintenance');
                }}
              />
            )}

            {activeView === 'maintenance' && (
              <MaintenanceManagement
                maintenance={maintenance}
                contractors={contractors}
                assets={assets}
                selectedCountyCode={selectedCountyCode}
              />
            )}

            {activeView === 'inspections' && (
              <FieldInspectionConsole
                inspections={inspections}
                assets={assets}
                selectedCountyCode={selectedCountyCode}
              />
            )}

            {activeView === 'contractors' && (
              <ContractorManagement
                contractors={contractors}
                selectedCountyCode={selectedCountyCode}
              />
            )}

            {activeView === 'finance' && (
              <FinancialIntelligence
                budgets={budgets}
                maintenance={maintenance}
                assets={assets}
                selectedCountyCode={selectedCountyCode}
              />
            )}

            {activeView === 'maps' && (
              <GeospatialMap
                assets={assets}
                maintenance={maintenance}
                selectedCountyCode={selectedCountyCode}
                onSelectCounty={handleSelectCounty}
                onOpenAssetDetail={handleOpenAssetDetail}
              />
            )}

            {activeView === 'citizen' && (
              <CitizenPortal
                reports={citizenReports}
                selectedCountyCode={selectedCountyCode}
              />
            )}

            {activeView === 'reports' && (
              <ReportingEngine
                assets={assets}
                maintenance={maintenance}
                inspections={inspections}
                contractors={contractors}
                budgets={budgets}
                selectedCountyCode={selectedCountyCode}
              />
            )}

            {activeView === 'admin' && (
              <AdminGovernance
                auditLogs={auditLogs}
                leads={leads}
                currentUser={currentUser}
              />
            )}
          </div>
        )}
      </main>

      {/* Institutional Footer */}
      <Footer onSelectView={handleSelectView} />

      {/* Global Modals & Drawers */}
      <NotificationDrawer
        isOpen={isNotificationsOpen}
        onClose={() => setIsNotificationsOpen(false)}
        notifications={notifications}
        onMarkAllRead={() => store.markAllNotificationsRead()}
      />

      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        currentUser={currentUser}
      />

      <AssetDetailModal
        asset={modalAsset}
        isOpen={isAssetDetailOpen}
        onClose={() => setIsAssetDetailOpen(false)}
        maintenanceList={maintenance}
        inspectionsList={inspections}
        onOpenNewMaintenance={() => {
          setIsAssetDetailOpen(false);
          handleSelectView('maintenance');
        }}
      />
    </div>
  );
}
