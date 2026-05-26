export const INITIAL_TEAM = [
  {
    id: 'tm-1',
    name: 'Dr. Priya Nair',
    role: 'Regulatory Lead',
    phone: '+91 98765 43210',
    sessionState: 'active',
    activeAgent: 'REGULATORY QA',
  },
  {
    id: 'tm-2',
    name: 'Arjun Mehta',
    role: 'Electronics Engineer',
    phone: '+91 91234 56789',
    sessionState: 'active',
    activeAgent: 'ELECTRONICS QA',
  },
  {
    id: 'tm-3',
    name: 'Sofia Chen',
    role: 'Software Architect',
    phone: '+1 415 555 0192',
    sessionState: 'idle',
    activeAgent: null,
  },
  {
    id: 'tm-4',
    name: 'Marcus Webb',
    role: 'QA / Testing',
    phone: '+44 7700 900123',
    sessionState: 'idle',
    activeAgent: null,
  },
  {
    id: 'tm-5',
    name: 'Elena Rossi',
    role: 'Mechanical Design',
    phone: '+39 347 123 4567',
    sessionState: 'idle',
    activeAgent: null,
  },
  {
    id: 'tm-6',
    name: 'James Okafor',
    role: 'Electrical Systems',
    phone: '+234 803 456 7890',
    sessionState: 'idle',
    activeAgent: null,
  },
]

export const INITIAL_TASKS = [
  {
    id: '4a2c1b',
    domain: 'Regulatory',
    description:
      'Submit updated IEC 62304 software lifecycle documentation for Class II device audit window.',
    owner: 'Dr. Priya Nair',
    deadline: '2026-05-28T17:00:00',
    status: 'Pending',
  },
  {
    id: '7f9e2d',
    domain: 'Electrical',
    description:
      'Validate EMI shielding on revised PCB rev-C before pilot build sign-off.',
    owner: 'Arjun Mehta',
    deadline: '2026-05-24T12:00:00',
    status: 'Overdue',
  },
  {
    id: 'b3c8a1',
    domain: 'Software',
    description:
      'Integrate WhatsApp webhook retry logic with exponential backoff in message dispatcher.',
    owner: 'Sofia Chen',
    deadline: '2026-05-22T18:00:00',
    status: 'On-Time Completed',
  },
  {
    id: 'e1d4f7',
    domain: 'Testing',
    description:
      'Execute regression suite for slave-agent routing matrix across all six engineering domains.',
    owner: 'Marcus Webb',
    deadline: '2026-05-30T09:00:00',
    status: 'Pending',
  },
  {
    id: '2k8m5n',
    domain: 'Mechanical',
    description:
      'Review enclosure tolerance stack-up for IP54 rating on field deployment units.',
    owner: 'Elena Rossi',
    deadline: '2026-05-20T16:00:00',
    status: 'On-Time Completed',
  },
  {
    id: '9p3q6r',
    domain: 'Regulatory',
    description:
      'Prepare FDA 510(k) predicate device comparison table for stakeholder review.',
    owner: 'Dr. Priya Nair',
    deadline: '2026-06-02T11:00:00',
    status: 'Pending',
  },
]
