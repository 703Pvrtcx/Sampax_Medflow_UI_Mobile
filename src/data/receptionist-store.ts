export type ReceptionistPatient = {
  id: string;
  name: string;
  dateOfBirth: string;
  medicalAid: string;
  status: "Active" | "Inactive";
};

export type ReceptionistAppointment = {
  id: number;
  patient: string;
  type: string;
  date: string;
  time: string;
  status: string;
};

export type ReceptionistMessage = {
  id: number;
  text: string;
  mine: boolean;
};

export type ReceptionistConversation = {
  id: number;
  name: string;
  preview: string;
  messages: ReceptionistMessage[];
};

export type ReceptionistTaskStatus = "To do" | "In progress" | "Done";

export type ReceptionistTask = {
  id: number;
  title: string;
  due: string;
  assignee: string;
  status: ReceptionistTaskStatus;
};

export type ReceptionistSnapshot = {
  patients: ReceptionistPatient[];
  appointments: ReceptionistAppointment[];
  conversations: ReceptionistConversation[];
  tasks: ReceptionistTask[];
};

const dateKey = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

function initialAppointments(): ReceptionistAppointment[] {
  const today = new Date();
  const date = dateKey(today);
  return [
    {
      id: 1,
      patient: "Thandiwe Mokoena",
      type: "Consultation",
      date,
      time: "09:00",
      status: "Checked in",
    },
    {
      id: 2,
      patient: "Lerato Dlamini",
      type: "Follow-up",
      date,
      time: "11:00",
      status: "Arrived",
    },
  ];
}

let snapshot: ReceptionistSnapshot = {
  patients: [
    {
      id: "P-00012345",
      name: "Thandiwe S. Mokoena",
      dateOfBirth: "1986-05-14",
      medicalAid: "Discovery Health",
      status: "Active",
    },
    {
      id: "P-00012344",
      name: "Lerato Dlamini",
      dateOfBirth: "1992-11-03",
      medicalAid: "Bonitas",
      status: "Active",
    },
    {
      id: "P-00012343",
      name: "Patric Ndlovu",
      dateOfBirth: "1978-02-22",
      medicalAid: "GEMS",
      status: "Active",
    },
    {
      id: "P-00012342",
      name: "Sipho Khumalo",
      dateOfBirth: "1969-08-18",
      medicalAid: "Momentum",
      status: "Inactive",
    },
    {
      id: "P-00012341",
      name: "Nomsa Molefe",
      dateOfBirth: "2001-04-09",
      medicalAid: "Discovery Health",
      status: "Active",
    },
  ],
  appointments: initialAppointments(),
  conversations: [
    {
      id: 1,
      name: "SAMPAX Medical Bureau",
      preview: "Claim CLM-000251 update",
      messages: [
        {
          id: 1,
          text: "Good afternoon. Claim CLM-000251 has passed validation.",
          mine: false,
        },
        {
          id: 2,
          text: "The claim has been submitted to the medical aid.",
          mine: false,
        },
      ],
    },
    {
      id: 2,
      name: "Thandiwe Mokoena",
      preview: "Appointment confirmation",
      messages: [
        {
          id: 3,
          text: "Your appointment is confirmed for tomorrow at 10:30.",
          mine: false,
        },
      ],
    },
    {
      id: 3,
      name: "Dr. Ndlovu",
      preview: "Referral query",
      messages: [
        { id: 4, text: "Could you send the latest referral notes?", mine: false },
      ],
    },
    {
      id: 4,
      name: "MedFlow Support",
      preview: "Integration support",
      messages: [
        { id: 5, text: "Your practice integration is active.", mine: false },
      ],
    },
  ],
  tasks: [
    { id: 1, title: "Verify medical aid", due: "Today", assignee: "you", status: "To do" },
    { id: 2, title: "Call patient", due: "Today", assignee: "you", status: "To do" },
    { id: 3, title: "Confirm tomorrow's appointments", due: "Today", assignee: "you", status: "In progress" },
    { id: 4, title: "Upload referral", due: "Today", assignee: "you", status: "Done" },
  ],
};

let nextGeneratedId = 100;
let nextPatientNumber = snapshot.patients.reduce((highest, patient) => {
  const number = Number(patient.id.replace(/\D/g, ""));
  return Math.max(highest, number);
}, 0);

const listeners = new Set<() => void>();

function publish() {
  listeners.forEach((listener) => listener());
}

function commit(update: (current: ReceptionistSnapshot) => ReceptionistSnapshot) {
  snapshot = update(snapshot);
  publish();
}

function mockResponse<T>(value: T): Promise<T> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(value), 120);
  });
}

function createId() {
  nextGeneratedId += 1;
  return nextGeneratedId;
}

export function readReceptionistSnapshot() {
  return snapshot;
}

export function subscribeToReceptionistStore(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export const receptionistApi = {
  getPatients: () => mockResponse(snapshot.patients),
  getAppointments: () => mockResponse(snapshot.appointments),
  getConversations: () => mockResponse(snapshot.conversations),
  getTasks: () => mockResponse(snapshot.tasks),

  createPatient: async (patient: Omit<ReceptionistPatient, "id" | "status">) => {
    const created: ReceptionistPatient = {
      ...patient,
      id: `P-${String(++nextPatientNumber).padStart(8, "0")}`,
      status: "Active",
    };
    await mockResponse(created);
    commit((current) => ({
      ...current,
      patients: [created, ...current.patients],
    }));
    return created;
  },

  createAppointment: async (
    appointment: Omit<ReceptionistAppointment, "id">,
  ) => {
    const created = { ...appointment, id: createId() };
    await mockResponse(created);
    commit((current) => ({
      ...current,
      appointments: [...current.appointments, created],
    }));
    return created;
  },

  updateAppointment: async (
    id: number,
    updates: Partial<Omit<ReceptionistAppointment, "id">>,
  ) => {
    await mockResponse(undefined);
    let updated: ReceptionistAppointment | null = null;
    commit((current) => ({
      ...current,
      appointments: current.appointments.map((appointment) => {
        if (appointment.id !== id) return appointment;
        updated = { ...appointment, ...updates };
        return updated;
      }),
    }));
    return updated;
  },

  deleteAppointment: async (id: number) => {
    await mockResponse(undefined);
    commit((current) => ({
      ...current,
      appointments: current.appointments.filter(
        (appointment) => appointment.id !== id,
      ),
    }));
  },

  createConversation: async (name: string, text: string) => {
    const id = createId();
    const created: ReceptionistConversation = {
      id,
      name,
      preview: text,
      messages: [{ id, text, mine: true }],
    };
    await mockResponse(created);
    commit((current) => ({
      ...current,
      conversations: [created, ...current.conversations],
    }));
    return created;
  },

  sendMessage: async (conversationId: number, text: string) => {
    const message = { id: createId(), text, mine: true };
    await mockResponse(message);
    commit((current) => ({
      ...current,
      conversations: current.conversations.map((conversation) =>
        conversation.id === conversationId
          ? {
              ...conversation,
              preview: text,
              messages: [...conversation.messages, message],
            }
          : conversation,
      ),
    }));
  },

  createTask: async (task: Omit<ReceptionistTask, "id">) => {
    const created = { ...task, id: createId() };
    await mockResponse(created);
    commit((current) => ({ ...current, tasks: [created, ...current.tasks] }));
    return created;
  },

  updateTask: async (id: number, status: ReceptionistTaskStatus) => {
    await mockResponse(undefined);
    commit((current) => ({
      ...current,
      tasks: current.tasks.map((task) =>
        task.id === id ? { ...task, status } : task,
      ),
    }));
  },
};
