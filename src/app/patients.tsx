import { router } from "expo-router";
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
import { FontSizes, MaxContentWidth } from "@/constants/theme";

const patients = [
  [
    "P-00012345",
    "Thandiwe S. Mokoena",
    "1986-05-14",
    "Discovery Health",
    "Active",
  ],
  ["P-00012344", "Lerato Dlamini", "1992-11-03", "Bonitas", "Active"],
  ["P-00012343", "Patric Ndlovu", "1978-02-22", "GEMS", "Active"],
  ["P-00012342", "Sipho Khumalo", "1969-08-18", "Momentum", "Inactive"],
  ["P-00012341", "Nomsa Molefe", "2001-04-09", "Discovery Health", "Active"],
];

const columns = [
  "Patient ID",
  "Patient",
  "Date of birth",
  "Medical aid",
  "Status",
];
const columnWeights = [1.25, 1.7, 1.35, 1.6, 1];

export default function PatientsScreen() {
  const { width } = useWindowDimensions();
  const isMobile = width < 760;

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
                <Text style={[styles.title, isMobile && styles.titleMobile]}>
                  Patients
                </Text>
                <Pressable
                  style={[
                    styles.registerButton,
                    isMobile && styles.registerButtonMobile,
                  ]}
                  onPress={() => router.navigate("/register-patient")}
                  accessibilityRole="button"
                >
                  <Text style={styles.registerButtonText}>
                    + Register patient
                  </Text>
                </Pressable>
              </View>
              <Text style={[styles.searchLabel, isMobile && styles.searchLabelMobile]}>
                Search by name, ID or medical aid
              </Text>
              <TextInput
                accessibilityLabel="Search patients by name, ID or medical aid"
                style={[styles.searchInput, isMobile && styles.searchInputMobile]}
                placeholder="Search patients..."
                placeholderTextColor="#8294a8"
              />
              {isMobile ? (
                <View style={styles.patientCardList}>
                  {patients.map((patient) => (
                    <Pressable
                      key={patient[0]}
                      style={({ pressed }) => [
                        styles.patientCard,
                        pressed && styles.patientCardPressed,
                      ]}
                      onPress={() => router.navigate("/patient-profile")}
                      accessibilityRole="button"
                      accessibilityLabel={`Open ${patient[1]} profile`}
                    >
                      <View style={styles.patientCardHeading}>
                        <View style={styles.patientCardIdentity}>
                          <Text style={styles.patientCardName}>
                            {patient[1]}
                          </Text>
                          <Text style={styles.patientCardId}>{patient[0]}</Text>
                        </View>
                        <Text
                          style={[
                            styles.patientStatus,
                            patient[4] === "Inactive" &&
                              styles.patientStatusInactive,
                          ]}
                        >
                          {patient[4]}
                        </Text>
                      </View>
                      <View style={styles.patientCardDetails}>
                        <View style={styles.patientCardDetail}>
                          <Text style={styles.patientCardLabel}>
                            Date of birth
                          </Text>
                          <Text style={styles.patientCardValue}>
                            {patient[2]}
                          </Text>
                        </View>
                        <View style={styles.patientCardDetail}>
                          <Text style={styles.patientCardLabel}>Medical aid</Text>
                          <Text style={styles.patientCardValue}>
                            {patient[3]}
                          </Text>
                        </View>
                      </View>
                      <Text style={styles.patientCardAction}>View profile ›</Text>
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
                          style={[styles.headerCell, { flex: columnWeights[index] }]}
                        >
                          {column}
                        </Text>
                      ))}
                    </View>
                    {patients.map((patient) => (
                      <Pressable
                        key={patient[0]}
                        style={styles.tableRow}
                        onPress={() => router.navigate("/patient-profile")}
                        accessibilityRole="button"
                        accessibilityLabel={`Open ${patient[1]} profile`}
                      >
                        {patient.map((value, index) => (
                          <Text
                            key={`${patient[0]}-${index}`}
                            style={[
                              styles.cell,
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
