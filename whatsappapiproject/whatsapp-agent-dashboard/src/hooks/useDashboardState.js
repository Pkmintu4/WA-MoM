import { useMemo, useState } from 'react'
import { INITIAL_TASKS, INITIAL_TEAM } from '../data/mockData'
import { DOMAINS } from '../data/domainConfig'
import {
  computeMetrics,
  generateTaskId,
  inferDomainFromText,
} from '../utils/taskUtils'

function extractActionItems(text) {
  return text
    .split('\n')
    .map((line) => line.replace(/^[-*•\d.)\s]+/, '').trim())
    .filter((line) => line.length > 12)
}

export function useDashboardState() {
  const [tasks, setTasks] = useState(INITIAL_TASKS)
  const [team, setTeam] = useState(INITIAL_TEAM)
  const [meetingText, setMeetingText] = useState('')
  const [isParsing, setIsParsing] = useState(false)

  const activeChats = useMemo(
    () => team.filter((m) => m.sessionState === 'active').length,
    [team],
  )

  const metrics = useMemo(
    () => computeMetrics(tasks, activeChats),
    [tasks, activeChats],
  )

  const dispatchToAgents = () => {
    if (!meetingText.trim() || isParsing) return

    setIsParsing(true)

    window.setTimeout(() => {
      const lines = extractActionItems(meetingText)
      const newTasks = lines.map((line, index) => {
        const domain = inferDomainFromText(line)
        const deadline = new Date()
        deadline.setDate(deadline.getDate() + 5 + index)

        return {
          id: generateTaskId(),
          domain,
          description: line,
          owner: team[index % team.length]?.name ?? 'Unassigned',
          deadline: deadline.toISOString(),
          status: 'Pending',
        }
      })

      if (newTasks.length > 0) {
        setTasks((prev) => [...newTasks, ...prev])

        const firstDomain = newTasks[0].domain
        const badge = DOMAINS[firstDomain]?.badge ?? 'SOFTWARE QA'
        const ownerName = newTasks[0].owner

        setTeam((prev) =>
          prev.map((member) =>
            member.name === ownerName
              ? { ...member, sessionState: 'active', activeAgent: badge }
              : member,
          ),
        )
      }

      setMeetingText('')
      setIsParsing(false)
    }, 2200)
  }

  return {
    tasks,
    team,
    meetingText,
    setMeetingText,
    isParsing,
    metrics,
    dispatchToAgents,
  }
}
