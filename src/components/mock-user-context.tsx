import type { ReactNode } from "react";
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

export const mockRoles = [
  "Patient",
  "Practitioner",
  "Practice Admin",
  "Claims Officer",
  "Receptionist",
] as const;

export type MockRole = (typeof mockRoles)[number];

export type AppointmentRequest = {
  id: number;
  patient: string;
  patientId: string;
  type: string;
  preferredDate: string;
  timePreference: "Morning" | "Afternoon" | "Any time";
  note: string;
  status: "Pending" | "Scheduled";
  scheduledDate?: string;
  scheduledTime?: string;
};

const roleUsers: Record<MockRole, { name: string; initials: string }> = {
  Patient: { name: "Thandiwe Mokoena", initials: "TM" },
  Practitioner: { name: "Dr. Practitioner", initials: "DP" },
  "Practice Admin": { name: "Admin User", initials: "AU" },
  "Claims Officer": { name: "Claims Clerk", initials: "CC" },
  Receptionist: { name: "Reception", initials: "RC" },
};

const MockUserContext = createContext<{
  role: MockRole;
  name: string;
  initials: string;
  setRole: (role: MockRole) => void;
  appointmentRequests: AppointmentRequest[];
  addAppointmentRequest: (
    request: Omit<AppointmentRequest, "id" | "status" | "scheduledDate" | "scheduledTime">,
  ) => void;
  updateAppointmentRequest: (
    id: number,
    updates: Pick<AppointmentRequest, "status" | "scheduledDate" | "scheduledTime">,
  ) => void;
} | null>(null);

export function MockUserProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<MockRole>("Receptionist");
  const [appointmentRequests, setAppointmentRequests] = useState<
    AppointmentRequest[]
  >([]);
  const user = roleUsers[role];
  const addAppointmentRequest = useCallback(
    (
      request: Omit<
        AppointmentRequest,
        "id" | "status" | "scheduledDate" | "scheduledTime"
      >,
    ) => {
      setAppointmentRequests((current) => [
        { ...request, id: Date.now(), status: "Pending" },
        ...current,
      ]);
    },
    [],
  );
  const updateAppointmentRequest = useCallback(
    (
      id: number,
      updates: Pick<
        AppointmentRequest,
        "status" | "scheduledDate" | "scheduledTime"
      >,
    ) => {
      setAppointmentRequests((current) =>
        current.map((request) =>
          request.id === id ? { ...request, ...updates } : request,
        ),
      );
    },
    [],
  );
  const value = useMemo(
    () => ({
      role,
      name: user.name,
      initials: user.initials,
      setRole,
      appointmentRequests,
      addAppointmentRequest,
      updateAppointmentRequest,
    }),
    [
      role,
      user,
      appointmentRequests,
      addAppointmentRequest,
      updateAppointmentRequest,
    ],
  );

  return (
    <MockUserContext.Provider value={value}>
      {children}
    </MockUserContext.Provider>
  );
}

export function useMockUser() {
  const user = useContext(MockUserContext);
  if (!user) {
    throw new Error("useMockUser must be used within MockUserProvider.");
  }
  return user;
}
