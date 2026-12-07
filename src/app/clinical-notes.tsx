import { PatientProfileRecords } from "@/components/patient-profile-records";

const rows = [
  ["02 Sep 2026", "Consultation", "Hypertension review", "Dr. Practitioner"],
  ["15 Aug 2026", "Follow-up", "Medication adherence", "Dr. Practitioner"],
  ["01 Jul 2026", "Consultation", "General wellness", "Dr. Practitioner"],
];

export default function ClinicalNotesScreen() {
  return (
    <PatientProfileRecords
      title="Clinical Notes"
      addLabel="New clinical note"
      itemLabel="clinical note"
      columns={["Date", "Type", "Summary", "Author"]}
      initialRows={rows}
    />
  );
}
