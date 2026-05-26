import { useState } from 'react'
import { Trash2, Upload } from 'lucide-react'
import { Button } from '../components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card'
import { api } from '../lib/api'

export function KnowledgePage() {
  const [files, setFiles] = useState<string[]>([
    'ISO_9001.pdf',
    'FDA_Guidelines.pdf',
    'IEC_62304_Summary.pdf',
  ])

  return (
    <div className="space-y-3">
      <div>
        <h2 className="text-lg font-semibold text-slate-50">Knowledge Vault</h2>
        <p className="text-sm text-slate-400">Simulated upload area for RAG documents</p>
      </div>

      <Card className="border-slate-800 bg-slate-900/30">
        <CardHeader>
          <CardTitle className="text-sm">Upload</CardTitle>
          <CardDescription>Drop PDFs here (simulated)</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-slate-800 bg-slate-950/40 p-10 text-center">
            <Upload className="h-6 w-6 text-purple-400" />
            <div className="text-sm text-slate-300">
              Drag and drop is simulated — use the button to add a fake file.
            </div>
            <Button
              variant="ai"
              onClick={() => setFiles((prev) => [`New_Doc_${prev.length + 1}.pdf`, ...prev])}
            >
              Simulate Upload
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card className="border-slate-800 bg-slate-900/30">
        <CardHeader>
          <CardTitle className="text-sm">Uploaded PDFs</CardTitle>
          <CardDescription>{files.length} files</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
          {files.map((f) => (
            <div
              key={f}
              className="flex items-center justify-between gap-3 rounded-lg border border-slate-800 bg-slate-950/40 px-3 py-2"
            >
              <div className="truncate text-sm text-slate-200">{f}</div>
              <Button
                variant="outline"
                size="icon"
                aria-label={`Delete ${f}`}
                onClick={async () => {
                  await api.deleteKnowledgeFile(f)
                  setFiles((prev) => prev.filter((x) => x !== f))
                }}
              >
                <Trash2 className="h-4 w-4 text-orange-400" />
              </Button>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}

