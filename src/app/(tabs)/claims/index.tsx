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

import { ClaimWizard } from "@/components/claim-wizard";
import { ClaimsOfficerDashboard } from "@/components/claims-officer-dashboard";
import { DashboardSidebar } from "@/components/dashboard-sidebar";
import { DashboardTopBar } from "@/components/dashboard-topbar";
import { useMockUser } from "@/components/mock-user-context";
import { PatientClaims } from "@/components/patient-experience";
import { MaxContentWidth } from "@/constants/theme";
import {
    addClaim,
    readClaims,
    subscribeToClaims,
    type Claim,
    type ClaimStatus,
} from "@/data/claim-store";

const statuses = [
  "Draft",
  "Ready",
  "Submitted",
  "Accepted",
  "Rejected",
  "Resubmit",
] as const;

export default function ClaimsScreen() {
  const { role } = useMockUser();
  if (role === "Patient") return <PatientClaims />;
  if (role === "Claims Officer") return <ClaimsOfficerDashboard />;
  return <StaffClaimsScreen />;
}

function StaffClaimsScreen() {
  const { width } = useWindowDimensions();
  const isMobile = width < 760;
  const [claims, setClaims] = useState(readClaims);
  const [selectedStatus, setSelectedStatus] = useState<ClaimStatus | null>(
    null,
  );
  const [adding, setAdding] = useState(false);
  const [claimNumber, setClaimNumber] = useState("");
  useEffect(() => subscribeToClaims(() => setClaims([...readClaims()])), []);
  const currentCounts: Record<ClaimStatus, number> = {
    Draft: 0,
    Ready: 0,
    Submitted: 0,
    Accepted: 0,
    Rejected: 0,
    Resubmit: 0,
  };
  claims.forEach((claim) => {
    currentCounts[claim.status] += 1;
  });
  const visibleClaims = claims.filter(
    (claim) => selectedStatus === null || claim.status === selectedStatus,
  );
  function startCreate() {
    const nextNumber =
      Math.max(...claims.map((claim) => Number(claim.number.slice(-5))), 251) +
      1;
    setClaimNumber(`CLM-${String(nextNumber).padStart(6, "0")}`);
    setAdding(true);
  }

  function cancelCreate() {
    setAdding(false);
  }

  function saveClaim(claim: Claim) {
    addClaim(claim);
    setSelectedStatus(null);
    setAdding(false);
  }

  function readClaim(claim: Claim) {
    router.navigate({
      pathname: "/claims/claim-detail",
      params: {
        claimNumber: claim.number,
        patient: claim.patientName ?? claim.patient,
        patientId: claim.patientId ?? "",
        medicalAid: claim.medicalAid ?? "",
        memberNumber: claim.memberNumber ?? "",
        date: claim.date,
        amount: claim.amount,
        status: claim.status,
        serviceCode: claim.serviceCode ?? "",
        serviceDescription: claim.serviceDescription ?? "",
        diagnosisCode: claim.diagnosisCode ?? "",
        diagnosis: claim.diagnosis ?? "",
        submissionReference: claim.submissionReference ?? "",
        submittedAt: claim.submittedAt ?? "",
      },
    });
  }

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
            {adding ? (
              <ClaimWizard
                claimNumber={claimNumber}
                onCancel={cancelCreate}
                onSubmit={saveClaim}
              />
            ) : (
              <>
                <View style={styles.pageHeader}>
                  <Text style={styles.title}>Claims</Text>
                  <Pressable
                    accessibilityRole="button"
                    onPress={startCreate}
                    style={({ pressed }) => [
                      styles.primaryButton,
                      pressed && styles.pressed,
                    ]}
                  >
                    <Text style={styles.primaryButtonText}>+ Create claim</Text>
                  </Pressable>
                </View>
                <View style={styles.filtersPanel}>
                  <Text style={styles.filtersTitle}>Claim status filters</Text>
                  <View
                    style={[
                      styles.statusFilters,
                      isMobile && styles.statusFiltersMobile,
                    ]}
                  >
                    {statuses.map((status) => (
                      <Pressable
                        key={status}
                        accessibilityRole="button"
                        accessibilityState={{
                          selected: selectedStatus === status,
                        }}
                        onPress={() =>
                          setSelectedStatus((current) =>
                            current === status ? null : status,
                          )
                        }
                        style={({ pressed }) => [
                          styles.statusFilter,
                          selectedStatus === status &&
                            styles.statusFilterSelected,
                          pressed && styles.pressed,
                        ]}
                      >
                        <Text
                          style={[
                            styles.statusLabel,
                            selectedStatus === status &&
                              styles.statusLabelSelected,
                          ]}
                        >
                          {status}
                        </Text>
                        <Text
                          style={[
                            styles.statusCount,
                            selectedStatus === status &&
                              styles.statusCountSelected,
                          ]}
                        >
                          {currentCounts[status]}
                        </Text>
                      </Pressable>
                    ))}
                  </View>
                </View>
                <View style={styles.listPanel}>
                  {isMobile ? (
                    <ScrollView horizontal showsHorizontalScrollIndicator>
                      <ClaimsTable
                        claims={visibleClaims}
                        mobile
                        onRead={readClaim}
                      />
                    </ScrollView>
                  ) : (
                    <ClaimsTable claims={visibleClaims} onRead={readClaim} />
                  )}
                </View>
              </>
            )}
          </ScrollView>
        </View>
      </SafeAreaView>
    </View>
  );
}

