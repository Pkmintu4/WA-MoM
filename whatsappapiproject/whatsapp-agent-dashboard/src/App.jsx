import StatusHeader from './components/layout/StatusHeader'
import MeetingIngestionPanel from './components/ingestion/MeetingIngestionPanel'
import WhatsAppRouterPanel from './components/router/WhatsAppRouterPanel'
import TaskLedger from './components/ledger/TaskLedger'
import { useDashboardState } from './hooks/useDashboardState'

export default function App() {
  const {
    tasks,
    team,
    meetingText,
    setMeetingText,
    isParsing,
    metrics,
    dispatchToAgents,
  } = useDashboardState()

  return (
    <div className="flex min-h-screen flex-col">
      <StatusHeader metrics={metrics} />

      <main className="mx-auto grid w-full max-w-[1600px] flex-1 gap-6 px-6 py-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <MeetingIngestionPanel
          meetingText={meetingText}
          onTextChange={setMeetingText}
          onSubmit={dispatchToAgents}
          isParsing={isParsing}
        />

        <div className="flex min-h-0 flex-col gap-6">
          <WhatsAppRouterPanel team={team} />
          <TaskLedger tasks={tasks} />
        </div>
      </main>
    </div>
  )
}
