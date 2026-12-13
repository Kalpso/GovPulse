export type UserRole =
  | 'platform_super_admin'
  | 'national_system_admin'
  | 'national_institutional_admin'
  | 'national_executive_viewer'
  | 'county_admin'
  | 'county_operations_manager'
  | 'department_head'
  | 'asset_manager'
  | 'finance_officer'
  | 'procurement_officer'
  | 'field_inspector'
  | 'maintenance_technician'
  | 'contractor'
  | 'internal_auditor'
  | 'citizen';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  roleTitle: string;
  institutionId: string;
  institutionName: string;
  countyCode?: string; // e.g. "032" for Nakuru
  countyName?: string;
  departmentId?: string;
  departmentName?: string;
  avatarUrl?: string;
  phoneNumber?: string;
  active: boolean;
}

export interface CountyInfo {
  code: string; // e.g. "032"
  name: string; // e.g. "Nakuru"
  capital: string;
  region: string;
  population: number;
  areaKm2: number;
  latitude: number;
  longitude: number;
  participating: boolean;
  subcounties: string[];
}

export type AssetCategory =
  | 'Roads'
  | 'Bridges'
  | 'Hospitals'
  | 'Health centres'
  | 'Schools'
  | 'Public buildings'
  | 'Water infrastructure'
  | 'Sewerage infrastructure'
  | 'Drainage'
  | 'Streetlights'
  | 'Public vehicles'
  | 'Electrical infrastructure'
  | 'Public sanitation'
  | 'Agricultural infrastructure'
  | 'Other public facilities';

export type AssetCondition = 'Good' | 'Fair' | 'Poor' | 'Critical';
export type AssetStatus = 'Operational' | 'Requires Maintenance' | 'Under Repair' | 'Decommissioned';

export interface AssetRecord {
  id: string;
  reference: string; // e.g. "NAK-RDS-0042"
  name: string;
  category: AssetCategory;
  description: string;
  institutionId: string;
  institutionName: string;
  countyCode: string;
  countyName: string;
  departmentName: string;
  subcounty: string;
  ward: string;
  physicalLocation: string;
  latitude: number;
  longitude: number;
  acquisitionDate: string;
  commissioningDate: string;
  estimatedValueKES: number;
  condition: AssetCondition;
  status: AssetStatus;
  responsibleOfficer: string;
  photoUrl?: string;
  documentCount: number;
  inspectionHistoryCount: number;
  maintenanceHistoryCount: number;
  lastInspectedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export type MaintenanceSeverity = 'Critical' | 'High' | 'Medium' | 'Low';
export type MaintenanceStatus =
  | 'Reported'
  | 'Inspection'
  | 'Verified'
  | 'Work Order Created'
  | 'Assigned'
  | 'Approved'
  | 'In Execution'
  | 'Pending Verification'
  | 'Closed';

export interface MaintenanceRequest {
  id: string;
  reference: string; // e.g. "MR-2026-0812"
  assetId: string;
  assetReference: string;
  assetName: string;
  category: AssetCategory;
  description: string;
  severity: MaintenanceSeverity;
  dateReported: string;
  reportingOfficer: string;
  institutionId: string;
  countyCode: string;
  departmentName: string;
  physicalLocation: string;
  assignedTeam?: string;
  assignedContractorId?: string;
  assignedContractorName?: string;
  estimatedCostKES: number;
  approvedCostKES?: number;
  actualCostKES?: number;
  status: MaintenanceStatus;
  completionDeadline: string;
  actualCompletionDate?: string;
  verificationOfficer?: string;
  verificationNotes?: string;
  evidencePhotoUrl?: string;
  repeatIssueCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface FieldInspection {
  id: string;
  reference: string;
  assetId: string;
  assetReference: string;
  assetName: string;
  inspectorId: string;
  inspectorName: string;
  countyCode: string;
  countyName: string;
  inspectionDate: string;
  conditionFound: AssetCondition;
  findings: string;
  evidencePhotoUrl?: string;
  latitude: number;
  longitude: number;
  verifiedGps: boolean;
  status: 'Draft' | 'Submitted' | 'Verified' | 'Flagged';
  createdAt: string;
}

export interface Contractor {
  id: string;
  name: string;
  registrationNumber: string;
  contactPerson: string;
  email: string;
  phone: string;
  countyCode: string;
  serviceCategories: AssetCategory[];
  verifiedStatus: 'Verified' | 'Under Review' | 'Suspended';
  activeWorkOrdersCount: number;
  completedWorkOrdersCount: number;
  onTimeCompletionRate: number; // percentage
  performanceRating: number; // 1 to 5
  joinedDate: string;
}

export interface DepartmentBudget {
  departmentName: string;
  countyCode: string;
  fiscalYear: string;
  allocatedBudgetKES: number;
  recordedExpenditureKES: number;
  committedExpenditureKES: number;
  remainingKES: number;
}

export interface CitizenReport {
  id: string;
  referenceToken: string; // e.g. "GPK-2026-NKR-8942"
  category: AssetCategory;
  description: string;
  countyCode: string;
  countyName: string;
  subcounty: string;
  physicalLocation: string;
  latitude?: number;
  longitude?: number;
  photoUrl?: string;
  status: 'Submitted' | 'Under Review' | 'Verified' | 'Work Order Dispatched' | 'In Progress' | 'Resolved';
  dateReported: string;
  statusUpdates: {
    timestamp: string;
    stage: string;
    notes: string;
  }[];
  contactPhone?: string; // stored protected
}

export interface AuditLog {
  id: string;
  timestamp: string;
  userId: string;
  userName: string;
  userRole: string;
  institutionId: string;
  tenantName: string;
  action: string;
  entityType: string;
  entityId: string;
  details: string;
  ipAddress: string;
  securityFlag?: boolean;
}

export interface AppNotification {
  id: string;
  timestamp: string;
  title: string;
  message: string;
  priority: 'Critical' | 'High' | 'Normal';
  read: boolean;
  type: 'maintenance' | 'inspection' | 'approval' | 'system' | 'security';
  relatedEntityId?: string;
}

export interface DemoLeadRequest {
  id: string;
  fullName: string;
  workEmail: string;
  institutionType: 'National Ministry' | 'County Government' | 'State Agency' | 'Municipality';
  institutionName: string;
  county?: string;
  jobTitle: string;
  phoneNumber: string;
  estimatedAssets: string;
  submittedAt: string;
}
