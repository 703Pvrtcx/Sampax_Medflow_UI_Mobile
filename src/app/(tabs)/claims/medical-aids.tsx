import { router } from "expo-router";
import { useEffect, useState } from "react";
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
import { FontSizes, MaxContentWidth } from "@/constants/theme";
import {
  readMedicalAids,
  subscribeToMedicalAids,
} from "@/data/medical-aid-store";

export default function MedicalAidsScreen() {
  const { width } = useWindowDimensions();
  const isMobile = width < 760;
  const [medicalAids, setMedicalAids] = useState(readMedicalAids);

  useEffect(
    () => subscribeToMedicalAids(() => setMedicalAids(readMedicalAids())),
    [],
  );

  return (
    <View style={styles.page}>
      <SafeAreaView style={styles.safeArea}>
        <DashboardTopBar />
        <View style={styles.layout}>
          <DashboardSidebar active="Medical Aids" />
          <ScrollView
            style={styles.content}
            contentContainerStyle={[
              styles.container,
              isMobile && styles.containerMobile,
            ]}
          >
            <View style={[styles.pageHeader, isMobile && styles.pageHeaderMobile]}>
              <Text style={styles.title}>Medical Aids</Text>
              <Pressable
                accessibilityRole="button"
                onPress={() => router.navigate("/claims/add-medical-aid")}
                style={styles.primaryButton}
              >
                <Text style={styles.primaryButtonText}>+ Add medical aid</Text>
              </Pressable>
            </View>

            <View style={styles.listPanel}>
              <View style={styles.table}>
                <View style={styles.tableHeader}>
                  <Text style={[styles.cell, styles.nameCell, styles.tableHeaderText]}>
                    Medical aid
                  </Text>
                  <Text style={[styles.cell, styles.codeCell, styles.tableHeaderText]}>
                    Code
                  </Text>
                  <Text style={[styles.cell, styles.statusCell, styles.tableHeaderText]}>
                    Status
                  </Text>
                  <Text
                    style={[
                      styles.cell,
                      styles.integrationCell,
                      styles.tableHeaderText,
                    ]}
                  >
                    Integration
                  </Text>
                </View>
                {medicalAids.map((aid) => (
                  <Pressable
                    key={aid.id}
                    accessibilityRole="button"
                    accessibilityLabel={`View ${aid.name} details`}
                    onPress={() =>
                      router.navigate({
                        pathname: "/claims/medical-aid-detail",
                        params: { id: String(aid.id) },
                      })
                    }
                    style={({ pressed }) => [
                      styles.tableRow,
                      pressed && styles.tableRowPressed,
                    ]}
                  >
                    <Text style={[styles.cell, styles.nameCell]}>{aid.name}</Text>
                    <Text style={[styles.cell, styles.codeCell]}>{aid.code}</Text>
                    <Text style={[styles.cell, styles.statusCell]}>{aid.status}</Text>
                    <Text style={[styles.cell, styles.integrationCell]}>
                      {aid.integration}
                    </Text>
                  </Pressable>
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
    minHeight: 32,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 16,
    marginBottom: 26,
  },
  pageHeaderMobile: { alignItems: "flex-start", flexDirection: "column" },
  title: { color: "#193553", fontSize: FontSizes.heading, fontWeight: "800" },
  primaryButton: {
    minHeight: 38,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 16,
    borderRadius: 7,
    backgroundColor: "#0a55b2",
  },
  primaryButtonText: { color: "#ffffff", fontSize: 10, fontWeight: "700" },
  listPanel: {
    flex: 1,
    minHeight: 428,
    backgroundColor: "#ffffff",
    borderColor: "#dce5ee",
    borderWidth: 1,
    borderRadius: 9,
    padding: 14,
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
    minHeight: 36,
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#e8eef4",
  },
  tableRowPressed: { backgroundColor: "#f4f8fb" },
  cell: {
    flexShrink: 1,
    minWidth: 0,
    paddingHorizontal: 7,
    color: "#29435f",
    fontSize: 10,
  },
  nameCell: { flex: 2.1 },
  codeCell: { flex: 1.25 },
  statusCell: { flex: 1.1 },
  integrationCell: { flex: 2.1 },
  tableHeaderText: { color: "#8294a8", fontSize: 9, fontWeight: "700" },
});