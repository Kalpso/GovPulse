import {
  AssetRecord,
  MaintenanceRequest,
  FieldInspection,
  Contractor,
  DepartmentBudget,
  CitizenReport,
  AuditLog,
  AppNotification,
  DemoLeadRequest,
  UserProfile,
  MaintenanceStatus,
  AssetCondition,
} from '../types';
import {
  INITIAL_ASSETS,
  INITIAL_MAINTENANCE,
  INITIAL_INSPECTIONS,
  INITIAL_CONTRACTORS,
  INITIAL_BUDGETS,
  INITIAL_CITIZEN_REPORTS,
  INITIAL_AUDIT_LOGS,
  INITIAL_NOTIFICATIONS,
  DEMO_USERS,
} from '../data/initialData';
import { KENYA_COUNTIES } from '../data/counties';

const STORAGE_KEY_PREFIX = 'govpulse_kenya_';

function loadFromStorage<T>(key: string, defaultValue: T): T {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_PREFIX + key);
    if (!raw) return defaultValue;
    return JSON.parse(raw);
  } catch (e) {
    console.warn(`Failed to read ${key} from localStorage`, e);
    return defaultValue;
  }
}

function saveToStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(STORAGE_KEY_PREFIX + key, JSON.stringify(value));
  } catch (e) {
    console.warn(`Failed to save ${key} to localStorage`, e);
  }
}

class GovPulseStore {
  private assets: AssetRecord[];
  private maintenance: MaintenanceRequest[];
  private inspections: FieldInspection[];
  private contractors: Contractor[];
  private budgets: DepartmentBudget[];
  private citizenReports: CitizenReport[];
  private auditLogs: AuditLog[];
  private notifications: AppNotification[];
  private leads: DemoLeadRequest[];
  private currentUser: UserProfile;
  private selectedCountyCode: string; // e.g. "032" for Nakuru
  private activeView: string;
  private isDarkMode: boolean;
  private listeners: Set<() => void> = new Set();

  constructor() {
    this.assets = loadFromStorage('assets', INITIAL_ASSETS);
    this.maintenance = loadFromStorage('maintenance', INITIAL_MAINTENANCE);
    this.inspections = loadFromStorage('inspections', INITIAL_INSPECTIONS);
    this.contractors = loadFromStorage('contractors', INITIAL_CONTRACTORS);
    this.budgets = loadFromStorage('budgets', INITIAL_BUDGETS);
    this.citizenReports = loadFromStorage('citizen_reports', INITIAL_CITIZEN_REPORTS);
    this.auditLogs = loadFromStorage('audit_logs', INITIAL_AUDIT_LOGS);
    this.notifications = loadFromStorage('notifications', INITIAL_NOTIFICATIONS);
    this.leads = loadFromStorage('leads', []);
    this.currentUser = loadFromStorage('current_user', DEMO_USERS[0]); // Default: Grace Wambui (Nakuru County Admin)
    this.selectedCountyCode = loadFromStorage('selected_county', '032'); // Nakuru
    this.activeView = loadFromStorage('active_view', 'website'); // website | county | national | assets | maintenance | inspections | contractors | finance | maps | citizen | reports | admin
    this.isDarkMode = true;
  }

  public subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private notify() {
    this.listeners.forEach((listener) => listener());
  }

  // State Getters
  public getAssets() {
    return this.assets;
  }

  public getMaintenanceRequests() {
    return this.maintenance;
  }

  public getInspections() {
    return this.inspections;
  }

  public getContractors() {
    return this.contractors;
  }

  public getBudgets() {
    return this.budgets;
  }

  public getCitizenReports() {
    return this.citizenReports;
  }

  public getAuditLogs() {
    return this.auditLogs;
  }

  public getNotifications() {
    return this.notifications;
  }

  public getLeads() {
    return this.leads;
  }

  public getCurrentUser() {
    return this.currentUser;
  }

  public getSelectedCountyCode() {
    return this.selectedCountyCode;
  }

  public getSelectedCounty() {
    return KENYA_COUNTIES.find((c) => c.code === this.selectedCountyCode) || KENYA_COUNTIES[31];
  }

  public getActiveView() {
    return this.activeView;
  }

  public getIsDarkMode() {
    return this.isDarkMode;
  }

