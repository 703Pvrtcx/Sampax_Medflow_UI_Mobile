import { router } from "expo-router";
import { useState } from "react";
import {
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { DashboardSidebar } from "@/components/dashboard-sidebar";
import { DashboardTopBar } from "@/components/dashboard-topbar";
import { useMockUser } from "@/components/mock-user-context";
import { WorkspaceButton, WorkspaceInput } from "@/components/workspace-controls";
import { receptionistApi } from "@/data/receptionist-store";
import { FontSizes, MaxContentWidth, ReceptionistFontSizes } from "@/constants/theme";

const fields = [
  ["First name *", "Thandiwe"],
  ["Surname *", "Mokoena"],
  ["Date of birth *", "14/05/1986"],
  ["ID / passport number *", "860514..."],
  ["Mobile number", "082 123 4567"],
  ["Email", "patient@email.com"],
  ["Gender", "Female"],
  ["Preferred language", "English"],
  ["Blood group", "O+"],
  ["Medical aid", "Discovery Health"],
  ["Membership number", "1234567890"],
];

const fieldRows = Array.from(
  { length: Math.ceil(fields.length / 2) },
  (_, index) => fields.slice(index * 2, index * 2 + 2),
);

export default function RegisterPatientScreen() {
  const { role } = useMockUser();
  const isReceptionist = role === "Receptionist";
  const [patientConsent, setPatientConsent] = useState(false);
  const [claimConsent, setClaimConsent] = useState(false);
  const [formData, setFormData] = useState<Record<string, string>>(() =>
    Object.fromEntries(fields),
  );
  const [error, setError] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  async function savePatient() {
    const firstName = formData["First name *"].trim();
    const surname = formData["Surname *"].trim();
    if (!firstName || !surname) {
      setError("Enter the patient's first name and surname.");
      return;
    }

    const [day, month, year] = formData["Date of birth *"].split("/");
    if (!day || !month || !year || year.length !== 4) {
      setError("Enter the date of birth as DD/MM/YYYY.");
      return;
    }

    setIsSaving(true);
    setError("");
    try {
      await receptionistApi.createPatient({
        name: `${firstName} ${surname}`,
        dateOfBirth: `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`,
        medicalAid: formData["Medical aid"] || "Not provided",
      });
      router.replace("/patients");
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Unable to save patient.",
      );
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <View style={styles.page}>
      <SafeAreaView style={styles.safeArea}>
        <DashboardTopBar />
        <View style={styles.layout}>
          <DashboardSidebar active="Patients" />
          <View style={styles.content}>
            <ScrollView contentContainerStyle={styles.body}>
              <View style={styles.pageHeader}>
                <Text style={[styles.title, isReceptionist && styles.receptionistTitle]}>Register Patient</Text>
                <Pressable
                  accessibilityRole="button"
                  onPress={() => router.navigate("/patients")}
                  style={styles.backButton}
                >
                  <Text style={[styles.backButtonText, isReceptionist && styles.receptionistCaption]}>‹ Back to Patients</Text>
                </Pressable>
              </View>
              <Text style={[styles.subtitle, isReceptionist && styles.receptionistBody]}>
                Create a patient record. Required fields are marked *.
              </Text>
              <View style={styles.formCard}>
                <Text style={[styles.sectionTitle, isReceptionist && styles.receptionistSection]}>
                  Patient information
                </Text>
                <View style={styles.fieldsGrid}>
                  {fieldRows.map((row, rowIndex) => (
                    <View key={rowIndex} style={styles.fieldsRow}>
                      {row.map(([label]) => (
                        <View key={label} style={styles.field}>
                          <Text style={[styles.label, isReceptionist && styles.receptionistCaption]}>{label}</Text>
                          <WorkspaceInput
                            large={isReceptionist}
                            style={[
                              styles.input,
                              isReceptionist && styles.receptionistInput,
                            ]}
                            value={formData[label] ?? ""}
                            onChangeText={(value) => {
                              setFormData((current) => ({
                                ...current,
                                [label]: value,
                              }));
                              setError("");
                            }}
                          />
                        </View>
                      ))}
                      {row.length === 1 && <View style={styles.field} />}
                    </View>
                  ))}
                </View>
                <Text style={[styles.consentTitle, isReceptionist && styles.receptionistSection]}>Consent</Text>
                <Checkbox
                  checked={patientConsent}
                  onPress={() => setPatientConsent((value) => !value)}
                  label="Patient consent captured for healthcare processing"
                />
                <Checkbox
                  checked={claimConsent}
                  onPress={() => setClaimConsent((value) => !value)}
                  label="Patient consent captured for claim submission"
                />
                {error ? <Text style={styles.error}>{error}</Text> : null}
                <WorkspaceButton
                  label={isSaving ? "Saving..." : "Save patient"}
                  large={isReceptionist}
                  disabled={isSaving}
                  style={[
                    styles.saveButton,
                    isReceptionist && styles.receptionistButton,
                  ]}
                  onPress={savePatient}
                />
              </View>
            </ScrollView>
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
}

function Checkbox({
  checked,
  label,
  onPress,
}: {
  checked: boolean;
  label: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      style={styles.checkboxRow}
      onPress={onPress}
      accessibilityRole="checkbox"
      accessibilityState={{ checked }}
    >
      <View style={[styles.checkboxBox, checked && styles.checkboxBoxChecked]}>
        {checked && <Text style={styles.checkboxMark}>✓</Text>}
      </View>
      <Text style={styles.checkboxText}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: "#f7faff" },
  safeArea: { flex: 1 },
  layout: { flex: 1, flexDirection: "row" },
  content: { flex: 1 },
  body: {
    width: "100%",
    maxWidth: MaxContentWidth,
    alignSelf: "center",
    padding: 26,
  },
  pageHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  title: { color: "#193553", fontSize: FontSizes.heading, fontWeight: "800" },
  backButton: { minHeight: 36, justifyContent: "center", paddingHorizontal: 8 },
  backButtonText: {
    color: "#0a55b2",
    fontSize: FontSizes.body,
    fontWeight: "700",
  },
  subtitle: { color: "#29435f", fontSize: FontSizes.body, marginTop: 8 },
  formCard: {
    backgroundColor: "#ffffff",
    borderColor: "#dce5ee",
    borderWidth: 1,
    borderRadius: 9,
    padding: 22,
    marginTop: 18,
  },
  sectionTitle: {
    color: "#29435f",
    fontSize: FontSizes.section,
    fontWeight: "800",
  },
  fieldsGrid: {
    rowGap: 16,
    marginTop: 2,
  },
  fieldsRow: {
    flexDirection: "row",
    columnGap: 22,
    rowGap: 16,
  },
  field: { flex: 1, marginTop: 2 },
  label: { color: "#8294a8", fontSize: FontSizes.label, marginBottom: 6 },
  input: {
    height: 32,
    borderColor: "#dce5ee",
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 10,
    color: "#29435f",
    fontSize: FontSizes.body,
  },
  consentTitle: {
    color: "#29435f",
    fontSize: FontSizes.section,
    fontWeight: "800",
    marginTop: 22,
    marginBottom: 12,
  },
  checkboxRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 12,
  },
  checkboxBox: {
    width: 15,
    height: 15,
    borderColor: "#a9bacb",
    borderWidth: 1,
    borderRadius: 3,
    alignItems: "center",
    justifyContent: "center",
  },
  checkboxBoxChecked: { backgroundColor: "#0751aa", borderColor: "#0751aa" },
  checkboxMark: {
    color: "#ffffff",
    fontSize: 11,
    lineHeight: 13,
    fontWeight: "800",
  },
  checkboxText: { color: "#29435f", fontSize: FontSizes.body },
  receptionistTitle: { fontSize: ReceptionistFontSizes.heading },
  receptionistBody: { fontSize: ReceptionistFontSizes.body, lineHeight: 22 },
  receptionistSection: { fontSize: ReceptionistFontSizes.section },
  receptionistCaption: { fontSize: ReceptionistFontSizes.caption },
  receptionistInput: {
    minHeight: 44,
    fontSize: ReceptionistFontSizes.body,
  },
  receptionistButton: { minHeight: 44, paddingVertical: 8 },
  error: { color: "#a43d35", fontSize: 14, marginTop: 12 },
  saveButton: {
    alignSelf: "flex-end",
    backgroundColor: "#0751aa",
    borderRadius: 6,
    paddingHorizontal: 34,
    paddingVertical: 10,
    marginTop: 28,
  },
  saveButtonText: {
    color: "#ffffff",
    fontSize: FontSizes.body,
    fontWeight: "700",
  },
});
