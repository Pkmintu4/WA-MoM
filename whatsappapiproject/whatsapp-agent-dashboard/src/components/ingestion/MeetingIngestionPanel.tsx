import React from 'react'
import { FileText, Loader2, Send } from 'lucide-react'

type Props = {
  meetingText: string
  onTextChange: (s: string) => void
  onSubmit: () => void
  isParsing: boolean
}

export default function MeetingIngestionPanel({
  meetingText,
  onTextChange,
  onSubmit,
  isParsing,
}: Props) {
  return (
    <section className="flex h-full flex-col rounded-2xl border border-slate-700/80 bg-gradient-to-br from-slate-900 to-slate-900/50 p-6 shadow-xl shadow-slate-950/50">
      <div className="mb-4 flex items-start gap-3">
        <div className="rounded-lg bg-violet-500/20 p-2.5 text-violet-400">
          <FileText className="h-5 w-5" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-white">Meeting Minutes Ingestion Node</h2>
          <p className="mt-1 text-sm leading-relaxed text-slate-400">
            Paste raw meeting transcripts below. The Master AI Agent tokenizes action items,
            classifies engineering domains, and dispatches routed payloads to specialized Slave
            Agents via the WhatsApp Business API.
          </p>
        </div>
      </div>

      <label htmlFor="meeting-minutes" className="sr-only">
        Meeting minutes
      </label>
      <textarea
        id="meeting-minutes"
        value={meetingText}
        onChange={(e) => onTextChange((e.target as HTMLTextAreaElement).value)}
        disabled={isParsing}
        placeholder={`Example:\n- Arjun: Complete EMI validation on PCB rev-C by Friday.\n- Priya: Update IEC 62304 docs before audit.\n- Sofia: Ship webhook retry logic to staging.`}
        className="min-h-[280px] flex-1 resize-y rounded-xl border border-slate-600/80 bg-slate-950/80 px-4 py-3 text-sm leading-relaxed text-slate-200 placeholder:text-slate-600 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/30 disabled:opacity-60"
      />

      <button
        type="button"
        onClick={onSubmit}
        disabled={isParsing || !meetingText.trim()}
        className="mt-4 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-900/40 transition hover:from-violet-500 hover:to-indigo-500 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isParsing ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" />
            Master Parsing Node Running...
          </>
        ) : (
          <>
            <Send className="h-5 w-5" />
            Dispatch to AI Agents
          </>
        )}
      </button>
    </section>
  )
}
