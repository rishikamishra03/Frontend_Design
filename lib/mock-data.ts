import type { Application, ApprovalHistoryEntry, User } from './types';

// Mock users
export const mockUsers: User[] = [
  { id: '1', email: 'john@company.com', name: 'John Employee', role: 'EMPLOYEE', avatar: 'JE' },
  { id: '2', email: 'sarah@company.com', name: 'Sarah Lead', role: 'TEAM_LEAD', avatar: 'SL' },
  { id: '3', email: 'mike@company.com', name: 'Mike Manager', role: 'MANAGER', avatar: 'MM' },
  { id: '4', email: 'diana@company.com', name: 'Diana Head', role: 'PROJECT_HEAD', avatar: 'DH' },
];

// Mock applications
export const mockApplications: Application[] = [
  {
    id: '1',
    title: 'Annual Leave Request - December',
    description: 'Requesting 5 days of annual leave from December 20th to December 24th for family vacation.',
    status: 'DRAFT',
    createdBy: mockUsers[0],
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z',
  },
  {
    id: '2',
    title: 'Equipment Purchase Request',
    description: 'Requesting approval for new laptop and monitor setup for development work. Total cost: $2,500.',
    status: 'PENDING_TEAM_LEAD',
    createdBy: mockUsers[0],
    createdAt: '2024-01-14T09:00:00Z',
    updatedAt: '2024-01-14T14:00:00Z',
  },
  {
    id: '3',
    title: 'Training Program Enrollment',
    description: 'Requesting approval to attend AWS certification training program. Duration: 2 weeks.',
    status: 'PENDING_MANAGER',
    createdBy: mockUsers[0],
    createdAt: '2024-01-13T11:00:00Z',
    updatedAt: '2024-01-13T16:00:00Z',
  },
  {
    id: '4',
    title: 'Budget Allocation Request',
    description: 'Requesting additional Q1 budget for team expansion. Amount: $50,000.',
    status: 'PENDING_PROJECT_HEAD',
    createdBy: mockUsers[1],
    createdAt: '2024-01-12T08:00:00Z',
    updatedAt: '2024-01-12T15:00:00Z',
  },
  {
    id: '5',
    title: 'Work From Home Arrangement',
    description: 'Requesting permanent work from home arrangement due to relocation.',
    status: 'APPROVED',
    createdBy: mockUsers[0],
    createdAt: '2024-01-10T10:00:00Z',
    updatedAt: '2024-01-11T16:00:00Z',
  },
  {
    id: '6',
    title: 'Conference Attendance Request',
    description: 'Requesting approval to attend tech conference in San Francisco. Registration and travel costs included.',
    status: 'REJECTED',
    createdBy: mockUsers[0],
    createdAt: '2024-01-08T09:00:00Z',
    updatedAt: '2024-01-09T11:00:00Z',
  },
];

// Mock approval history
export const mockApprovalHistory: ApprovalHistoryEntry[] = [
  {
    id: '1',
    applicationId: '5',
    action: 'CREATED',
    performedBy: mockUsers[0],
    performedAt: '2024-01-10T10:00:00Z',
    fromStatus: 'DRAFT',
    toStatus: 'DRAFT',
  },
  {
    id: '2',
    applicationId: '5',
    action: 'SUBMITTED',
    performedBy: mockUsers[0],
    performedAt: '2024-01-10T10:30:00Z',
    fromStatus: 'DRAFT',
    toStatus: 'PENDING_TEAM_LEAD',
  },
  {
    id: '3',
    applicationId: '5',
    action: 'APPROVED',
    performedBy: mockUsers[1],
    performedAt: '2024-01-10T14:00:00Z',
    comments: 'Approved. Good performance record.',
    fromStatus: 'PENDING_TEAM_LEAD',
    toStatus: 'PENDING_MANAGER',
  },
  {
    id: '4',
    applicationId: '5',
    action: 'APPROVED',
    performedBy: mockUsers[2],
    performedAt: '2024-01-11T09:00:00Z',
    comments: 'Approved with consideration for productivity.',
    fromStatus: 'PENDING_MANAGER',
    toStatus: 'PENDING_PROJECT_HEAD',
  },
  {
    id: '5',
    applicationId: '5',
    action: 'APPROVED',
    performedBy: mockUsers[3],
    performedAt: '2024-01-11T16:00:00Z',
    comments: 'Final approval granted.',
    fromStatus: 'PENDING_PROJECT_HEAD',
    toStatus: 'APPROVED',
  },
];
