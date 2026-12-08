import { router, useLocalSearchParams } from "expo-router";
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
    readMedicalAid,
    subscribeToMedicalAids,
    type MedicalAid,
} from "@/data/medical-aid-store";

function firstParam(value?: string | string[]) {
  return Array.isArray(value) ? value[0] : value;
}

export default function MedicalAidDetailScreen() {
  const params = useLocalSearchParams<{ id?: string | string[] }>();
  const id = Number(firstParam(params.id));
  const { width } = useWindowDimensions();
  const isMobile = width < 760;
  const [medicalAid, setMedicalAid] = useState<MedicalAid | null>(() =>
    readMedicalAid(id),
  );

  useEffect(
    () =>
      subscribeToMedicalAids(() => {
        setMedicalAid(readMedicalAid(id));
      }),
    [id],
  );

  function openMembershipVerification() {
    if (!medicalAid) return;
    router.navigate({
      pathname: "/claims/membership-details",
      params: { medicalAid: medicalAid.name, code: medicalAid.code },
    });
  }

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
            <View
              style={[styles.pageHeader, isMobile && styles.pageHeaderMobile]}
            >
              <View style={styles.headerCopy}>
                <Text style={styles.title}>Medical Aid Details</Text>
                {medicalAid && (
                  <Text style={styles.subtitle}>{medicalAid.name}</Text>
                )}
              </View>
              <Pressable
                accessibilityRole="button"
                onPress={() => router.navigate("/claims/medical-aids")}
                style={styles.backButton}
              >
                <Text style={styles.backButtonText}>Back to Medical Aids</Text>
              </Pressable>
            </View>

            {medicalAid ? (
              <>
                <View style={styles.detailsPanel}>
                  <Text style={styles.panelTitle}>Provider information</Text>
                  <DetailRow label="Medical aid" value={medicalAid.name} />
                  <DetailRow label="Code" value={medicalAid.code} />
                  <DetailRow label="Status" value={medicalAid.status} />
                  <DetailRow
                    label="Integration"
                    value={medicalAid.integration}
                  />
                </View>
                <View style={styles.verificationPanel}>
                  <View style={styles.verificationCopy}>
                    <Text style={styles.panelTitle}>Patient membership</Text>
                    <Text style={styles.description}>
                      Verify a patient&apos;s membership and eligibility with
                      this medical aid.
                    </Text>
                  </View>
                  <Pressable
                    accessibilityRole="button"
                    onPress={openMembershipVerification}
                    style={styles.primaryButton}
                  >
                    <Text style={styles.primaryButtonText}>
                      Verify patient membership
                    </Text>
                  </Pressable>
                </View>
              </>
            ) : (
              <View style={styles.detailsPanel}>
                <Text style={styles.panelTitle}>Medical aid not found</Text>
                <Text style={styles.description}>
                  Return to the directory and select a medical aid.
                </Text>
              </View>
            )}
          </ScrollView>
        </View>
      </SafeAreaView>
    </View>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.detailRow}>
      <Text style={styles.detailLabel}>{label}</Text>
      <Text style={styles.detailValue}>{value}</Text>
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
  subtitle: { color: "#29435f", fontSize: FontSizes.body, marginTop: 6 },
  backButton: { minHeight: 36, justifyContent: "center", paddingHorizontal: 8 },
  backButtonText: { color: "#0a55b2", fontSize: 10, fontWeight: "700" },
  detailsPanel: {
    backgroundColor: "#ffffff",
    borderColor: "#dce5ee",
    borderWidth: 1,
    borderRadius: 8,
    padding: 20,
  },
  panelTitle: {
    color: "#29435f",
    fontSize: 12,
    fontWeight: "800",
    marginBottom: 12,
  },
  detailRow: {
    minHeight: 38,
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#e8eef4",
  },
  detailLabel: { flex: 1, color: "#8294a8", fontSize: 10 },
  detailValue: { flex: 1.5, color: "#29435f", fontSize: 10, fontWeight: "600" },
  verificationPanel: {
    marginTop: 18,
    padding: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: 16,
    backgroundColor: "#ffffff",
    borderColor: "#dce5ee",
    borderWidth: 1,
    borderRadius: 8,
  },
  verificationCopy: { flex: 1, minWidth: 220 },
  description: { color: "#29435f", fontSize: 10, lineHeight: 16 },
  primaryButton: {
    minHeight: 38,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 16,
    borderRadius: 6,
    backgroundColor: "#0a55b2",
  },
  primaryButtonText: { color: "#ffffff", fontSize: 10, fontWeight: "700" },
});
