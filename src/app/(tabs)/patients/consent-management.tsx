import { router, useLocalSearchParams } from "expo-router";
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
import { SafeAreaView } from "react-native-safe-area-context";

import { DashboardSidebar } from "@/components/dashboard-sidebar";
import { DashboardTopBar } from "@/components/dashboard-topbar";

const MaxContentWidth = 1180;
const FontSizes = { heading: 24, caption: 12 };

type ConsentStatus = "Granted" | "Not granted";
type ConsentRecord = {
  id: number;
  patient: string;
  type: string;
  status: ConsentStatus;
  recorded: string;
};

const initialRecords: ConsentRecord[] = [
  {
    id: 1,
    patient: "Thandiwe S. Mokoena",
    type: "Healthcare processing",
    status: "Granted",
    recorded: "02 Sep 2026",
  },
  {
    id: 2,
    patient: "Thandiwe S. Mokoena",
    type: "Claim submission",
    status: "Granted",
    recorded: "02 Sep 2026",
  },
  {
    id: 3,
    patient: "Thandiwe S. Mokoena",
    type: "Research / analytics",
    status: "Not granted",
    recorded: "02 Sep 2026",
  },
];

function firstParam(value?: string | string[]) {
  return Array.isArray(value) ? value[0] : value;
}

export default function ConsentManagementScreen() {
  const params = useLocalSearchParams<{
    patient?: string | string[];
    patientId?: string | string[];
  }>();
  const patient = firstParam(params.patient) ?? "Thandiwe S. Mokoena";
  const patientId = firstParam(params.patientId) ?? "P-00012345";
  const { width } = useWindowDimensions();
  const isMobile = width < 760;
  const [records, setRecords] = useState(() =>
    initialRecords.map((record) => ({ ...record, patient })),
  );
  const [recording, setRecording] = useState(false);
  const [consentType, setConsentType] = useState("");
  const [status, setStatus] = useState<ConsentStatus>("Granted");
  const [error, setError] = useState("");

  function saveConsent() {
    const type = consentType.trim();
    if (!type) {
      setError("Enter a consent type.");
      return;
    }
    setRecords((current) => [
      {
        id:
          current.reduce((maxId, record) => Math.max(maxId, record.id), 0) + 1,
        patient,
        type,
        status,
        recorded: "27 Sep 2026",
      },
      ...current,
    ]);
    setConsentType("");
    setError("");
    setRecording(false);
  }

  return (
    <View style={styles.page}>
      <SafeAreaView style={styles.safeArea}>
        <DashboardTopBar />
        <View style={styles.layout}>
          <DashboardSidebar active="Patients" />
          <ScrollView
            style={styles.content}
            contentContainerStyle={[
              styles.container,
              isMobile && styles.containerMobile,
            ]}
          >
            <View
              style={[styles.pageHeader, isMobile && styles.pageHeaderMobile]}
            >
              <View style={styles.headerCopy}>
                <Text style={styles.title}>Consent Management</Text>
                <Text style={styles.subtitle}>
                  {patient} • {patientId}
                </Text>
              </View>
              <View
                style={[
                  styles.headerActions,
                  isMobile && styles.headerActionsMobile,
                ]}
              >
                <Pressable
                  accessibilityRole="button"
                  onPress={() => router.navigate("/patients/patient-profile")}
                  style={[styles.backButton, isMobile && styles.mobileButton]}
                >
                  <Text style={styles.backButtonText}>‹ Patient profile</Text>
                </Pressable>
                <Pressable
                  accessibilityRole="button"
                  onPress={() => {
                    setError("");
                    setRecording((current) => !current);
                  }}
                  style={[
                    styles.primaryButton,
                    isMobile && styles.mobilePrimaryButton,
                  ]}
                >
                  <Text
                    style={[
                      styles.primaryButtonText,
                      isMobile && styles.mobilePrimaryButtonText,
                    ]}
                  >
                    {recording ? "Cancel" : "+ Record consent"}
                  </Text>
                </Pressable>
              </View>
            </View>

            {recording && (
              <View style={styles.recordPanel}>
                <Text style={styles.panelTitle}>Record patient consent</Text>
                <Text style={styles.fieldLabel}>Consent type</Text>
                <TextInput
                  accessibilityLabel="Consent type"
                  onChangeText={(value) => {
                    setConsentType(value);
                    setError("");
                  }}
                  placeholder="e.g. Healthcare processing"
                  placeholderTextColor="#8294a8"
                  style={styles.input}
                  value={consentType}
                />
                <Text style={[styles.fieldLabel, styles.statusLabel]}>
                  Status
                </Text>
                <View
                  style={[
                    styles.statusOptions,
                    isMobile && styles.statusOptionsMobile,
                  ]}
                >
                  {(["Granted", "Not granted"] as const).map((option) => (
                    <Pressable
                      key={option}
                      accessibilityRole="button"
                      accessibilityState={{ selected: status === option }}
                      onPress={() => setStatus(option)}
                      style={[
                        styles.statusOption,
                        isMobile && styles.statusOptionMobile,
                        status === option && styles.statusOptionSelected,
                      ]}
                    >
                      <Text
                        style={[
                          styles.statusOptionText,
                          status === option && styles.statusOptionTextSelected,
                        ]}
                      >
                        {option}
                      </Text>
                    </Pressable>
                  ))}
                </View>
                {error ? <Text style={styles.errorText}>{error}</Text> : null}
                <Pressable
                  accessibilityRole="button"
                  onPress={saveConsent}
                  style={[
                    styles.primaryButton,
                    isMobile && styles.mobileFormPrimaryButton,
                  ]}
                >
                  <Text
                    style={[
                      styles.primaryButtonText,
                      isMobile && styles.mobilePrimaryButtonText,
                    ]}
                  >
                    Save consent
                  </Text>
                </Pressable>
              </View>
            )}

            <View style={styles.tablePanel}>
              <Text style={styles.panelTitle}>Patient consent records</Text>
              <View style={styles.table}>
                <View style={styles.tableHeader}>
                  <Text
                    style={[
                      styles.cell,
                      styles.patientColumn,
                      styles.tableHeaderText,
                    ]}
                  >
                    Patient
                  </Text>
                  <Text
                    style={[
                      styles.cell,
                      styles.typeColumn,
                      styles.tableHeaderText,
                    ]}
                  >
                    Consent type
                  </Text>
                  <Text
                    style={[
                      styles.cell,
                      styles.statusColumn,
                      styles.tableHeaderText,
                    ]}
                  >
                    Status
                  </Text>
                  <Text
                    style={[
                      styles.cell,
                      styles.recordedColumn,
                      styles.tableHeaderText,
                    ]}
                  >
                    Recorded
                  </Text>
                </View>
                {records.map((record) => (
                  <View key={record.id} style={styles.tableRow}>
                    <Text style={[styles.cell, styles.patientColumn]}>
                      {record.patient}
                    </Text>
                    <Text style={[styles.cell, styles.typeColumn]}>
                      {record.type}
                    </Text>
                    <Text style={[styles.cell, styles.statusColumn]}>
                      {record.status}
                    </Text>
                    <Text style={[styles.cell, styles.recordedColumn]}>
                      {record.recorded}
                    </Text>
                  </View>
                ))}
              </View>
            </View>
          </ScrollView>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: "#f4f8fb" },
  safeArea: { flex: 1 },
  layout: { flex: 1, flexDirection: "row" },
  content: { flex: 1 },
  container: {
    width: "100%",
    maxWidth: MaxContentWidth,
    alignSelf: "center",
    padding: 26,
    flexGrow: 1,
  },
  containerMobile: { padding: 16 },
  pageHeader: {
    minHeight: 42,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    marginBottom: 22,
  },
  pageHeaderMobile: { alignItems: "flex-start", flexDirection: "column" },
  headerCopy: { flex: 1, minWidth: 0 },
  title: { color: "#193553", fontSize: FontSizes.heading, fontWeight: "800" },
  subtitle: { color: "#8294a8", fontSize: FontSizes.caption, marginTop: 6 },
  headerActions: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    gap: 10,
  },
  headerActionsMobile: {
    width: "100%",
    justifyContent: "space-between",
  },
  backButton: { minHeight: 36, justifyContent: "center", paddingHorizontal: 8 },
  mobileButton: { minHeight: 44, paddingHorizontal: 8 },
  backButtonText: {
    color: "#0a55b2",
    fontSize: FontSizes.caption,
    fontWeight: "700",
  },
  primaryButton: {
    minHeight: 38,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 16,
    borderRadius: 7,
    backgroundColor: "#0a55b2",
  },
  mobilePrimaryButton: { minHeight: 44, flex: 1, borderRadius: 7 },
  mobileFormPrimaryButton: { minHeight: 44, width: "100%", borderRadius: 7 },
  primaryButtonText: {
    color: "#ffffff",
    fontSize: FontSizes.caption,
    fontWeight: "700",
  },
  mobilePrimaryButtonText: { fontSize: FontSizes.caption },
  tablePanel: {
    flex: 1,
    minHeight: 430,
    backgroundColor: "#ffffff",
    borderColor: "#dce5ee",
    borderWidth: 1,
    borderRadius: 9,
    padding: 14,
  },
  panelTitle: {
    color: "#29435f",
    fontSize: 12,
    fontWeight: "800",
    marginBottom: 10,
  },
  table: {
    width: "100%",
    minWidth: 0,
    borderWidth: 1,
    borderColor: "#dce5ee",
    borderRadius: 6,
    overflow: "hidden",
  },
  tableHeader: {
    minHeight: 32,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f1f6fa",
    borderBottomWidth: 1,
    borderBottomColor: "#dce5ee",
  },
  tableRow: {
    minHeight: 32,
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#e8eef4",
  },
  cell: {
    flexShrink: 1,
    minWidth: 0,
    paddingHorizontal: 9,
    color: "#29435f",
    fontSize: 10,
  },
  patientColumn: { flex: 1.4 },
  typeColumn: { flex: 1.4 },
  statusColumn: { flex: 1.5 },
  recordedColumn: { flex: 1.4 },
  tableHeaderText: { color: "#8294a8", fontSize: 8, fontWeight: "700" },
  recordPanel: {
    marginBottom: 18,
    padding: 18,
    backgroundColor: "#ffffff",
    borderColor: "#dce5ee",
    borderWidth: 1,
    borderRadius: 8,
  },
  fieldLabel: { color: "#8294a8", fontSize: 9, marginBottom: 6 },
  input: {
    minHeight: 36,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: "#dce5ee",
    borderRadius: 6,
    color: "#29435f",
    fontSize: 10,
  },
  statusLabel: { marginTop: 16 },
  statusOptions: { flexDirection: "row", gap: 8, marginBottom: 14 },
  statusOptionsMobile: { flexWrap: "wrap" },
  statusOption: {
    minHeight: 34,
    justifyContent: "center",
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: "#dce5ee",
    borderRadius: 6,
  },
  statusOptionMobile: { minHeight: 44 },
  statusOptionSelected: { borderColor: "#0a55b2", backgroundColor: "#eef5fb" },
  statusOptionText: { color: "#8294a8", fontSize: 10 },
  statusOptionTextSelected: { color: "#0a55b2", fontWeight: "700" },
  errorText: { color: "#a43d35", fontSize: 10, marginBottom: 10 },
});
