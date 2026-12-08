import { router } from "expo-router";
import { useState } from "react";
import {
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    useWindowDimensions,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { DashboardSidebar } from "@/components/dashboard-sidebar";
import { DashboardTopBar } from "@/components/dashboard-topbar";
import { useMockUser } from "@/components/mock-user-context";
import { WorkspaceButton, WorkspaceInput } from "@/components/workspace-controls";
import { useReceptionistData } from "@/hooks/use-receptionist-data";
import { FontSizes, MaxContentWidth, ReceptionistFontSizes } from "@/constants/theme";

const columns = [
  "Patient ID",
  "Patient",
  "Date of birth",
  "Medical aid",
  "Status",
];
const columnWeights = [1.25, 1.7, 1.35, 1.6, 1];

export default function PatientsScreen() {
  const { role } = useMockUser();
  const { patients } = useReceptionistData();
  const isReceptionist = role === "Receptionist";
  const { width } = useWindowDimensions();
  const isMobile = width < 760;
  const [query, setQuery] = useState("");
  const filteredPatients = patients.filter((patient) =>
    [patient.name, patient.id, patient.medicalAid]
      .join(" ")
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );

  return (
    <View style={styles.page}>
      <SafeAreaView style={styles.safeArea}>
        <DashboardTopBar />
        <View style={styles.layout}>
          <DashboardSidebar active="Patients" />
          <View style={styles.content}>
            <ScrollView
              contentContainerStyle={[
                styles.body,
                isMobile && styles.bodyMobile,
              ]}
            >
              <View
                style={[styles.headingRow, isMobile && styles.headingRowMobile]}
              >
                <Text style={[
                  styles.title,
                  isMobile && styles.titleMobile,
                  isReceptionist && styles.receptionistTitle,
                ]}>
                  Patients
                </Text>
                <WorkspaceButton
                  label="+ Register patient"
                  onPress={() => router.navigate("/patients/register-patient")}
                  large={isReceptionist}
                  style={[
                    styles.registerButton,
                    isMobile && styles.registerButtonMobile,
                  ]}
                />
              </View>
              <Text style={[
                styles.searchLabel,
                isMobile && styles.searchLabelMobile,
                isReceptionist && styles.receptionistSearchLabel,
              ]}>
                Search by name, ID or medical aid
              </Text>
              <WorkspaceInput
                accessibilityLabel="Search patients by name, ID or medical aid"
                large={isReceptionist}
                value={query}
                onChangeText={setQuery}
                style={[
                  styles.searchInput,
                  isMobile && styles.searchInputMobile,
                  isReceptionist && styles.receptionistSearchInput,
                ]}
                placeholder="Search patients..."
              />
              {isMobile ? (
                <View style={styles.patientCardList}>
                  {filteredPatients.map((patient) => (
                    <Pressable
                      key={patient.id}
                      style={({ pressed }) => [
                        styles.patientCard,
                        pressed && styles.patientCardPressed,
                      ]}
                      onPress={() => router.navigate("/patients/patient-profile")}
                      accessibilityRole="button"
                      accessibilityLabel={`Open ${patient.name} profile`}
                    >
                      <View style={styles.patientCardHeading}>
                        <View style={styles.patientCardIdentity}>
                          <Text style={[styles.patientCardName, isReceptionist && styles.receptionistBody]}>
                            {patient.name}
                          </Text>
                          <Text style={[styles.patientCardId, isReceptionist && styles.receptionistCaption]}>{patient.id}</Text>
                        </View>
                        <Text
                          style={[
                            styles.patientStatus,
                            isReceptionist && styles.receptionistCaption,
                            patient.status === "Inactive" &&
                              styles.patientStatusInactive,
                          ]}
                        >
                          {patient.status}
                        </Text>
                      </View>
                      <View style={styles.patientCardDetails}>
                        <View style={styles.patientCardDetail}>
                          <Text style={[styles.patientCardLabel, isReceptionist && styles.receptionistCaption]}>
                            Date of birth
                          </Text>
                          <Text style={[styles.patientCardValue, isReceptionist && styles.receptionistCaption]}>
                            {patient.dateOfBirth}
                          </Text>
                        </View>
                        <View style={styles.patientCardDetail}>
                          <Text style={[styles.patientCardLabel, isReceptionist && styles.receptionistCaption]}>Medical aid</Text>
                          <Text style={[styles.patientCardValue, isReceptionist && styles.receptionistCaption]}>
                            {patient.medicalAid}
                          </Text>
                        </View>
                      </View>
                      <Text style={[styles.patientCardAction, isReceptionist && styles.receptionistCaption]}>View profile ›</Text>
                    </Pressable>
                  ))}
                </View>
              ) : (
                <View style={styles.tableCard}>
                  <View style={styles.table}>
                    <View style={styles.tableHeader}>
                      {columns.map((column, index) => (
                        <Text
                          key={column}
                          style={[
                            styles.headerCell,
                            isReceptionist && styles.receptionistCaption,
                            { flex: columnWeights[index] },
                          ]}
                        >
                          {column}
                        </Text>
                      ))}
                    </View>
                    {filteredPatients.map((patient) => (
                      <Pressable
                      key={patient.id}
                        style={styles.tableRow}
                        onPress={() => router.navigate("/patients/patient-profile")}
                        accessibilityRole="button"
                      accessibilityLabel={`Open ${patient.name} profile`}
                      >
                      {[patient.id, patient.name, patient.dateOfBirth, patient.medicalAid, patient.status].map((value, index) => (
                          <Text
                            key={`${patient.id}-${index}`}
                            style={[
                              styles.cell,
                              isReceptionist && styles.receptionistCaption,
                              { flex: columnWeights[index] },
                              index === 4 &&
                                value === "Inactive" &&
                                styles.inactiveCell,
                            ]}
                          >
                            {value}
                          </Text>
                        ))}
                      </Pressable>
                    ))}
                  </View>
                </View>
              )}
              {filteredPatients.length === 0 ? (
                <Text style={[styles.emptyResults, isReceptionist && styles.receptionistBody]}>
                  No patients match your search.
                </Text>
              ) : null}
            </ScrollView>
          </View>
        </View>
      </SafeAreaView>
    </View>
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
  bodyMobile: { padding: 16 },
  headingRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  headingRowMobile: { flexWrap: "wrap", rowGap: 12 },
  title: { color: "#193553", fontSize: FontSizes.heading, fontWeight: "800" },
  titleMobile: { width: "100%", fontSize: 22 },
  receptionistTitle: { fontSize: ReceptionistFontSizes.heading },
  registerButton: {
    backgroundColor: "#0751aa",
    borderRadius: 6,
    paddingHorizontal: 28,
    paddingVertical: 10,
  },
  registerButtonMobile: {
    width: "100%",
    minHeight: 44,
    alignItems: "center",
    justifyContent: "center",
  },
  registerButtonText: {
    color: "#ffffff",
    fontSize: FontSizes.caption,
    fontWeight: "700",
  },
  searchLabel: {
    color: "#8294a8",
    fontSize: FontSizes.caption,
    marginTop: 28,
    marginBottom: 7,
  },
  searchLabelMobile: { fontSize: 12, marginTop: 20 },
  receptionistSearchLabel: { fontSize: ReceptionistFontSizes.label },
  searchInput: {
    width: "100%",
    maxWidth: 324,
    height: 32,
    backgroundColor: "#ffffff",
    borderColor: "#dce5ee",
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 10,
    color: "#29435f",
    fontSize: FontSizes.caption,
  },
  searchInputMobile: { maxWidth: "100%", minHeight: 44, fontSize: 14 },
  receptionistSearchInput: { fontSize: ReceptionistFontSizes.body },
  receptionistBody: { fontSize: ReceptionistFontSizes.body },
  receptionistCaption: { fontSize: ReceptionistFontSizes.caption },
  emptyResults: { color: "#8294a8", fontSize: FontSizes.body, marginTop: 20 },
  patientCardList: { gap: 12, marginTop: 18 },
  patientCard: {
    padding: 16,
    borderWidth: 1,
    borderColor: "#dce5ee",
    borderRadius: 9,
    backgroundColor: "#ffffff",
    gap: 14,
  },
  patientCardPressed: { backgroundColor: "#f1f6fa" },
  patientCardHeading: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: 12,
  },
  patientCardIdentity: { flex: 1, gap: 5 },
  patientCardName: { color: "#29435f", fontSize: 15, fontWeight: "700" },
  patientCardId: { color: "#8294a8", fontSize: 12 },
  patientStatus: {
    color: "#46836e",
    backgroundColor: "#e8f5f1",
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
    fontSize: 11,
    fontWeight: "600",
  },
  patientStatusInactive: { color: "#718096", backgroundColor: "#edf1f5" },
  patientCardDetails: { flexDirection: "row", gap: 12 },
  patientCardDetail: { flex: 1, gap: 5 },
  patientCardLabel: { color: "#8294a8", fontSize: 11 },
  patientCardValue: { color: "#29435f", fontSize: 12 },
  patientCardAction: {
    alignSelf: "flex-end",
    color: "#0a55b2",
    fontSize: 12,
    fontWeight: "700",
  },
  tableCard: {
    backgroundColor: "#ffffff",
    borderColor: "#dce5ee",
    borderWidth: 1,
    borderRadius: 9,
    padding: 14,
    marginTop: 24,
    minHeight: 430,
  },
  table: { minWidth: 0, width: "100%" },
  tableHeader: {
    minHeight: 32,
    backgroundColor: "#f0f6fb",
    flexDirection: "row",
    alignItems: "center",
  },
  tableRow: {
    minHeight: 38,
    borderBottomColor: "#e5ebf2",
    borderBottomWidth: 1,
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 4,
  },
  headerCell: {
    minWidth: 0,
    color: "#8294a8",
    fontSize: 8,
    fontWeight: "700",
    paddingHorizontal: 10,
  },
  cell: {
    minWidth: 0,
    flexShrink: 1,
    color: "#29435f",
    fontSize: FontSizes.caption,
    paddingHorizontal: 10,
  },
  inactiveCell: { color: "#8294a8" },
});
