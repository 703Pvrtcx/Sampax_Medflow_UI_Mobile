import { useState } from "react";
import {
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    useWindowDimensions,
    View,
} from "react-native";

import type { Claim, ClaimStatus } from "@/data/claim-store";

const statuses: ClaimStatus[] = [
  "Draft",
  "Ready",
  "Submitted",
  "Accepted",
  "Rejected",
  "Resubmit",
];

export function ClaimEditor({
  claim,
  onCancel,
  onSave,
}: {
  claim: Claim;
  onCancel: () => void;
  onSave: (claim: Claim) => void;
}) {
  const { width } = useWindowDimensions();
  const isMobile = width < 760;
  const [patient, setPatient] = useState(claim.patientName ?? claim.patient);
  const [patientId, setPatientId] = useState(claim.patientId ?? "");
  const [medicalAid, setMedicalAid] = useState(claim.medicalAid ?? "");
  const [memberNumber, setMemberNumber] = useState(claim.memberNumber ?? "");
  const [date, setDate] = useState(claim.date);
  const [amount, setAmount] = useState(
    claim.amount.replace(/^R\s*/i, "").replace(/,/g, ""),
  );
  const [serviceCode, setServiceCode] = useState(claim.serviceCode ?? "");
  const [serviceDescription, setServiceDescription] = useState(
    claim.serviceDescription ?? "",
  );
  const [diagnosisCode, setDiagnosisCode] = useState(claim.diagnosisCode ?? "");
  const [diagnosis, setDiagnosis] = useState(claim.diagnosis ?? "");
  const [submissionReference, setSubmissionReference] = useState(
    claim.submissionReference ?? "",
  );
  const [status, setStatus] = useState(claim.status);
  const amountValue = Number(amount.replace(/,/g, ""));
  const canSave = Boolean(
    patient.trim() &&
    date.trim() &&
    Number.isFinite(amountValue) &&
    amountValue > 0,
  );

  function save() {
    if (!canSave) return;
    onSave({
      ...claim,
      patient: patient.trim(),
      patientName: patient.trim(),
      patientId: patientId.trim(),
      medicalAid: medicalAid.trim(),
      memberNumber: memberNumber.trim(),
      date: date.trim(),
      amount: `R ${amountValue.toFixed(2)}`,
      serviceCode: serviceCode.trim(),
      serviceDescription: serviceDescription.trim(),
      diagnosisCode: diagnosisCode.trim(),
      diagnosis: diagnosis.trim(),
      submissionReference: submissionReference.trim(),
      status,
    });
  }

  return (
    <ScrollView contentContainerStyle={styles.page}>
      <View style={styles.header}>
        <View style={styles.headerCopy}>
          <Text style={styles.title}>Update Claim</Text>
          <Text style={styles.subtitle}>{claim.number}</Text>
        </View>
        <Pressable onPress={onCancel} style={styles.backButton}>
          <Text style={styles.backButtonText}>‹ Back to Claim Detail</Text>
        </Pressable>
      </View>

      <View style={styles.formPanel}>
        <Text style={styles.sectionTitle}>Claim information</Text>
        <View style={[styles.fields, isMobile && styles.fieldsMobile]}>
          <Field label="Patient" value={patient} onChangeText={setPatient} />
          <Field
            label="Patient ID"
            value={patientId}
            onChangeText={setPatientId}
          />
          <Field
            label="Medical aid"
            value={medicalAid}
            onChangeText={setMedicalAid}
          />
          <Field
            label="Membership number"
            value={memberNumber}
            onChangeText={setMemberNumber}
          />
          <Field label="Date of service" value={date} onChangeText={setDate} />
          <Field
            label="Amount"
            value={amount}
            onChangeText={setAmount}
            keyboardType="decimal-pad"
          />
          <Field
            label="Procedure / tariff code"
            value={serviceCode}
            onChangeText={setServiceCode}
          />
          <Field
            label="Service description"
            value={serviceDescription}
            onChangeText={setServiceDescription}
          />
          <Field
            label="Diagnosis / ICD-10"
            value={diagnosisCode}
            onChangeText={setDiagnosisCode}
          />
          <Field
            label="Diagnosis"
            value={diagnosis}
            onChangeText={setDiagnosis}
          />
          <Field
            label="Submission reference"
            value={submissionReference}
            onChangeText={setSubmissionReference}
          />
        </View>

        <Text style={styles.sectionTitle}>Status</Text>
        <View style={styles.statusOptions}>
          {statuses.map((option) => (
            <Pressable
              key={option}
              accessibilityRole="button"
              accessibilityState={{ selected: status === option }}
              onPress={() => setStatus(option)}
              style={[
                styles.statusOption,
                status === option && styles.statusOptionSelected,
              ]}
            >
              <Text
                style={[
                  styles.statusText,
                  status === option && styles.statusTextSelected,
                ]}
              >
                {option}
              </Text>
            </Pressable>
          ))}
        </View>

        <View style={styles.actions}>
          <Pressable onPress={onCancel} style={styles.cancelButton}>
            <Text style={styles.cancelText}>Cancel</Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            disabled={!canSave}
            onPress={save}
            style={[styles.saveButton, !canSave && styles.disabledButton]}
          >
            <Text style={styles.saveText}>Save changes</Text>
          </Pressable>
        </View>
      </View>
    </ScrollView>
  );
}

