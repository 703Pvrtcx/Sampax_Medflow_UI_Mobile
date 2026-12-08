import { PatientProfileRecords } from "@/components/patient-profile-records";

const rows = [
  ["Amlodipine 5mg", "1 tablet daily", "Active", "Dr. Practitioner"],
  ["Atorvastatin 20mg", "1 tablet daily", "Active", "Dr. Practitioner"],
  ["Metformin 500mg", "1 tablet twice daily", "Active", "Dr. Practitioner"],
];

export default function MedicationsScreen() {
  return (
    <PatientProfileRecords
      title="Medications"
      addLabel="Add medication"
      itemLabel="medication"
      columns={["Medication", "Directions", "Status", "Prescribed by"]}
      initialRows={rows}
    />
  );
}
