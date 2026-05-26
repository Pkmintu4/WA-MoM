import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import * as Dialog from '@radix-ui/react-dialog'
import { Plus, X } from 'lucide-react'
import { api } from '../lib/api'
import type { Department, User } from '../lib/types'
import { Button } from '../components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card'

const DEPARTMENTS: Department[] = [
  'Regulatory',
  'Testing',
  'Mechanical',
  'Software',
  'Electrical',
  'Redelivery',
]

function TextInput(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className="h-10 w-full rounded-md border border-slate-800 bg-slate-950/60 px-3 text-sm text-slate-100 placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500/40"
    />
  )
}

export function TeamPage() {
  const qc = useQueryClient()
  const usersQ = useQuery({ queryKey: ['users'], queryFn: api.getUsers })
  const users = usersQ.data ?? []

  const createUser = useMutation({
    mutationFn: (input: Omit<User, 'id'>) => api.createUser(input),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['users'] })
      qc.invalidateQueries({ queryKey: ['logs'] })
    },
  })

  return (
    <div className="space-y-3">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-slate-50">Team Directory</h2>
          <p className="text-sm text-slate-400">Manage recipients for AI dispatch via WhatsApp</p>
        </div>

        <Dialog.Root>
          <Dialog.Trigger asChild>
            <Button>
              <Plus className="h-4 w-4" />
              Add Member
            </Button>
          </Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 z-50 bg-black/60" />
            <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-[92vw] max-w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-xl border border-slate-800 bg-slate-950 p-4 shadow-2xl shadow-black/60">
              <div className="flex items-center justify-between">
                <Dialog.Title className="text-sm font-semibold text-slate-50">Add Member</Dialog.Title>
                <Dialog.Close asChild>
                  <Button variant="ghost" size="icon" aria-label="Close">
                    <X className="h-4 w-4" />
                  </Button>
                </Dialog.Close>
              </div>

              <Dialog.Description className="mt-1 text-sm text-slate-400">
                Simulated create flow via mock API.
              </Dialog.Description>

              <form
                className="mt-4 space-y-3"
                onSubmit={(e) => {
                  e.preventDefault()
                  const fd = new FormData(e.currentTarget)
                  const name = String(fd.get('name') ?? '').trim()
                  const phoneNumber = String(fd.get('phoneNumber') ?? '').trim()
                  const department = String(fd.get('department') ?? 'Software') as Department
                  const status = String(fd.get('status') ?? 'Active') as User['status']
                  if (!name || !phoneNumber) return
                  createUser.mutate({ name, phoneNumber, department, status })
                }}
              >
                <div>
                  <div className="mb-1 text-xs font-semibold uppercase tracking-widest text-slate-500">
                    Name
                  </div>
                  <TextInput name="name" placeholder="e.g., Anita Kumar" />
                </div>

                <div>
                  <div className="mb-1 text-xs font-semibold uppercase tracking-widest text-slate-500">
                    Phone Number
                  </div>
                  <TextInput name="phoneNumber" placeholder="+91 90000 00000" />
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <div className="mb-1 text-xs font-semibold uppercase tracking-widest text-slate-500">
                      Department
                    </div>
                    <select
                      name="department"
                      className="h-10 w-full rounded-md border border-slate-800 bg-slate-950/60 px-3 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/40"
                      defaultValue="Software"
                    >
                      {DEPARTMENTS.map((d) => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <div className="mb-1 text-xs font-semibold uppercase tracking-widest text-slate-500">
                      Status
                    </div>
                    <select
                      name="status"
                      className="h-10 w-full rounded-md border border-slate-800 bg-slate-950/60 px-3 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/40"
                      defaultValue="Active"
                    >
                      <option value="Active">Active</option>
                      <option value="Busy">Busy</option>
                      <option value="Offline">Offline</option>
                    </select>
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <Dialog.Close asChild>
                    <Button variant="secondary" type="button">
                      Cancel
                    </Button>
                  </Dialog.Close>
                  <Button type="submit" disabled={createUser.isPending}>
                    {createUser.isPending ? 'Saving...' : 'Create'}
                  </Button>
                </div>
              </form>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </div>

      <Card className="border-slate-800 bg-slate-900/30">
        <CardHeader>
          <CardTitle className="text-sm">Members</CardTitle>
          <CardDescription>{users.length} total</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-hidden rounded-lg border border-slate-800">
            <table className="w-full text-sm">
              <thead className="bg-slate-950/60 text-xs text-slate-400">
                <tr>
                  <th className="px-3 py-2 text-left font-medium">Name</th>
                  <th className="px-3 py-2 text-left font-medium">Phone</th>
                  <th className="px-3 py-2 text-left font-medium">Department</th>
                  <th className="px-3 py-2 text-left font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {users.map((u) => (
                  <tr key={u.id} className="bg-slate-900/20">
                    <td className="px-3 py-2 font-medium text-slate-50">{u.name}</td>
                    <td className="px-3 py-2 text-slate-300">{u.phoneNumber}</td>
                    <td className="px-3 py-2 text-slate-300">{u.department}</td>
                    <td className="px-3 py-2">
                      <span
                        className={
                          u.status === 'Active'
                            ? 'rounded-full bg-green-500/15 px-2 py-0.5 text-xs font-semibold text-green-400'
                            : u.status === 'Busy'
                              ? 'rounded-full bg-orange-500/15 px-2 py-0.5 text-xs font-semibold text-orange-400'
                              : 'rounded-full bg-slate-500/15 px-2 py-0.5 text-xs font-semibold text-slate-300'
                        }
                      >
                        {u.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