function Field({
  label,
  value,
  onChangeText,
  keyboardType = "default",
}: {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  keyboardType?: "default" | "decimal-pad";
}) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        accessibilityLabel={label}
        keyboardType={keyboardType}
        onChangeText={onChangeText}
        style={styles.input}
        value={value}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  page: { width: "100%", maxWidth: 1000, alignSelf: "center", padding: 26 },
  header: {
    minHeight: 42,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    marginBottom: 18,
  },
  headerCopy: { flex: 1, minWidth: 0 },
  title: { color: "#193553", fontSize: 24, fontWeight: "800" },
  subtitle: { color: "#29435f", fontSize: 10, marginTop: 8 },
  backButton: { minHeight: 36, justifyContent: "center", paddingHorizontal: 8 },
  backButtonText: { color: "#0a55b2", fontSize: 10, fontWeight: "700" },
  formPanel: {
    backgroundColor: "#ffffff",
    borderColor: "#dce5ee",
    borderWidth: 1,
    borderRadius: 9,
    padding: 20,
  },
  sectionTitle: {
    color: "#29435f",
    fontSize: 12,
    fontWeight: "800",
    marginBottom: 10,
  },
  fields: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 14,
    marginBottom: 22,
  },
  fieldsMobile: { flexDirection: "column" },
  field: { width: "48%", minWidth: 0 },
  label: { color: "#8294a8", fontSize: 10, marginBottom: 6 },
  input: {
    minHeight: 38,
    borderWidth: 1,
    borderColor: "#dce5ee",
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 8,
    color: "#29435f",
    fontSize: 11,
  },
  statusOptions: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 6,
  },
  statusOption: {
    minHeight: 32,
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#dce5ee",
    borderRadius: 5,
    paddingHorizontal: 10,
  },
  statusOptionSelected: { borderColor: "#0a55b2", backgroundColor: "#eef5fb" },
  statusText: { color: "#526b83", fontSize: 9 },
  statusTextSelected: { color: "#0a55b2", fontWeight: "700" },
  actions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
    gap: 10,
    marginTop: 22,
  },
  cancelButton: {
    minHeight: 38,
    justifyContent: "center",
    paddingHorizontal: 10,
  },
  cancelText: { color: "#526b83", fontSize: 10, fontWeight: "700" },
  saveButton: {
    minHeight: 38,
    borderRadius: 7,
    backgroundColor: "#0a55b2",
    paddingHorizontal: 18,
    justifyContent: "center",
    alignItems: "center",
  },
  saveText: { color: "#ffffff", fontSize: 10, fontWeight: "700" },
  disabledButton: { opacity: 0.45 },
});
