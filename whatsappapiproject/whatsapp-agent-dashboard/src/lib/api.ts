import { addDays } from 'date-fns'
import { logs, meetings, tasks, users } from './mock-data'
import type { ActivityLog, Meeting, Task, TaskStatus, User } from './types'

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

function id(prefix: string) {
  return `${prefix}-${Math.random().toString(16).slice(2, 8)}`
}

export const api = {
  async getUsers(): Promise<User[]> {
    await sleep(350)
    return users
  },

  async getMeetings(): Promise<Meeting[]> {
    await sleep(350)
    return meetings
  },

  async getTasks(): Promise<Task[]> {
    await sleep(450)
    return tasks
  },

  async getLogs(): Promise<ActivityLog[]> {
    await sleep(350)
    return [...logs].slice(0, 10)
  },

  async createUser(input: Omit<User, 'id'>): Promise<User> {
    await sleep(500)
    const created: User = { ...input, id: id('u') }
    users.unshift(created)
    return created
  },

  async deleteKnowledgeFile(fileName: string): Promise<void> {
    await sleep(250)
    void fileName
  },

  async runAiExtraction(rawMom: string): Promise<{
    meeting: Meeting
    extractedTasks: Task[]
  }> {
    await sleep(3000)

    const meeting: Meeting = {
      id: id('m'),
      title: 'Workbench MoM Ingestion',
      occurredAt: new Date().toISOString(),
      source: 'Workbench',
    }
    meetings.unshift(meeting)

    const lines = rawMom
      .split('\n')
      .map((l) => l.replace(/^[-*•\d.)\s]+/, '').trim())
      .filter((l) => l.length >= 12)
      .slice(0, 8)

    const extractedTasks: Task[] = lines.map((line, idx) => {
      const assignedTo = users[idx % users.length]!
      const handlingAgent =
        /regulat|fda|iec|audit/i.test(line)
          ? 'Regulatory'
          : /test|qa|verify|regression/i.test(line)
            ? 'Testing'
            : /retry|redeliver|webhook|delivery/i.test(line)
              ? 'Redelivery'
              : assignedTo.department

      const status: TaskStatus = 'Draft'
      return {
        id: id('t'),
        meetingId: meeting.id,
        assignedTo,
        department: assignedTo.department,
        handlingAgent,
        masterSummary: line,
        slaveOutput:
          `AI draft for ${handlingAgent}:\n` +
          `- Extracted intent: ${line}\n` +
          `- Proposed next steps: define acceptance criteria, confirm dependencies, notify owner\n` +
          `- WhatsApp message draft: \"Hi ${assignedTo.name}, please take ownership of: ${line}\"`,
        deadline: addDays(new Date(), 5 + idx).toISOString(),
        status,
      }
    })

    return { meeting, extractedTasks }
  },

  async updateTask(taskId: string, patch: Partial<Task>): Promise<Task> {
    await sleep(350)
    const index = tasks.findIndex((t) => t.id === taskId)
    if (index === -1) throw new Error('Task not found')
    tasks[index] = { ...tasks[index]!, ...patch }
    return tasks[index]!
  },

  async setTaskStatus(taskId: string, status: TaskStatus): Promise<Task> {
    return api.updateTask(taskId, { status })
  },

  async approveAndDispatch(taskIds: string[]): Promise<void> {
    await sleep(700)
    for (const taskId of taskIds) {
      const t = tasks.find((x) => x.id === taskId)
      if (t) t.status = 'Sent_To_User'
    }
    logs.unshift({
      id: id('l'),
      createdAt: new Date().toISOString(),
      message: `WhatsApp dispatch approved for ${taskIds.length} tasks`,
      level: 'success',
    })
  },
}

