export type MedicalAid = {
  id: number;
  name: string;
  code: string;
  status: string;
  integration: string;
};

let medicalAids: MedicalAid[] = [
  {
    id: 1,
    name: "Discovery Health",
    code: "DHS",
    status: "Active",
    integration: "Synced 10 min ago",
  },
  {
    id: 2,
    name: "Bonitas",
    code: "BON",
    status: "Active",
    integration: "Synced 12 min ago",
  },
  {
    id: 3,
    name: "GEMS",
    code: "GEMS",
    status: "Active",
    integration: "Synced 18 min ago",
  },
  {
    id: 4,
    name: "Momentum Health",
    code: "MOM",
    status: "Active",
    integration: "Synced 20 min ago",
  },
];

const listeners = new Set<() => void>();

function publish() {
  listeners.forEach((listener) => listener());
}

export function readMedicalAids() {
  return medicalAids.map((medicalAid) => ({ ...medicalAid }));
}

export function readMedicalAid(id: number) {
  return medicalAids.find((medicalAid) => medicalAid.id === id) ?? null;
}

export function subscribeToMedicalAids(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function addMedicalAid(name: string, code: string) {
  if (
    medicalAids.some(
      (medicalAid) => medicalAid.code.toLowerCase() === code.toLowerCase(),
    )
  ) {
    return null;
  }

  const nextId =
    medicalAids.reduce(
      (maxId, medicalAid) => Math.max(maxId, medicalAid.id),
      0,
    ) + 1;
  const added: MedicalAid = {
    id: nextId,
    name,
    code,
    status: "Active",
    integration: "Pending sync",
  };

  medicalAids = [...medicalAids, added];
  publish();
  return { ...added };
}
