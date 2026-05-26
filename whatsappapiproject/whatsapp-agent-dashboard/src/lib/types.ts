export type TaskStatus = 'Draft' | 'Sent_To_User' | 'Done' | 'Blocked' | 'Overdue'

export type Department =
  | 'Regulatory'
  | 'Testing'
  | 'Mechanical'
  | 'Software'
  | 'Electrical'
  | 'Redelivery'

export interface User {
  id: string
  name: string
  phoneNumber: string
  department: Department
  status: 'Active' | 'Offline' | 'Busy'
}

export interface Meeting {
  id: string
  title: string
  occurredAt: string
  source: 'WhatsApp' | 'Workbench'
}

export interface ActivityLog {
  id: string
  createdAt: string
  message: string
  level: 'info' | 'success' | 'warning'
}

export interface Task {
  id: string
  meetingId: string
  assignedTo: User
  department: string
  handlingAgent: string
  masterSummary: string
  slaveOutput: string
  deadline: string
  status: TaskStatus
  userResponseText?: string
}