function ClaimsTable({
  claims,
  mobile = false,
  onRead,
}: {
  claims: Claim[];
  mobile?: boolean;
  onRead: (claim: Claim) => void;
}) {
  const columns = ["Claim no.", "Patient", "Date", "Amount", "Status"];
  return (
    <View style={[styles.table, mobile && styles.tableMobile]}>
      <View style={styles.tableHeader}>
        {columns.map((column) => (
          <Text key={column} style={[styles.cell, styles.tableHeaderText]}>
            {column}
          </Text>
        ))}
      </View>
      {claims.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyText}>No claims in this status</Text>
        </View>
      ) : (
        claims.map((claim) => (
          <View key={claim.number} style={styles.tableRow}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`View claim ${claim.number}`}
              onPress={() => onRead(claim)}
              style={styles.cell}
            >
              <Text style={styles.viewLink}>{claim.number}</Text>
            </Pressable>
            <Text style={styles.cell}>{claim.patient}</Text>
            <Text style={styles.cell}>{claim.date}</Text>
            <Text style={styles.cell}>{claim.amount}</Text>
            <Text style={styles.cell}>{claim.status}</Text>
          </View>
        ))
      )}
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
    gap: 12,
    marginBottom: 26,
  },
  title: { color: "#193553", fontSize: 24, fontWeight: "800" },
  primaryButton: {
    minHeight: 40,
    borderRadius: 7,
    backgroundColor: "#0a55b2",
    paddingHorizontal: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  primaryButtonText: { color: "#ffffff", fontSize: 11, fontWeight: "700" },
  pressed: { opacity: 0.78 },
  filtersPanel: {
    backgroundColor: "#ffffff",
    borderColor: "#dce5ee",
    borderWidth: 1,
    borderRadius: 9,
    padding: 14,
    marginBottom: 18,
  },
  filtersTitle: {
    color: "#29435f",
    fontSize: 11,
    fontWeight: "800",
    marginBottom: 7,
  },
  statusFilters: { flexDirection: "row", gap: 12 },
  statusFiltersMobile: { flexWrap: "wrap", gap: 8 },
  statusFilter: {
    flex: 1,
    minWidth: 88,
    minHeight: 36,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#dce5ee",
    borderRadius: 6,
    paddingHorizontal: 10,
    backgroundColor: "#ffffff",
  },
  statusFilterSelected: { borderColor: "#0a55b2", backgroundColor: "#eef5fb" },
  statusLabel: { color: "#8294a8", fontSize: 9 },
  statusLabelSelected: { color: "#0a55b2", fontWeight: "700" },
  statusCount: { color: "#29435f", fontSize: 11, fontWeight: "800" },
  statusCountSelected: { color: "#0a55b2" },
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
    borderWidth: 1,
    borderColor: "#dce5ee",
    borderRadius: 6,
    overflow: "hidden",
  },
  tableMobile: { width: 760 },
  tableHeader: {
    minHeight: 32,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f1f6fa",
    borderBottomWidth: 1,
    borderBottomColor: "#dce5ee",
  },
  tableRow: {
    minHeight: 31,
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#e8eef4",
  },
  cell: {
    flex: 1,
    minWidth: 0,
    paddingHorizontal: 9,
    color: "#29435f",
    fontSize: 10,
  },
  tableHeaderText: { color: "#8294a8", fontSize: 9, fontWeight: "700" },
  viewLink: { color: "#0a55b2", fontSize: 10, fontWeight: "600" },
  emptyState: { minHeight: 90, justifyContent: "center", alignItems: "center" },
  emptyText: { color: "#8294a8", fontSize: 11 },
});
