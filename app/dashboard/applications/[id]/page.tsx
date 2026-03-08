'use client';

import { use } from 'react';
import Link from 'next/link';
import { useAuth } from '@/lib/auth-context';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { StatusBadge } from '@/components/status-badge';
import { mockApplications, mockApprovalHistory } from '@/lib/mock-data';
import { ROLE_DISPLAY, STATUS_CONFIG } from '@/lib/types';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function ApplicationDetailPage({ params }: PageProps) {
  const { id } = use(params);
  const { user } = useAuth();

  const application = mockApplications.find(app => app.id === id);
  const history = mockApprovalHistory.filter(h => h.applicationId === id);

  if (!application) {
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
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h3 className="mt-2 text-sm font-medium">Application not found</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              The application you are looking for does not exist.
            </p>
            <div className="mt-6">
              <Link href="/dashboard/my-applications">
                <Button>Back to Applications</Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  const formatDateTime = (dateString: string) => {
    return new Date(dateString).toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const canEdit = application.status === 'DRAFT' && application.createdBy.id === user?.id;
  const canSubmit = application.status === 'DRAFT' && application.createdBy.id === user?.id;

  // Check if current user can approve this application
  const canApprove = (
    (user?.role === 'TEAM_LEAD' && application.status === 'PENDING_TEAM_LEAD') ||
    (user?.role === 'MANAGER' && application.status === 'PENDING_MANAGER') ||
    (user?.role === 'PROJECT_HEAD' && application.status === 'PENDING_PROJECT_HEAD')
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <Link 
            href="/dashboard/my-applications" 
            className="text-sm text-muted-foreground hover:text-foreground mb-2 inline-flex items-center"
          >
            <svg className="mr-1 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Applications
          </Link>
          <h2 className="text-3xl font-bold tracking-tight">{application.title}</h2>
        </div>
        <div className="flex gap-2">
          {canEdit && (
            <Link href={`/dashboard/applications/${id}/edit`}>
              <Button variant="outline">Edit</Button>
            </Link>
          )}
          {canSubmit && (
            <Button>Submit for Approval</Button>
          )}
          {canApprove && (
            <>
              <Button variant="outline" className="text-red-600 border-red-200 hover:bg-red-50 hover:text-red-700">
                Reject
              </Button>
              <Button>Approve</Button>
            </>
          )}
        </div>
      </div>

      {/* Application Information */}
      <Card>
        <CardHeader>
          <CardTitle>Application Information</CardTitle>
          <CardDescription>Details about this application</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Status</p>
              <StatusBadge status={application.status} className="mt-1" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Created By</p>
              <p className="mt-1">{application.createdBy.name}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Created At</p>
              <p className="mt-1">{formatDateTime(application.createdAt)}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Last Updated</p>
              <p className="mt-1">{formatDateTime(application.updatedAt)}</p>
            </div>
          </div>
          
          <Separator />
          
          <div>
            <p className="text-sm font-medium text-muted-foreground mb-2">Description</p>
            <p className="whitespace-pre-wrap">{application.description}</p>
          </div>
        </CardContent>
      </Card>

      {/* Current Status */}
      <Card>
        <CardHeader>
          <CardTitle>Current Status</CardTitle>
          <CardDescription>Where this application stands in the approval process</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4">
            <div 
              className={`flex h-12 w-12 items-center justify-center rounded-full ${STATUS_CONFIG[application.status].bgColor}`}
            >
              {application.status === 'APPROVED' ? (
                <svg className="h-6 w-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              ) : application.status === 'REJECTED' ? (
                <svg className="h-6 w-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className={`h-6 w-6 ${STATUS_CONFIG[application.status].color}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              )}
            </div>
            <div>
              <p className="font-medium">{STATUS_CONFIG[application.status].label}</p>
              <p className="text-sm text-muted-foreground">
                {application.status === 'DRAFT' && 'This application is saved as a draft and can be edited.'}
                {application.status === 'PENDING_TEAM_LEAD' && 'Waiting for Team Lead review.'}
                {application.status === 'PENDING_MANAGER' && 'Waiting for Manager review.'}
                {application.status === 'PENDING_PROJECT_HEAD' && 'Waiting for Project Head final approval.'}
                {application.status === 'APPROVED' && 'This application has been fully approved.'}
                {application.status === 'REJECTED' && 'This application was rejected and may need revision.'}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Approval Timeline */}
      {history.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Approval Timeline</CardTitle>
            <CardDescription>Complete history of this application</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {history.map((entry, index) => (
                <div key={entry.id} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className={`flex h-8 w-8 items-center justify-center rounded-full ${
                      entry.action === 'APPROVED' ? 'bg-green-100' :
                      entry.action === 'REJECTED' ? 'bg-red-100' :
                      'bg-blue-100'
                    }`}>
                      {entry.action === 'APPROVED' ? (
                        <svg className="h-4 w-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      ) : entry.action === 'REJECTED' ? (
                        <svg className="h-4 w-4 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      ) : (
                        <svg className="h-4 w-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                        </svg>
                      )}
                    </div>
                    {index < history.length - 1 && (
                      <div className="h-full w-px bg-border my-1" />
                    )}
                  </div>
                  <div className="flex-1 pb-4">
                    <div className="flex items-center gap-2">
                      <p className="font-medium">
                        {entry.action === 'CREATED' && 'Application Created'}
                        {entry.action === 'SUBMITTED' && 'Submitted for Approval'}
                        {entry.action === 'APPROVED' && `Approved by ${ROLE_DISPLAY[entry.performedBy.role]}`}
                        {entry.action === 'REJECTED' && `Rejected by ${ROLE_DISPLAY[entry.performedBy.role]}`}
                        {entry.action === 'RETURNED' && 'Returned for Revision'}
                      </p>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {entry.performedBy.name} - {formatDateTime(entry.performedAt)}
                    </p>
                    {entry.comments && (
                      <p className="mt-1 text-sm bg-muted p-2 rounded-md">
                        {'"'}{entry.comments}{'"'}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
