import { PatientProfileRecords } from "@/components/patient-profile-records";

const rows = [
  ["Blood test results.pdf", "02 Sep 2026", "Laboratory", "Available"],
  ["Referral letter.pdf", "15 Aug 2026", "Referral", "Available"],
];

export default function PatientDocumentsScreen() {
  return (
    <PatientProfileRecords
      title="Documents"
      addLabel="Add document"
      itemLabel="document"
      columns={["Document", "Date", "Category", "Status"]}
      initialRows={rows}
    />
  );
}
