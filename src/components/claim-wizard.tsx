import { useState } from "react";
import {
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    useWindowDimensions,
    View,
} from "react-native";

import type { Claim } from "@/data/claim-store";

export type SubmittedClaim = Claim;

type Patient = {
  id: string;
  name: string;
  medicalAid: string;
  memberNumber: string;
};

const patients: Patient[] = [
  {
    id: "P-00012345",
    name: "Thandiwe S. Mokoena",
    medicalAid: "Discovery Health",
    memberNumber: "1234567890",
  },
  {
    id: "P-00012344",
    name: "Lerato Dlamini",
    medicalAid: "Bonitas",
    memberNumber: "8874512301",
  },
  {
    id: "P-00012343",
    name: "Patric Ndlovu",
    medicalAid: "GEMS",
    memberNumber: "4500876192",
  },
  {
    id: "P-00012342",
    name: "Sipho Khumalo",
    medicalAid: "Momentum",
    memberNumber: "6634201187",
  },
  {
    id: "P-00012341",
    name: "Nomsa Molefe",
    medicalAid: "Discovery Health",
    memberNumber: "5521009348",
  },
];

const documents = [
  "Blood test results.pdf",
  "Referral letter.pdf",
  "Medical aid membership card.pdf",
];

const numberValue = (value: string) =>
  Number(value.replace(/^R\s*/i, "").replace(/,/g, ""));

