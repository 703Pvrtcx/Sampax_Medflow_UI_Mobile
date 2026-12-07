import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { DashboardSidebar } from "@/components/dashboard-sidebar";
import { DashboardTopBar } from "@/components/dashboard-topbar";
import { FontSizes, MaxContentWidth } from "@/constants/theme";

const metrics = [
  ["Incoming claims", "126"],
  ["Validation exceptions", "14"],
  ["Ready for submission", "84"],
  ["Returned claims", "7"],
];

const exceptions = [
  ["EX-00121", "MedFlow Medical Centre", "CLM-000249", "Invalid ICD-10", "Open"],
  ["EX-00120", "Practice B", "CLM-000245", "Missing tariff", "Open"],
  ["EX-00119", "Practice C", "CLM-000240", "Eligibility failed", "Resolved"],
];

const columns = ["Exception", "Practice", "Claim", "Reason", "Status"];
const columnWidths = [20, 20, 20, 20, 20];

export function ClaimsOfficerDashboard() {
  const { width } = useWindowDimensions();
  const isMobile = width < 760;

  return (
    <View style={styles.page}>
      <SafeAreaView style={styles.safeArea}>
        <DashboardTopBar />
        <View style={styles.layout}>
          <DashboardSidebar active="Claims" />
          <ScrollView
            style={styles.content}
            contentContainerStyle={[
              styles.container,
              isMobile && styles.containerMobile,
            ]}
          >
            <Text style={styles.title}>Medical Bureau Dashboard</Text>
            <Text style={styles.subtitle}>
              Central workspace for claim validation, batching and practice
              communication.
            </Text>
            <View style={[styles.metrics, isMobile && styles.metricsMobile]}>
              {metrics.map(([label, value]) => (
                <View
                  key={label}
                  style={[styles.metricCard, isMobile && styles.metricCardMobile]}
                >
                  <Text style={styles.metricLabel}>{label}</Text>
                  <Text style={styles.metricValue}>{value}</Text>
                </View>
              ))}
            </View>
            <View style={styles.exceptionPanel}>
              <Text style={styles.panelTitle}>Exception queue</Text>
              <ScrollView
                horizontal
                style={styles.tableScroll}
                contentContainerStyle={styles.tableScrollContent}
                showsHorizontalScrollIndicator={isMobile}
              >
                <View style={[styles.table, isMobile && styles.tableMobile]}>
                  <View style={[styles.tableRow, styles.tableHeader]}>
                    {columns.map((column, index) => (
                      <Text
                        key={column}
                        style={[
                          styles.cell,
                          styles.headerCell,
                          { width: `${columnWidths[index]}%` },
                        ]}
                      >
                        {column}
                      </Text>
                    ))}
                  </View>
                  {exceptions.map((exception) => (
                    <View key={exception[0]} style={styles.tableRow}>
                      {exception.map((value, index) => (
                        <Text
                          key={`${exception[0]}-${index}`}
                          style={[
                            styles.cell,
                            { width: `${columnWidths[index]}%` },
                          ]}
                        >
                          {value}
                        </Text>
                      ))}
                    </View>
                  ))}
                </View>
              </ScrollView>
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
    flexGrow: 1,
    padding: 26,
  },
  containerMobile: { padding: 16 },
  title: { color: "#193553", fontSize: 24, fontWeight: "800" },
  subtitle: {
    color: "#29435f",
    fontSize: FontSizes.body,
    marginTop: 8,
    marginBottom: 24,
  },
  metrics: { flexDirection: "row", flexWrap: "wrap", gap: 14 },
  metricsMobile: { gap: 10 },
  metricCard: {
    flex: 1,
    flexBasis: 150,
    minHeight: 90,
    padding: 14,
    borderWidth: 1,
    borderColor: "#dce5ee",
    borderRadius: 9,
    backgroundColor: "#ffffff",
  },
  metricCardMobile: { flexBasis: "45%" },
  metricLabel: { color: "#8294a8", fontSize: 9 },
  metricValue: {
    marginTop: 12,
    color: "#193553",
    fontSize: 22,
    fontWeight: "800",
  },
  exceptionPanel: {
    flex: 1,
    width: "100%",
    minHeight: 360,
    padding: 14,
    marginTop: 22,
    borderWidth: 1,
    borderColor: "#dce5ee",
    borderRadius: 9,
    backgroundColor: "#ffffff",
  },
  panelTitle: {
    marginBottom: 10,
    color: "#29435f",
    fontSize: FontSizes.section,
    fontWeight: "800",
  },
  tableScroll: { width: "100%" },
  tableScrollContent: { flexGrow: 1 },
  table: {
    width: "100%",
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#dce5ee",
    borderRadius: 6,
  },
  tableMobile: { minWidth: 680 },
  tableRow: {
    minHeight: 32,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#e5ebf2",
  },
  tableHeader: { minHeight: 34, backgroundColor: "#f0f5fa" },
  cell: { color: "#29435f", fontSize: 9 },
  headerCell: { color: "#8294a8", fontSize: 9, fontWeight: "700" },
});
