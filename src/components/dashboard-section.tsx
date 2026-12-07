import type { ReactNode } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { DashboardSidebar } from "@/components/dashboard-sidebar";
import { DashboardTopBar } from "@/components/dashboard-topbar";
import { useMockUser } from "@/components/mock-user-context";
import { FontSizes, MaxContentWidth, ReceptionistFontSizes } from "@/constants/theme";

export function DashboardSection({
  active,
  title,
  description,
  headerAction,
  children,
}: {
  active: string;
  title: string;
  description?: string;
  headerAction?: ReactNode;
  children?: ReactNode;
}) {
  const { role } = useMockUser();
  const isReceptionist = role === "Receptionist";
  return (
    <View style={styles.page}>
      <SafeAreaView style={styles.safeArea}>
        <DashboardTopBar />
        <View style={styles.layout}>
          <DashboardSidebar active={active} />
          <ScrollView
            style={styles.content}
            contentContainerStyle={styles.contentContainer}
          >
            <View style={styles.contentInner}>
              <View style={[styles.titleRow, isReceptionist && styles.titleRowReceptionist]}>
                <Text style={[styles.title, isReceptionist && styles.receptionistTitle]}>{title}</Text>
                {headerAction}
              </View>
              {description ? (
                <Text style={[styles.description, isReceptionist && styles.receptionistDescription]}>{description}</Text>
              ) : null}
              {children ?? (
                <View style={styles.emptyPanel}>
                  <Text style={styles.panelTitle}>{title}</Text>
                  <Text style={styles.panelText}>
                    This workspace is ready for your {title.toLowerCase()}{" "}
                    workflows.
                  </Text>
                </View>
              )}
            </View>
          </ScrollView>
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
  contentContainer: { width: "100%", flexGrow: 1 },
  contentInner: {
    width: "100%",
    maxWidth: MaxContentWidth,
    alignSelf: "center",
    padding: 26,
  },
  titleRow: {
    minHeight: 38,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 16,
  },
  title: { color: "#193553", fontSize: FontSizes.heading, fontWeight: "800" },
  titleRowReceptionist: { minHeight: 44 },
  receptionistTitle: { fontSize: ReceptionistFontSizes.heading },
  description: { color: "#29435f", fontSize: FontSizes.body, marginTop: 8 },
  receptionistDescription: { fontSize: ReceptionistFontSizes.body, lineHeight: 22 },
  emptyPanel: {
    minHeight: 220,
    backgroundColor: "#ffffff",
    borderColor: "#dce5ee",
    borderWidth: 1,
    borderRadius: 9,
    padding: 22,
    marginTop: 24,
  },
  panelTitle: {
    color: "#193553",
    fontSize: FontSizes.section,
    fontWeight: "800",
  },
  panelText: { color: "#8294a8", fontSize: FontSizes.body, marginTop: 12 },
});
