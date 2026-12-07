import { useMemo, useState } from "react";
import {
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

const auditEvents = [
  ["21 Sep 15:04", "Dr. Practitioner", "Viewed patient", "P-00012345", "Success"],
  ["21 Sep 14:52", "Claims Clerk", "Submitted claim", "CLM-000251", "Success"],
  ["21 Sep 14:30", "Admin User", "Updated user role", "Claims Clerk", "Success"],
  ["20 Sep 16:20", "Reception", "Viewed appointment", "APT-000812", "Success"],
];

const columns = ["Time", "User", "Action", "Record", "Result"];
const columnWeights = [1.1, 1.4, 1.3, 1.25, 1];

export default function AuditLogsScreen() {
  const { width } = useWindowDimensions();
  const isMobile = width < 760;
  const [search, setSearch] = useState("");
  const visibleEvents = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return auditEvents;
    return auditEvents.filter((event) =>
      event.some((value) => value.toLowerCase().includes(query)),
    );
  }, [search]);

  return (
    <View style={styles.page}>
      <SafeAreaView style={styles.safeArea}>
        <DashboardTopBar />
        <View style={styles.layout}>
          <DashboardSidebar active="Audit Logs" />
          <ScrollView
            style={styles.content}
            contentContainerStyle={[
              styles.container,
              isMobile && styles.containerMobile,
            ]}
          >
            <Text style={styles.title}>Audit Logs</Text>
            <Text style={styles.searchLabel}>Search audit events</Text>
            <TextInput
              accessibilityLabel="Search audit events"
              placeholder="Search user, action or record"
              placeholderTextColor="#29435f"
              returnKeyType="search"
              style={styles.searchInput}
              value={search}
              onChangeText={setSearch}
            />
            <View style={styles.tableCard}>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={isMobile}
                contentContainerStyle={styles.tableScrollContent}
              >
                <View style={styles.table}>
                  <View style={styles.tableHeader}>
                    {columns.map((column, index) => (
                      <Text
                        key={column}
                        style={[
                          styles.headerCell,
                          { flex: columnWeights[index] },
                        ]}
                      >
                        {column}
                      </Text>
                    ))}
                  </View>
                  {visibleEvents.length > 0 ? (
                    visibleEvents.map((event) => (
                      <View key={`${event[0]}-${event[1]}`} style={styles.tableRow}>
                        {event.map((value, index) => (
                          <Text
                            key={`${event[0]}-${index}`}
                            style={[
                              styles.cell,
                              { flex: columnWeights[index] },
                            ]}
                          >
                            {value}
                          </Text>
                        ))}
                      </View>
                    ))
                  ) : (
                    <Text style={styles.emptyMessage}>
                      No audit events match your search.
                    </Text>
                  )}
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
  page: { flex: 1, backgroundColor: "#f4f8fc" },
  safeArea: { flex: 1 },
  layout: { flex: 1, flexDirection: "row" },
  content: { flex: 1 },
  container: {
    width: "100%",
    maxWidth: MaxContentWidth,
    minHeight: "100%",
    alignSelf: "center",
    padding: 26,
  },
  containerMobile: { padding: 16 },
  title: { color: "#193553", fontSize: FontSizes.heading, fontWeight: "800" },
  searchLabel: { color: "#8294a8", fontSize: FontSizes.caption, marginTop: 20 },
  searchInput: {
    width: "100%",
    maxWidth: 316,
    minHeight: 36,
    marginTop: 4,
    paddingHorizontal: 12,
    backgroundColor: "#ffffff",
    borderColor: "#dce5ee",
    borderWidth: 1,
    borderRadius: 6,
    color: "#29435f",
    fontSize: FontSizes.body,
  },
  tableCard: {
    flex: 1,
    minHeight: 430,
    marginTop: 22,
    padding: 14,
    backgroundColor: "#ffffff",
    borderColor: "#dce5ee",
    borderWidth: 1,
    borderRadius: 9,
  },
  tableScrollContent: { flexGrow: 1 },
  table: { width: "100%", minWidth: 650 },
  tableHeader: {
    minHeight: 36,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 8,
    backgroundColor: "#f0f5fa",
    borderTopLeftRadius: 5,
    borderTopRightRadius: 5,
  },
  headerCell: { color: "#8294a8", fontSize: FontSizes.caption, fontWeight: "700" },
  tableRow: {
    minHeight: 32,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 8,
    borderTopColor: "#e5ebf2",
    borderTopWidth: 1,
  },
  cell: { color: "#29435f", fontSize: FontSizes.body },
  emptyMessage: {
    padding: 16,
    color: "#8294a8",
    fontSize: FontSizes.body,
    textAlign: "center",
  },
});
