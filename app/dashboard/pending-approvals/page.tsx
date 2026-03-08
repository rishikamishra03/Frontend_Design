'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/lib/auth-context';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { StatusBadge } from '@/components/status-badge';
import { mockApplications } from '@/lib/mock-data';
import type { Application } from '@/lib/types';

export default function PendingApprovalsPage() {
  const { user } = useAuth();
  const [selectedApp, setSelectedApp] = useState<Application | null>(null);
  const [actionType, setActionType] = useState<'approve' | 'reject' | null>(null);
  const [comments, setComments] = useState('');

  if (!user) return null;

  // Filter applications based on user role
  const pendingApplications = mockApplications.filter(app => {
    if (user.role === 'TEAM_LEAD' && app.status === 'PENDING_TEAM_LEAD') return true;
    if (user.role === 'MANAGER' && app.status === 'PENDING_MANAGER') return true;
    if (user.role === 'PROJECT_HEAD' && app.status === 'PENDING_PROJECT_HEAD') return true;
    return false;
  });

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const handleAction = (app: Application, action: 'approve' | 'reject') => {
    setSelectedApp(app);
    setActionType(action);
    setComments('');
  };

  const handleConfirmAction = () => {
    // In a real app, this would call the backend API
    console.log(`${actionType} application ${selectedApp?.id} with comments: ${comments}`);
    setSelectedApp(null);
    setActionType(null);
    setComments('');
  };

  const handleCloseDialog = () => {
    setSelectedApp(null);
    setActionType(null);
    setComments('');
  };

  // Redirect non-approvers
  if (!['TEAM_LEAD', 'MANAGER', 'PROJECT_HEAD'].includes(user.role)) {
    return (
      <div className="space-y-6">
        <Card>
          <CardContent className="py-8 text-center">
            <svg
              className="mx-auto h-12 w-12 text-muted-foreground"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            <h3 className="mt-2 text-sm font-medium">Access Denied</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              You do not have permission to view pending approvals.
            </p>
            <div className="mt-6">
              <Link href="/dashboard">
                <Button>Back to Dashboard</Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Pending Approvals</h2>
        <p className="text-muted-foreground">
          Review and process applications waiting for your approval
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Applications Awaiting Review</CardTitle>
          <CardDescription>
            {pendingApplications.length} application{pendingApplications.length !== 1 ? 's' : ''} pending your review
          </CardDescription>
        </CardHeader>
        <CardContent>
          {pendingApplications.length === 0 ? (
            <div className="text-center py-8">
              <svg
                className="mx-auto h-12 w-12 text-muted-foreground"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <h3 className="mt-2 text-sm font-medium">All caught up!</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                No applications are waiting for your review.
              </p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Application</TableHead>
                  <TableHead>Created By</TableHead>
                  <TableHead>Created Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pendingApplications.map((application) => (
                  <TableRow key={application.id}>
                    <TableCell>
                      <div>
                        <p className="font-medium">{application.title}</p>
                        <p className="text-sm text-muted-foreground line-clamp-1">
                          {application.description}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell>{application.createdBy.name}</TableCell>
                    <TableCell>{formatDate(application.createdAt)}</TableCell>
                    <TableCell>
                      <StatusBadge status={application.status} />
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Link href={`/dashboard/applications/${application.id}`}>
                          <Button variant="ghost" size="sm">
                            View
                          </Button>
                        </Link>
                        <Button 
                          variant="outline" 
                          size="sm"
                          className="text-red-600 border-red-200 hover:bg-red-50 hover:text-red-700"
                          onClick={() => handleAction(application, 'reject')}
                        >
                          Reject
                        </Button>
                        <Button 
                          size="sm"
                          onClick={() => handleAction(application, 'approve')}
                        >
                          Approve
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      {/* Approval/Rejection Dialog */}
      <Dialog open={!!selectedApp} onOpenChange={(open) => !open && handleCloseDialog()}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {actionType === 'approve' ? 'Approve' : 'Reject'} Application
            </DialogTitle>
            <DialogDescription>
              {actionType === 'approve' 
                ? 'This will move the application to the next approval stage.'
                : 'This will reject the application and notify the applicant.'}
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            <div>
              <p className="text-sm font-medium mb-1">Application:</p>
              <p className="text-sm text-muted-foreground">{selectedApp?.title}</p>
            </div>
            <div>
              <p className="text-sm font-medium mb-1">Comments (optional):</p>
              <Textarea
                placeholder="Add any comments or feedback..."
                value={comments}
                onChange={(e) => setComments(e.target.value)}
                rows={3}
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={handleCloseDialog}>
              Cancel
            </Button>
            <Button 
              onClick={handleConfirmAction}
              variant={actionType === 'reject' ? 'destructive' : 'default'}
            >
              Confirm {actionType === 'approve' ? 'Approval' : 'Rejection'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