export function ClaimWizard({
  claimNumber,
  onCancel,
  onSubmit,
}: {
  claimNumber: string;
  onCancel: () => void;
  onSubmit: (claim: SubmittedClaim) => void;
}) {
  const { width } = useWindowDimensions();
  const isMobile = width < 760;
  const [step, setStep] = useState(1);
  const [patientMode, setPatientMode] = useState<"existing" | "new">(
    "existing",
  );
  const [patientSearch, setPatientSearch] = useState("");
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [newPatient, setNewPatient] = useState({
    name: "",
    id: "",
    medicalAid: "",
    memberNumber: "",
  });
  const [date, setDate] = useState("07/09/2026");
  const [provider, setProvider] = useState("Dr. Practitioner");
  const [consultationType, setConsultationType] = useState("Consultation");
  const [diagnosis, setDiagnosis] = useState("I10 - Essential hypertension");
  const [tariffCode, setTariffCode] = useState("0190 - Consultation");
  const [description, setDescription] = useState(
    "General consultation and hypertension review",
  );
  const [units, setUnits] = useState("1");
  const [amount, setAmount] = useState("620.00");
  const [adjustment, setAdjustment] = useState("0.00");
  const [selectedDocuments, setSelectedDocuments] = useState<string[]>([]);
  const [documentReference, setDocumentReference] = useState("");

  const activePatient =
    patientMode === "existing"
      ? selectedPatient
      : {
          id: newPatient.id.trim(),
          name: newPatient.name.trim(),
          medicalAid: newPatient.medicalAid.trim(),
          memberNumber: newPatient.memberNumber.trim(),
        };
  const patientValid = Boolean(activePatient?.id && activePatient.name);
  const medicalAidValid = Boolean(
    activePatient?.medicalAid && activePatient.memberNumber,
  );
  const detailsValid = Boolean(
    date.trim() &&
    provider.trim() &&
    consultationType.trim() &&
    diagnosis.trim() &&
    tariffCode.trim() &&
    description.trim() &&
    Number(units) > 0 &&
    Number.isFinite(numberValue(amount)) &&
    numberValue(amount) > 0 &&
    Number.isFinite(numberValue(adjustment)) &&
    numberValue(adjustment) >= 0,
  );
  const canContinueFromPatient = patientValid && medicalAidValid;
  const total = Math.max(
    0,
    Number(units || 0) * numberValue(amount || "0") -
      numberValue(adjustment || "0"),
  );
  const formattedTotal = `R ${total.toFixed(2)}`;
  const matchingPatients = patients.filter((patient) =>
    `${patient.name} ${patient.id} ${patient.medicalAid}`
      .toLowerCase()
      .includes(patientSearch.trim().toLowerCase()),
  );

  function updateNewPatient(key: keyof typeof newPatient, value: string) {
    setNewPatient((current) => ({ ...current, [key]: value }));
  }

  function toggleDocument(document: string) {
    setSelectedDocuments((current) =>
      current.includes(document)
        ? current.filter((item) => item !== document)
        : [...current, document],
    );
  }

  function submitClaim() {
    if (!patientValid || !medicalAidValid || !detailsValid) return;
    const dateParts = date.split(/[/-]/);
    const submissionReference =
      dateParts.length === 3
        ? `BHF-${dateParts[2]}-${dateParts[1]}-${claimNumber.slice(-5)}`
        : `BHF-${claimNumber}`;
    onSubmit({
      number: claimNumber,
      patient: activePatient?.name ?? "",
      patientName: activePatient?.name ?? "",
      date,
      amount: formattedTotal,
      status: "Submitted",
      patientId: activePatient?.id ?? "",
      medicalAid: activePatient?.medicalAid ?? "",
      memberNumber: activePatient?.memberNumber ?? "",
      serviceCode: tariffCode.split(/\s[-–—]\s/)[0].trim(),
      serviceDescription: consultationType,
      diagnosisCode: diagnosis.split(/\s[-–—]\s/)[0].trim(),
      diagnosis:
        diagnosis
          .split(/\s[-–—]\s/)
          .slice(1)
          .join(" - ") || diagnosis,
      submissionReference,
      submittedAt: `${date} 10:15`,
    });
  }

  const validations = [
    ["Patient validated", patientValid],
    ["Medical aid validated", medicalAidValid],
    ["ICD-10 code valid", Boolean(diagnosis.trim())],
    ["Tariff code valid", Boolean(tariffCode.trim())],
    ["Required fields complete", detailsValid],
  ] as const;
  const readyToSubmit = validations.every(([, valid]) => valid);

  return (
    <View style={styles.wizard}>
      <Text style={styles.wizardTitle}>
        {step === 4 ? "Review & Submit Claim" : "Create Medical Claim"}
      </Text>
      <Text style={styles.stepSubtitle}>
        {step === 1 && "Step 1 of 4 • Select patient"}
        {step === 2 && "Step 2 of 4 • Diagnosis & service details"}
        {step === 3 && "Step 3 of 4 • Supporting documents"}
        {step === 4 && "Step 4 of 4 • Validate the claim before submission."}
      </Text>

      {step === 1 && (
        <View style={styles.stepPanel}>
          <Text style={styles.panelTitle}>Patient</Text>
          <View style={styles.segmentedControl}>
            {(["existing", "new"] as const).map((mode) => (
              <Pressable
                key={mode}
                accessibilityRole="button"
                accessibilityState={{ selected: patientMode === mode }}
                onPress={() => {
                  setPatientMode(mode);
                  setSelectedPatient(null);
                }}
                style={[
                  styles.segment,
                  patientMode === mode && styles.segmentSelected,
                ]}
              >
                <Text
                  style={[
                    styles.segmentText,
                    patientMode === mode && styles.segmentTextSelected,
                  ]}
                >
                  {mode === "existing"
                    ? "Select existing patient"
                    : "Enter new patient"}
                </Text>
              </Pressable>
            ))}
          </View>

          {patientMode === "existing" ? (
            <>
              <TextInput
                accessibilityLabel="Search patients"
                onChangeText={setPatientSearch}
                placeholder="Search by patient name or ID..."
                placeholderTextColor="#8294a8"
                style={styles.input}
              />
              <View style={styles.patientList}>
                {matchingPatients.map((patient) => (
                  <Pressable
                    key={patient.id}
                    accessibilityRole="button"
                    accessibilityState={{
                      selected: selectedPatient?.id === patient.id,
                    }}
                    onPress={() => setSelectedPatient(patient)}
                    style={[
                      styles.patientOption,
                      selectedPatient?.id === patient.id &&
                        styles.patientOptionSelected,
                    ]}
                  >
                    <View style={styles.patientCopy}>
                      <Text style={styles.patientName}>{patient.name}</Text>
                      <Text style={styles.patientMeta}>
                        {patient.id} • {patient.medicalAid} •{" "}
                        {patient.memberNumber}
                      </Text>
                    </View>
                    <Text style={styles.patientCheck}>
                      {selectedPatient?.id === patient.id
                        ? "Selected"
                        : "Select"}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </>
          ) : (
            <View style={[styles.formGrid, isMobile && styles.formGridMobile]}>
              <FormField
                label="Patient name"
                value={newPatient.name}
                onChangeText={(value) => updateNewPatient("name", value)}
              />
              <FormField
                label="Patient ID"
                value={newPatient.id}
                onChangeText={(value) => updateNewPatient("id", value)}
              />
              <FormField
                label="Medical aid"
                value={newPatient.medicalAid}
                onChangeText={(value) => updateNewPatient("medicalAid", value)}
              />
              <FormField
                label="Membership number"
                value={newPatient.memberNumber}
                onChangeText={(value) =>
                  updateNewPatient("memberNumber", value)
                }
              />
            </View>
          )}

          <WizardActions
            onCancel={onCancel}
            onBack={undefined}
            nextLabel="Next: Claim details"
            canContinue={canContinueFromPatient}
            onNext={() => setStep(2)}
          />
        </View>
      )}

      {step === 2 && (
        <>
          <View style={styles.selectedPatientPanel}>
            <Text style={styles.panelTitle}>Selected patient</Text>
            <Text style={styles.patientName}>{activePatient?.name}</Text>
            <Text style={styles.patientMeta}>
              {activePatient?.id} • {activePatient?.medicalAid} •{" "}
              {activePatient?.memberNumber}
            </Text>
          </View>
          <View style={styles.stepPanel}>
            <Text style={styles.panelTitle}>Claim details</Text>
            <View style={[styles.formGrid, isMobile && styles.formGridMobile]}>
              <FormField
                label="Date of service"
                value={date}
                onChangeText={setDate}
                width="third"
              />
              <FormField
                label="Provider"
                value={provider}
                onChangeText={setProvider}
                width="third"
              />
              <FormField
                label="Consultation type"
                value={consultationType}
                onChangeText={setConsultationType}
                width="third"
              />
              <FormField
                label="Diagnosis / ICD-10"
                value={diagnosis}
                onChangeText={setDiagnosis}
                width="half"
              />
              <FormField
                label="Procedure / tariff code"
                value={tariffCode}
                onChangeText={setTariffCode}
                width="half"
              />
              <FormField
                label="Claim line description"
                value={description}
                onChangeText={setDescription}
                width="full"
              />
              <FormField
                label="Units"
                value={units}
                onChangeText={setUnits}
                width="third"
                keyboardType="numeric"
              />
              <FormField
                label="Amount"
                value={amount}
                onChangeText={setAmount}
                width="third"
                keyboardType="decimal-pad"
                prefix="R"
              />
              <FormField
                label="Discount / adjustment"
                value={adjustment}
                onChangeText={setAdjustment}
                width="third"
                keyboardType="decimal-pad"
                prefix="R"
              />
            </View>
            <WizardActions
              onCancel={onCancel}
              onBack={() => setStep(1)}
              nextLabel="Next: Supporting documents"
              canContinue={detailsValid}
              onNext={() => setStep(3)}
            />
          </View>
        </>
      )}

      {step === 3 && (
        <View style={styles.stepPanel}>
          <Text style={styles.panelTitle}>Supporting documents</Text>
          <Text style={styles.supportingCopy}>
            Attach documents already on this patient record.
          </Text>
          <View style={styles.documentList}>
            {documents.map((document) => {
              const selected = selectedDocuments.includes(document);
              return (
                <Pressable
                  key={document}
                  accessibilityRole="checkbox"
                  accessibilityState={{ checked: selected }}
                  onPress={() => toggleDocument(document)}
                  style={styles.documentOption}
                >
                  <View
                    style={[
                      styles.checkbox,
                      selected && styles.checkboxSelected,
                    ]}
                  >
                    {selected && <Text style={styles.checkboxMark}>✓</Text>}
                  </View>
                  <Text style={styles.documentName}>{document}</Text>
                </Pressable>
              );
            })}
          </View>
          <FormField
            label="Reference or supporting note (optional)"
            value={documentReference}
            onChangeText={setDocumentReference}
          />
          <WizardActions
            onCancel={onCancel}
            onBack={() => setStep(2)}
            nextLabel="Next: Review"
            canContinue
            onNext={() => setStep(4)}
          />
        </View>
      )}

      {step === 4 && (
        <View style={[styles.reviewGrid, isMobile && styles.reviewGridMobile]}>
          <View
            style={[styles.summaryPanel, isMobile && styles.reviewPanelMobile]}
          >
            <Text style={styles.panelTitle}>Claim summary</Text>
            <SummaryItem
              label="Patient"
              value={`${activePatient?.name} • ${activePatient?.id}`}
            />
            <SummaryItem
              label="Medical aid"
              value={`${activePatient?.medicalAid} • ${activePatient?.memberNumber}`}
            />
            <SummaryItem label="Diagnosis" value={diagnosis} />
            <SummaryItem
              label="Service"
              value={`${tariffCode} • ${description}`}
            />
            <SummaryItem label="Date of service" value={date} />
            {selectedDocuments.length > 0 && (
              <SummaryItem
                label="Supporting documents"
                value={selectedDocuments.join(", ")}
              />
            )}
            {Boolean(documentReference.trim()) && (
              <SummaryItem label="Reference" value={documentReference.trim()} />
            )}
            <Text style={styles.amountLabel}>Claim amount</Text>
            <Text style={styles.claimTotal}>{formattedTotal}</Text>
            <View style={styles.wizardActionsSecondary}>
              <Pressable
                accessibilityRole="button"
                onPress={() => setStep(3)}
                style={styles.cancelButton}
              >
                <Text style={styles.cancelButtonText}>
                  Back to supporting documents
                </Text>
              </Pressable>
            </View>
          </View>
          <View
            style={[
              styles.validationPanel,
              isMobile && styles.reviewPanelMobile,
            ]}
          >
            <Text style={styles.panelTitle}>Validation</Text>
            {validations.map(([label, valid]) => (
              <View key={label} style={styles.validationRow}>
                <View
                  style={[
                    styles.validationMark,
                    valid && styles.validationMarkValid,
                  ]}
                >
                  {valid && <Text style={styles.validationCheck}>✓</Text>}
                </View>
                <Text
                  style={[
                    styles.validationText,
                    valid && styles.validationTextValid,
                  ]}
                >
                  {label}
                </Text>
              </View>
            ))}
            <View style={styles.submitArea}>
              <Pressable
                accessibilityRole="button"
                disabled={!readyToSubmit}
                onPress={submitClaim}
                style={[
                  styles.primaryButton,
                  styles.submitButton,
                  !readyToSubmit && styles.disabledButton,
                ]}
              >
                <Text style={styles.primaryButtonText}>Submit claim</Text>
              </Pressable>
              <Pressable onPress={onCancel} style={styles.cancelButton}>
                <Text style={styles.cancelButtonText}>Cancel claim</Text>
              </Pressable>
            </View>
          </View>
        </View>
      )}
    </View>
  );
}

function FormField({
  label,
  value,
  onChangeText,
  width = "full",
  keyboardType = "default",
  prefix,
}: {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  width?: "third" | "half" | "full";
  keyboardType?: "default" | "numeric" | "decimal-pad";
  prefix?: string;
}) {
  return (
    <View
      style={[
        styles.field,
        width === "third" && styles.fieldThird,
        width === "half" && styles.fieldHalf,
        width === "full" && styles.fieldFull,
      ]}
    >
      <Text style={styles.fieldLabel}>{label}</Text>
      <View style={styles.inputWrap}>
        {prefix ? <Text style={styles.inputPrefix}>{prefix}</Text> : null}
        <TextInput
          accessibilityLabel={label}
          keyboardType={keyboardType}
          onChangeText={onChangeText}
          placeholder={label}
          placeholderTextColor="#8294a8"
          style={[styles.input, prefix && styles.prefixedInput]}
          value={value}
        />
      </View>
    </View>
  );
}

function WizardActions({
  onCancel,
  onBack,
  nextLabel,
  canContinue,
  onNext,
  secondary = false,
}: {
  onCancel: () => void;
  onBack?: () => void;
  nextLabel: string;
  canContinue: boolean;
  onNext: () => void;
  secondary?: boolean;
}) {
  return (
    <View
      style={[styles.wizardActions, secondary && styles.wizardActionsSecondary]}
    >
      <Pressable onPress={onCancel} style={styles.cancelButton}>
        <Text style={styles.cancelButtonText}>Cancel claim</Text>
      </Pressable>
      <View style={styles.actionRight}>
        {onBack && (
          <Pressable onPress={onBack} style={styles.cancelButton}>
            <Text style={styles.cancelButtonText}>Back</Text>
          </Pressable>
        )}
        {!secondary && (
          <Pressable
            accessibilityRole="button"
            disabled={!canContinue}
            onPress={onNext}
            style={[
              styles.primaryButton,
              !canContinue && styles.disabledButton,
            ]}
          >
            <Text style={styles.primaryButtonText}>{nextLabel}</Text>
          </Pressable>
        )}
        {secondary && (
          <Pressable onPress={onNext} style={styles.cancelButton}>
            <Text style={styles.cancelButtonText}>{nextLabel}</Text>
          </Pressable>
        )}
      </View>
    </View>
  );
}

function SummaryItem({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.summaryItem}>
      <Text style={styles.summaryLabel}>{label}</Text>
      <Text style={styles.summaryValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wizard: { flex: 1 },
  wizardTitle: { color: "#193553", fontSize: 24, fontWeight: "800" },
  stepSubtitle: {
    color: "#29435f",
    fontSize: 10,
    marginTop: 10,
    marginBottom: 18,
  },
  stepPanel: {
    backgroundColor: "#ffffff",
    borderColor: "#dce5ee",
    borderWidth: 1,
    borderRadius: 9,
    padding: 16,
    minHeight: 430,
  },
  panelTitle: {
    color: "#29435f",
    fontSize: 12,
    fontWeight: "800",
    marginBottom: 8,
  },
  segmentedControl: {
    flexDirection: "row",
    alignSelf: "flex-start",
    borderWidth: 1,
    borderColor: "#dce5ee",
    borderRadius: 6,
    overflow: "hidden",
    marginBottom: 14,
  },
  segment: {
    minHeight: 36,
    paddingHorizontal: 14,
    justifyContent: "center",
    backgroundColor: "#ffffff",
  },
  segmentSelected: { backgroundColor: "#e8f2fc" },
  segmentText: { color: "#526b83", fontSize: 10 },
  segmentTextSelected: { color: "#0a55b2", fontWeight: "700" },
  input: {
    minHeight: 34,
    borderWidth: 1,
    borderColor: "#dce5ee",
    borderRadius: 6,
    paddingHorizontal: 9,
    paddingVertical: 6,
    color: "#29435f",
    backgroundColor: "#ffffff",
    fontSize: 10,
  },
  patientList: {
    marginTop: 12,
    borderWidth: 1,
    borderColor: "#dce5ee",
    borderRadius: 7,
    overflow: "hidden",
  },
  patientOption: {
    minHeight: 54,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#e8eef4",
  },
  patientOptionSelected: {
    backgroundColor: "#eef5fb",
    borderLeftColor: "#0a55b2",
    borderLeftWidth: 3,
  },
  patientCopy: { flex: 1, minWidth: 0 },
  patientName: { color: "#29435f", fontSize: 10, fontWeight: "700" },
  patientMeta: { color: "#8294a8", fontSize: 9, marginTop: 4 },
  patientCheck: { color: "#0a55b2", fontSize: 9, fontWeight: "700" },
  selectedPatientPanel: {
    minHeight: 82,
    backgroundColor: "#ffffff",
    borderColor: "#dce5ee",
    borderWidth: 1,
    borderRadius: 9,
    padding: 14,
    marginBottom: 18,
  },
  formGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 14,
  },
  formGridMobile: { flexDirection: "column" },
  field: { minWidth: 0 },
  fieldThird: { width: "32%" },
  fieldHalf: { width: "49%" },
  fieldFull: { width: "100%" },
  fieldLabel: { color: "#8294a8", fontSize: 9, marginBottom: 5 },
  inputWrap: { position: "relative", justifyContent: "center" },
  inputPrefix: {
    position: "absolute",
    left: 10,
    zIndex: 1,
    color: "#29435f",
    fontSize: 10,
  },
  prefixedInput: { paddingLeft: 24 },
  wizardActions: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 10,
    marginTop: "auto",
    paddingTop: 26,
  },
  wizardActionsSecondary: { marginTop: 24, paddingTop: 10 },
  actionRight: { flexDirection: "row", alignItems: "center", gap: 10 },
  primaryButton: {
    minHeight: 38,
    minWidth: 128,
    borderRadius: 7,
    backgroundColor: "#0a55b2",
    paddingHorizontal: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  primaryButtonText: { color: "#ffffff", fontSize: 10, fontWeight: "700" },
  cancelButton: {
    minHeight: 36,
    justifyContent: "center",
    paddingHorizontal: 10,
  },
  cancelButtonText: { color: "#526b83", fontSize: 10, fontWeight: "700" },
  documentList: {
    borderWidth: 1,
    borderColor: "#dce5ee",
    borderRadius: 7,
    marginTop: 14,
    overflow: "hidden",
  },
  supportingCopy: { color: "#8294a8", fontSize: 10, marginTop: 4 },
  documentOption: {
    minHeight: 42,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#e8eef4",
  },
  checkbox: {
    width: 16,
    height: 16,
    borderWidth: 1,
    borderColor: "#a9bacb",
    borderRadius: 3,
    alignItems: "center",
    justifyContent: "center",
  },
  checkboxSelected: { borderColor: "#0a55b2", backgroundColor: "#0a55b2" },
  checkboxMark: { color: "#ffffff", fontSize: 10, fontWeight: "800" },
  documentName: { color: "#29435f", fontSize: 10 },
  reviewGrid: { flex: 1, flexDirection: "row", gap: 22 },
  reviewGridMobile: { flexDirection: "column", gap: 14 },
  summaryPanel: {
    flex: 2,
    minHeight: 470,
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#dce5ee",
    borderRadius: 9,
    padding: 16,
  },
  validationPanel: {
    flex: 1,
    minWidth: 220,
    minHeight: 470,
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#dce5ee",
    borderRadius: 9,
    padding: 16,
  },
  reviewPanelMobile: {
    flex: undefined,
    width: "100%",
    minWidth: 0,
    minHeight: 0,
  },
  summaryItem: { marginHorizontal: 8, marginBottom: 18 },
  summaryLabel: {
    color: "#29435f",
    fontSize: 10,
    fontWeight: "800",
    marginBottom: 5,
  },
  summaryValue: { color: "#29435f", fontSize: 10 },
  amountLabel: {
    color: "#29435f",
    fontSize: 10,
    fontWeight: "800",
    marginLeft: 8,
    marginTop: 4,
  },
  claimTotal: {
    color: "#0a55b2",
    fontSize: 22,
    fontWeight: "800",
    marginLeft: 8,
    marginTop: 2,
  },
  validationRow: {
    minHeight: 30,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  validationMark: {
    width: 15,
    height: 15,
    borderWidth: 1,
    borderColor: "#a9bacb",
    borderRadius: 3,
    alignItems: "center",
    justifyContent: "center",
  },
  validationMarkValid: { backgroundColor: "#e8f5f1", borderColor: "#70a68f" },
  validationCheck: { color: "#46836e", fontSize: 10, fontWeight: "800" },
  validationText: { color: "#8294a8", fontSize: 10 },
  validationTextValid: { color: "#29435f", fontWeight: "700" },
  submitArea: { marginTop: "auto", paddingTop: 18, gap: 8 },
  submitButton: { width: "100%" },
  disabledButton: { opacity: 0.45 },
  pressed: { opacity: 0.78 },
});