  // Mutators
  public setActiveView(view: string) {
    this.activeView = view;
    saveToStorage('active_view', view);
    this.notify();
  }

  public setSelectedCountyCode(code: string) {
    this.selectedCountyCode = code;
    saveToStorage('selected_county', code);
    this.logAudit({
      action: 'SWITCH_COUNTY_CONTEXT',
      entityType: 'CountyContext',
      entityId: code,
      details: `Switched operational context to County code ${code}.`,
    });
    this.notify();
  }

  public setCurrentUser(user: UserProfile) {
    this.currentUser = user;
    if (user.countyCode) {
      this.selectedCountyCode = user.countyCode;
      saveToStorage('selected_county', user.countyCode);
    }
    saveToStorage('current_user', user);
    this.logAudit({
      action: 'USER_ROLE_SWITCH',
      entityType: 'UserProfile',
      entityId: user.id,
      details: `Switched active session to persona ${user.name} (${user.roleTitle}).`,
    });
    this.notify();
  }

  public toggleDarkMode() {
    this.isDarkMode = !this.isDarkMode;
    if (this.isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    this.notify();
  }

  // Asset Actions
  public addAsset(assetData: Omit<AssetRecord, 'id' | 'createdAt' | 'updatedAt' | 'inspectionHistoryCount' | 'maintenanceHistoryCount'>) {
    const id = `ast-${Date.now()}`;
    const newAsset: AssetRecord = {
      ...assetData,
      id,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      inspectionHistoryCount: 0,
      maintenanceHistoryCount: 0,
    };
    this.assets = [newAsset, ...this.assets];
    saveToStorage('assets', this.assets);
    this.logAudit({
      action: 'CREATE_PUBLIC_ASSET',
      entityType: 'AssetRecord',
      entityId: newAsset.reference,
      details: `Registered new asset ${newAsset.name} under ${newAsset.countyName} / ${newAsset.departmentName} with valuation KES ${newAsset.estimatedValueKES.toLocaleString()}.`,
    });
    this.addNotification({
      title: 'New Asset Registered',
      message: `${newAsset.name} (${newAsset.reference}) added to registry.`,
      priority: 'Normal',
      type: 'system',
      relatedEntityId: newAsset.id,
    });
    this.notify();
    return newAsset;
  }

  public updateAssetCondition(assetId: string, newCondition: AssetCondition) {
    this.assets = this.assets.map((asset) => {
      if (asset.id === assetId) {
        return {
          ...asset,
          condition: newCondition,
          updatedAt: new Date().toISOString(),
        };
      }
      return asset;
    });
    saveToStorage('assets', this.assets);
    this.logAudit({
      action: 'UPDATE_ASSET_CONDITION',
      entityType: 'AssetRecord',
      entityId: assetId,
      details: `Updated asset condition rating to ${newCondition}.`,
    });
    this.notify();
  }

  public archiveAsset(assetId: string) {
    this.assets = this.assets.map((asset) => {
      if (asset.id === assetId) {
        return {
          ...asset,
          status: 'Decommissioned' as const,
          updatedAt: new Date().toISOString(),
        };
      }
      return asset;
    });
    saveToStorage('assets', this.assets);
    this.logAudit({
      action: 'ARCHIVE_PUBLIC_ASSET',
      entityType: 'AssetRecord',
      entityId: assetId,
      details: `Safely archived asset record ${assetId} without deleting audit trace.`,
    });
    this.notify();
  }

  // Maintenance Actions
  public addMaintenanceRequest(data: Omit<MaintenanceRequest, 'id' | 'createdAt' | 'updatedAt' | 'repeatIssueCount'>) {
    const id = `mr-${Date.now()}`;
    const newRequest: MaintenanceRequest = {
      ...data,
      id,
      repeatIssueCount: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    this.maintenance = [newRequest, ...this.maintenance];
    saveToStorage('maintenance', this.maintenance);
    this.logAudit({
      action: 'REPORT_MAINTENANCE_INCIDENT',
      entityType: 'MaintenanceRequest',
      entityId: newRequest.reference,
      details: `Logged maintenance incident for ${newRequest.assetName} (Severity: ${newRequest.severity}).`,
    });
    this.addNotification({
      title: `Maintenance Case: ${newRequest.reference}`,
      message: `${newRequest.severity} incident reported on ${newRequest.assetName}.`,
      priority: newRequest.severity === 'Critical' ? 'Critical' : 'High',
      type: 'maintenance',
      relatedEntityId: newRequest.id,
    });
    this.notify();
    return newRequest;
  }

  public updateMaintenanceStatus(
    requestId: string,
    status: MaintenanceStatus,
    extraUpdates?: Partial<MaintenanceRequest>
  ) {
    this.maintenance = this.maintenance.map((req) => {
      if (req.id === requestId) {
        return {
          ...req,
          ...extraUpdates,
          status,
          updatedAt: new Date().toISOString(),
        };
      }
      return req;
    });
    saveToStorage('maintenance', this.maintenance);
    this.logAudit({
      action: 'WORKFLOW_STATUS_TRANSITION',
      entityType: 'MaintenanceRequest',
      entityId: requestId,
      details: `Advanced maintenance workflow status to "${status}".`,
    });
    this.notify();
  }

  // Field Inspection
  public addInspection(inspectionData: Omit<FieldInspection, 'id' | 'createdAt'>) {
    const id = `insp-${Date.now()}`;
    const newInsp: FieldInspection = {
      ...inspectionData,
      id,
      createdAt: new Date().toISOString(),
    };
    this.inspections = [newInsp, ...this.inspections];
    saveToStorage('inspections', this.inspections);

    // Also update asset last inspected & condition
    this.assets = this.assets.map((asset) => {
      if (asset.id === newInsp.assetId) {
        return {
          ...asset,
          condition: newInsp.conditionFound,
          lastInspectedAt: newInsp.inspectionDate,
          inspectionHistoryCount: asset.inspectionHistoryCount + 1,
          updatedAt: new Date().toISOString(),
        };
      }
      return asset;
    });
    saveToStorage('assets', this.assets);

    this.logAudit({
      action: 'SUBMIT_FIELD_INSPECTION',
      entityType: 'FieldInspection',
      entityId: newInsp.reference,
      details: `Field Inspector ${newInsp.inspectorName} submitted inspection findings for ${newInsp.assetName}. Condition: ${newInsp.conditionFound}. GPS Verified: ${newInsp.verifiedGps}.`,
    });
    this.notify();
    return newInsp;
  }

  // Citizen Report Actions
  public addCitizenReport(reportData: {
    category: CitizenReport['category'];
    description: string;
    countyCode: string;
    countyName: string;
    subcounty: string;
    physicalLocation: string;
    latitude?: number;
    longitude?: number;
    photoUrl?: string;
    contactPhone?: string;
  }) {
    const countyObj = KENYA_COUNTIES.find((c) => c.code === reportData.countyCode);
    const countyAbbr = (countyObj?.name || 'KEN').substring(0, 3).toUpperCase();
    const token = `GPK-${new Date().getFullYear()}-${countyAbbr}-${Math.floor(1000 + Math.random() * 9000)}`;

    const newReport: CitizenReport = {
      id: `cit-${Date.now()}`,
      referenceToken: token,
      category: reportData.category,
      description: reportData.description,
      countyCode: reportData.countyCode,
      countyName: reportData.countyName,
      subcounty: reportData.subcounty,
      physicalLocation: reportData.physicalLocation,
      latitude: reportData.latitude,
      longitude: reportData.longitude,
      photoUrl: reportData.photoUrl,
      contactPhone: reportData.contactPhone,
      status: 'Submitted',
      dateReported: new Date().toISOString().split('T')[0],
      statusUpdates: [
        {
          timestamp: new Date().toLocaleString('en-KE'),
          stage: 'Report Submitted',
          notes: 'Public infrastructure issue logged with verified reference token.',
        },
      ],
    };

    this.citizenReports = [newReport, ...this.citizenReports];
    saveToStorage('citizen_reports', this.citizenReports);
    this.logAudit({
      action: 'CITIZEN_REPORT_SUBMITTED',
      entityType: 'CitizenReport',
      entityId: token,
      details: `Citizen submitted infrastructure concern (${newReport.category}) at ${newReport.physicalLocation}, ${newReport.countyName}.`,
    });
    this.addNotification({
      title: `Citizen Report: ${token}`,
      message: `New public report: ${newReport.category} in ${newReport.subcounty}.`,
      priority: 'Normal',
      type: 'system',
      relatedEntityId: newReport.id,
    });
    this.notify();
    return newReport;
  }

  public updateCitizenReportStatus(id: string, status: CitizenReport['status'], stageNote: string) {
    this.citizenReports = this.citizenReports.map((report) => {
      if (report.id === id) {
        return {
          ...report,
          status,
          statusUpdates: [
            ...report.statusUpdates,
            {
              timestamp: new Date().toLocaleString('en-KE'),
              stage: status,
              notes: stageNote,
            },
          ],
        };
      }
      return report;
    });
    saveToStorage('citizen_reports', this.citizenReports);
    this.notify();
  }

  // Institutional Lead Form
  public addDemoLead(leadData: Omit<DemoLeadRequest, 'id' | 'submittedAt'>) {
    const newLead: DemoLeadRequest = {
      ...leadData,
      id: `lead-${Date.now()}`,
      submittedAt: new Date().toISOString(),
    };
    this.leads = [newLead, ...this.leads];
    saveToStorage('leads', this.leads);
    this.logAudit({
      action: 'DEMO_REQUEST_SUBMITTED',
      entityType: 'DemoLeadRequest',
      entityId: newLead.id,
      details: `Institutional demo requested by ${newLead.fullName} (${newLead.institutionName}, ${newLead.jobTitle}).`,
    });
    this.notify();
    return newLead;
  }

  // Notifications
  public addNotification(notification: Omit<AppNotification, 'id' | 'timestamp' | 'read'>) {
    const newNotif: AppNotification = {
      ...notification,
      id: `notif-${Date.now()}`,
      timestamp: 'Just now',
      read: false,
    };
    this.notifications = [newNotif, ...this.notifications];
    saveToStorage('notifications', this.notifications);
    this.notify();
  }

  public markAllNotificationsRead() {
    this.notifications = this.notifications.map((n) => ({ ...n, read: true }));
    saveToStorage('notifications', this.notifications);
    this.notify();
  }

  // Audit Logger (Append-only)
  public logAudit(logData: {
    action: string;
    entityType: string;
    entityId: string;
    details: string;
    securityFlag?: boolean;
  }) {
    const newLog: AuditLog = {
      id: `aud-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      userId: this.currentUser.id,
      userName: this.currentUser.name,
      userRole: this.currentUser.roleTitle,
      institutionId: this.currentUser.institutionId,
      tenantName: this.currentUser.institutionName,
      action: logData.action,
      entityType: logData.entityType,
      entityId: logData.entityId,
      details: logData.details,
      ipAddress: '197.232.88.' + (Math.floor(Math.random() * 80) + 10),
      securityFlag: logData.securityFlag,
    };
    this.auditLogs = [newLog, ...this.auditLogs];
    saveToStorage('audit_logs', this.auditLogs);
    this.notify();
  }

  // Reset Demo Data
  public resetToDemoData() {
    this.assets = INITIAL_ASSETS;
    this.maintenance = INITIAL_MAINTENANCE;
    this.inspections = INITIAL_INSPECTIONS;
    this.contractors = INITIAL_CONTRACTORS;
    this.budgets = INITIAL_BUDGETS;
    this.citizenReports = INITIAL_CITIZEN_REPORTS;
    this.auditLogs = INITIAL_AUDIT_LOGS;
    this.notifications = INITIAL_NOTIFICATIONS;
    this.leads = [];
    this.currentUser = DEMO_USERS[0];
    this.selectedCountyCode = '032';

    saveToStorage('assets', this.assets);
    saveToStorage('maintenance', this.maintenance);
    saveToStorage('inspections', this.inspections);
    saveToStorage('contractors', this.contractors);
    saveToStorage('budgets', this.budgets);
    saveToStorage('citizen_reports', this.citizenReports);
    saveToStorage('audit_logs', this.auditLogs);
    saveToStorage('notifications', this.notifications);
    saveToStorage('leads', this.leads);
    saveToStorage('current_user', this.currentUser);
    saveToStorage('selected_county', this.selectedCountyCode);

    this.notify();
  }
}

export const store = new GovPulseStore();
