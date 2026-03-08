// User roles in the approval workflow
export type UserRole = 'EMPLOYEE' | 'TEAM_LEAD' | 'MANAGER' | 'PROJECT_HEAD';

// Application status types
export type ApplicationStatus = 
  | 'DRAFT' 
  | 'PENDING_TEAM_LEAD' 
  | 'PENDING_MANAGER' 
  | 'PENDING_PROJECT_HEAD' 
  | 'APPROVED' 
  | 'REJECTED';

// User interface
export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  role: UserRole;
}

// Application interface
export interface Application {
  id: string;
  title: string;
  description: string;
  status: ApplicationStatus;
  createdBy: User;
  createdAt: string;
  updatedAt: string;
}

// Approval history entry
export interface ApprovalHistoryEntry {
  id: string;
  applicationId: string;
  action: 'CREATED' | 'SUBMITTED' | 'APPROVED' | 'REJECTED' | 'RETURNED';
  performedBy: User;
  performedAt: string;
  comments?: string;
  fromStatus: ApplicationStatus;
  toStatus: ApplicationStatus;
}

// Status badge configuration
export const STATUS_CONFIG: Record<ApplicationStatus, { label: string; color: string; bgColor: string }> = {
  DRAFT: { label: 'Draft', color: 'text-blue-700', bgColor: 'bg-blue-100' },
  PENDING_TEAM_LEAD: { label: 'Pending Team Lead', color: 'text-yellow-700', bgColor: 'bg-yellow-100' },
  PENDING_MANAGER: { label: 'Pending Manager', color: 'text-orange-700', bgColor: 'bg-orange-100' },
  PENDING_PROJECT_HEAD: { label: 'Pending Project Head', color: 'text-red-700', bgColor: 'bg-red-100' },
  APPROVED: { label: 'Approved', color: 'text-green-700', bgColor: 'bg-green-100' },
  REJECTED: { label: 'Rejected', color: 'text-red-700', bgColor: 'bg-red-100' },
};

// Role display names
export const ROLE_DISPLAY: Record<UserRole, string> = {
  EMPLOYEE: 'Employee',
  TEAM_LEAD: 'Team Lead',
  MANAGER: 'Manager',
  PROJECT_HEAD: 'Project Head',
};
