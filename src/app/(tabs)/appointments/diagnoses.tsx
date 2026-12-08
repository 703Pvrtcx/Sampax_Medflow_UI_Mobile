import { PatientProfileRecords } from "@/components/patient-profile-records";

const rows = [
  ["I10", "Essential hypertension", "Active", "02 Sep 2026"],
  ["E11.9", "Type 2 diabetes mellitus", "Active", "01 Jul 2026"],
  ["Z00.00", "General medical examination", "Resolved", "01 Jul 2026"],
];

export default function DiagnosesScreen() {
  return (
    <PatientProfileRecords
      title="Diagnoses"
      addLabel="Add diagnosis"
      itemLabel="diagnosis"
      columns={["ICD-10", "Diagnosis", "Status", "Recorded"]}
      initialRows={rows}
    />
  );
}
