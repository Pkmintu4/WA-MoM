import type { ActivityLog, Meeting, Task, User } from './types'

export const users: User[] = [
  {
    id: 'u-1',
    name: 'Priya Nair',
    phoneNumber: '+91 98765 43210',
    department: 'Regulatory',
    status: 'Active',
  },
  {
    id: 'u-2',
    name: 'Rahul Iyer',
    phoneNumber: '+91 91234 56789',
    department: 'Testing',
    status: 'Busy',
  },
  {
    id: 'u-3',
    name: 'Sofia Chen',
    phoneNumber: '+1 415 555 0192',
    department: 'Software',
    status: 'Active',
  },
  {
    id: 'u-4',
    name: 'Arjun Mehta',
    phoneNumber: '+91 90000 12345',
    department: 'Electrical',
    status: 'Active',
  },
  {
    id: 'u-5',
    name: 'Elena Rossi',
    phoneNumber: '+39 347 123 4567',
    department: 'Mechanical',
    status: 'Offline',
  },
]

export const meetings: Meeting[] = [
  {
    id: 'm-101',
    title: 'Sprint 21 — Pilot Build Readiness',
    occurredAt: '2026-05-26T09:30:00Z',
    source: 'Workbench',
  },
  {
    id: 'm-100',
    title: 'Weekly Program Sync',
    occurredAt: '2026-05-23T10:00:00Z',
    source: 'WhatsApp',
  },
]

export const tasks: Task[] = [
  {
    id: 't-104',
    meetingId: 'm-101',
    assignedTo: users[0]!,
    department: 'Regulatory',
    handlingAgent: 'Regulatory',
    masterSummary: 'Update audit package for IEC 62304 and attach risk traceability evidence.',
    slaveOutput:
      'Draft email + checklist:\n- IEC 62304 lifecycle docs\n- SOUP list + rationale\n- Risk control traceability\n- Verification summary\n\nRequest review by QA before submission.',
    deadline: '2026-05-28T17:00:00Z',
    status: 'Sent_To_User',
  },
  {
    id: 't-105',
    meetingId: 'm-101',
    assignedTo: users[3]!,
    department: 'Electrical',
    handlingAgent: 'Testing',
    masterSummary: 'Validate EMI shielding on PCB rev-C; record results for pilot build sign-off.',
    slaveOutput:
      'Test plan snippet:\n- Conduct pre-scan at 3m chamber\n- Compare rev-B vs rev-C\n- Capture worst-case harmonics\n- Document pass/fail + mitigation list',
    deadline: '2026-05-24T12:00:00Z',
    status: 'Overdue',
    userResponseText: 'Need access to chamber booking; earliest slot Thursday.',
  },
  {
    id: 't-106',
    meetingId: 'm-100',
    assignedTo: users[2]!,
    department: 'Software',
    handlingAgent: 'Redelivery',
    masterSummary: 'Add webhook retry + dead-letter routing for WhatsApp message delivery failures.',
    slaveOutput:
      'Implementation outline:\n- Add idempotency key per message\n- Retry with exponential backoff (max 5)\n- Route persistent failures to DLQ\n- Add dashboard log event on retry + final failure',
    deadline: '2026-05-30T09:00:00Z',
    status: 'Draft',
  },
  {
    id: 't-107',
    meetingId: 'm-100',
    assignedTo: users[1]!,
    department: 'Testing',
    handlingAgent: 'Testing',
    masterSummary: 'Run regression suite across routing matrix for all departments.',
    slaveOutput:
      'Regression checklist:\n- Role mapping\n- Message templates\n- SLA timers\n- Escalations\n\nAttach screenshots of key state transitions.',
    deadline: '2026-05-27T15:30:00Z',
    status: 'Done',
  },
]

export const logs: ActivityLog[] = [
  {
    id: 'l-1',
    createdAt: '2026-05-26T08:10:00Z',
    message: 'Overdue reminder sent to Priya for Task t-105',
    level: 'warning',
  },
  {
    id: 'l-2',
    createdAt: '2026-05-26T07:55:00Z',
    message: 'Rahul marked Task t-107 as Done',
    level: 'success',
  },
  {
    id: 'l-3',
    createdAt: '2026-05-26T07:20:00Z',
    message: 'Master Agent processed MoM m-101 (4 action items extracted)',
    level: 'info',
  },
  {
    id: 'l-4',
    createdAt: '2026-05-26T07:18:00Z',
    message: 'Regulatory Slave queried RAG: IEC 62304 submission template',
    level: 'info',
  },
  {
    id: 'l-5',
    createdAt: '2026-05-26T07:12:00Z',
    message: 'WhatsApp dispatch queued for Priya (t-104)',
    level: 'success',
  },
]

