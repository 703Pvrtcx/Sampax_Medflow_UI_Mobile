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

import { ClaimEditor } from "@/components/claim-editor";
import { DashboardSidebar } from "@/components/dashboard-sidebar";
import { DashboardTopBar } from "@/components/dashboard-topbar";
import { MaxContentWidth } from "@/constants/theme";
import {
    deleteClaim as deleteStoredClaim,
    readClaim,
    subscribeToClaims,
    updateRejectedClaim as updateRejectedStoredClaim,
    updateClaim as updateStoredClaim,
    type Claim,
    type ClaimStatus,
} from "@/data/claim-store";
const months = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function firstParam(value?: string | string[]) {
  return Array.isArray(value) ? value[0] : value;
}

function formatDate(date: string) {
  const match = date.match(/^(\d{2})[/-](\d{2})[/-](\d{4})$/);
  if (!match) return date;
  return `${match[1]} ${months[Number(match[2]) - 1]} ${match[3]}`;
}

export default function ClaimDetailScreen() {
  const params = useLocalSearchParams<{
    claimNumber?: string;
    patient?: string;
    patientId?: string;
    medicalAid?: string;
    memberNumber?: string;
    date?: string;
    amount?: string;
    status?: ClaimStatus;
    serviceCode?: string;
    serviceDescription?: string;
    diagnosisCode?: string;
    diagnosis?: string;
    submissionReference?: string;
    submittedAt?: string;
  }>();
  const { width } = useWindowDimensions();
  const isMobile = width < 760;
  const claimNumber = firstParam(params.claimNumber) ?? "CLM-000251";
  const routeClaim: Claim = {
    number: claimNumber,
    patient: firstParam(params.patient) ?? "",
    patientName: firstParam(params.patient) ?? "",
    patientId: firstParam(params.patientId) ?? "",
    medicalAid: firstParam(params.medicalAid) ?? "",
    memberNumber: firstParam(params.memberNumber) ?? "",
    date: firstParam(params.date) ?? "",
    amount: firstParam(params.amount) ?? "",
    status: (firstParam(params.status) as ClaimStatus) ?? "Submitted",
    serviceCode: firstParam(params.serviceCode) ?? "",
    serviceDescription: firstParam(params.serviceDescription) ?? "",
    diagnosisCode: firstParam(params.diagnosisCode) ?? "",
    diagnosis: firstParam(params.diagnosis) ?? "",
    submissionReference: firstParam(params.submissionReference) ?? "",
    submittedAt: firstParam(params.submittedAt) ?? "",
  };
  const [claim, setClaim] = useState(
    () => readClaim(claimNumber) ?? routeClaim,
  );
  const [editing, setEditing] = useState(false);
  const [confirmingDelete, setConfirmingDelete] = useState(false);

  useEffect(
    () =>
      subscribeToClaims(() => {
        const current = readClaim(claimNumber);
        if (current) setClaim(current);
      }),
    [claimNumber],
  );

  const status = claim.status;
  const storedStatus = readClaim(claimNumber)?.status;
  const canEdit = status === "Rejected" && storedStatus === "Rejected";
  const canUpdate = status !== "Rejected" && storedStatus === status;
  const canOpenEditor = canEdit || canUpdate;
  const date = claim.date;
  const patient = claim.patientName || claim.patient;
  const patientId = claim.patientId || "P-00012345";
  const medicalAid = claim.medicalAid || "Discovery Health";
  const memberNumber = claim.memberNumber || "1234567890";
  const amount = claim.amount;
  const serviceCode = claim.serviceCode || "0190";
  const serviceDescription = claim.serviceDescription || "Consultation";
  const diagnosisCode = claim.diagnosisCode || "I10";
  const diagnosis = claim.diagnosis || "Essential hypertension";
  const submissionReference =
    claim.submissionReference || `BHF-2026-09-${claimNumber.slice(-5)}`;
  const submittedAt = claim.submittedAt || `${formatDate(date)} 10:15`;

  const isSubmitted = status !== "Draft" && status !== "Ready";
  const isAdjudicated = status === "Accepted" || status === "Rejected";
  const adjudicationDetail =
    status === "Accepted"
      ? "Accepted by medical aid"
      : status === "Rejected"
        ? "Rejected by medical aid"
        : "Awaiting medical aid";

  function saveUpdatedClaim(updated: Claim) {
    const current = readClaim(claimNumber);
    if (!current || current.status !== status) {
      setEditing(false);
      return;
    }
    if (current.status === "Rejected") {
      updateRejectedStoredClaim(updated);
    } else {
      updateStoredClaim(updated);
    }
    setClaim(updated);
    setEditing(false);
  }

  function resubmitClaim() {
    if (!canEdit) return;
    const updated = { ...claim, status: "Resubmit" as const };
    updateRejectedStoredClaim(updated);
    setClaim(updated);
  }

  function confirmDeleteClaim() {
    deleteStoredClaim(claim.number);
    router.navigate("/claims");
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
            {!editing && (
              <View
                style={[styles.pageHeader, isMobile && styles.pageHeaderMobile]}
              >
                <View style={styles.headerCopy}>
                  <Text style={styles.title}>
                    {editing
                      ? "Update Claim"
                      : status === "Rejected"
                        ? "Rejected Claim"
                        : "Claim Detail"}
                  </Text>
                  {!editing && status !== "Rejected" && (
                    <Text style={styles.subtitle}>
                      {claimNumber} • {status} {formatDate(date)}
                    </Text>
                  )}
                </View>
                <View style={styles.headerActions}>
                  {status === "Rejected" && !editing ? (
                    <Pressable
                      accessibilityRole="button"
                      onPress={() => router.navigate("/claims")}
                      style={styles.backButton}
                    >
                      <Text style={styles.backButtonText}>
                        ‹ Back to Claims
                      </Text>
                    </Pressable>
                  ) : editing && canEdit ? (
                    <Pressable
                      onPress={() => setEditing(false)}
                      style={styles.backButton}
                    >
                      <Text style={styles.backButtonText}>
                        ‹ Back to detail
                      </Text>
                    </Pressable>
                  ) : (
                    <>
                      {(canEdit || canUpdate) && (
                        <Pressable
                          accessibilityRole="button"
                          onPress={() => {
                            const currentStatus =
                              readClaim(claimNumber)?.status;
                            if (
                              currentStatus === status &&
                              (status === "Rejected" ||
                                currentStatus !== "Rejected")
                            ) {
                              setEditing(true);
                            }
                          }}
                          style={styles.updateButton}
                        >
                          <Text style={styles.updateButtonText}>Update</Text>
                        </Pressable>
                      )}
                      <Pressable
                        accessibilityRole="button"
                        onPress={() => setConfirmingDelete(true)}
                        style={styles.deleteButton}
                      >
                        <Text style={styles.deleteButtonText}>Delete</Text>
                      </Pressable>
                      <Pressable
                        accessibilityRole="button"
                        onPress={() => router.navigate("/claims")}
                        style={styles.backButton}
                      >
                        <Text style={styles.backButtonText}>
                          ‹ Back to Claims
                        </Text>
                      </Pressable>
                    </>
                  )}
                </View>
              </View>
            )}

            {editing && canOpenEditor ? (
              <ClaimEditor
                claim={claim}
                onCancel={() => setEditing(false)}
                onSave={saveUpdatedClaim}
              />
            ) : (
              <>
                {confirmingDelete && (
                  <View style={styles.deleteConfirm}>
                    <Text style={styles.deleteConfirmText}>
                      Delete claim {claim.number}?
                    </Text>
                    <View style={styles.deleteConfirmActions}>
                      <Pressable
                        onPress={() => setConfirmingDelete(false)}
                        style={styles.backButton}
                      >
                        <Text style={styles.backButtonText}>Keep claim</Text>
                      </Pressable>
                      <Pressable
                        accessibilityRole="button"
                        onPress={confirmDeleteClaim}
                        style={styles.deleteButton}
                      >
                        <Text style={styles.deleteButtonText}>
                          Delete claim
                        </Text>
                      </Pressable>
                    </View>
                  </View>
                )}
                <View
                  style={[
                    styles.detailLayout,
                    status === "Rejected" && styles.rejectedRootLayout,
                    isMobile && styles.detailLayoutMobile,
                  ]}
                >
                  {status === "Rejected" ? (
                    <>
                      <View style={styles.rejectedSummary}>
                        <Text style={styles.panelTitle}>
                          Claim requires attention
                        </Text>
                        <View style={styles.rejectedSummaryRow}>
                          <View style={styles.rejectedBadge}>
                            <Text style={styles.rejectedBadgeText}>
                              Rejected
                            </Text>
                          </View>
                          <Text style={styles.rejectedSummaryText}>
                            {claim.number} • {patient} • {amount}
                          </Text>
                        </View>
                      </View>
                      <View
                        style={[
                          styles.detailLayout,
                          styles.rejectedDetailLayout,
                          isMobile && styles.detailLayoutMobile,
                        ]}
                      >
                        <View
                          style={[
                            styles.rejectionPanel,
                            isMobile && styles.panelMobile,
                          ]}
                        >
                          <Text style={styles.panelTitle}>
                            Rejection details
                          </Text>
                          <Text style={styles.rejectionLabel}>Reason</Text>
                          <Text style={styles.rejectionCopy}>
                            {claim.rejectionReason ??
                              "The claim was rejected by the medical aid."}
                          </Text>
                          <Text style={styles.rejectionLabel}>
                            Bureau feedback
                          </Text>
                          <Text style={styles.rejectionCopy}>
                            {claim.bureauFeedback ??
                              "Review the claim details and correct them before resubmitting."}
                          </Text>
                          <View style={styles.rejectedActions}>
                            <Pressable
                              accessibilityRole="button"
                              onPress={() => setEditing(true)}
                              style={styles.editClaimButton}
                            >
                              <Text style={styles.editClaimButtonText}>
                                Edit claim
                              </Text>
                            </Pressable>
                            <Pressable
                              accessibilityRole="button"
                              onPress={resubmitClaim}
                              style={styles.resubmitButton}
                            >
                              <Text style={styles.resubmitButtonText}>
                                Resubmit
                              </Text>
                            </Pressable>
                          </View>
                        </View>
                        <View
                          style={[
                            styles.recommendedPanel,
                            isMobile && styles.panelMobile,
                          ]}
                        >
                          <Text style={styles.panelTitle}>
                            Recommended action
                          </Text>
                          <Text style={styles.recommendedStep}>
                            1. Review diagnosis
                          </Text>
                          <Text style={styles.recommendedStep}>
                            2. Verify tariff code
                          </Text>
                          <Text style={styles.recommendedStep}>
                            3. Save corrections
                          </Text>
                          <Text style={styles.recommendedStep}>
                            4. Resubmit claim
                          </Text>
                        </View>
                      </View>
                    </>
                  ) : (
                    <>
                      <View
                        style={[
                          styles.informationPanel,
                          isMobile && styles.panelMobile,
                        ]}
                      >
                        <Text style={styles.panelTitle}>Claim information</Text>
                        <DetailItem
                          label="Patient"
                          value={`${patient} • ${patientId}`}
                        />
                        <DetailItem
                          label="Medical aid"
                          value={`${medicalAid} • ${memberNumber}`}
                        />
                        <DetailItem
                          label="Services"
                          value={`${serviceCode} ${serviceDescription} — ${amount}`}
                        />
                        <DetailItem
                          label="Diagnosis"
                          value={`${diagnosisCode} ${diagnosis}`}
                        />
                        <DetailItem
                          label="Submission reference"
                          value={submissionReference}
                        />
                      </View>

                      <View
                        style={[
                          styles.timelinePanel,
                          isMobile && styles.panelMobile,
                        ]}
                      >
                        <Text style={styles.panelTitle}>Claim timeline</Text>
                        <TimelineItem
                          title="Submitted"
                          detail={submittedAt}
                          state={
                            isSubmitted
                              ? "complete"
                              : status === "Draft"
                                ? "current"
                                : "pending"
                          }
                          last={false}
                        />
                        <TimelineItem
                          title="Processing"
                          detail={
                            status === "Submitted"
                              ? "Bureau validation"
                              : isAdjudicated
                                ? "Validation complete"
                                : "Awaiting submission"
                          }
                          state={
                            isAdjudicated
                              ? "complete"
                              : status === "Submitted"
                                ? "current"
                                : "pending"
                          }
                          last={false}
                        />
                        <TimelineItem
                          title="Adjudicated"
                          detail={adjudicationDetail}
                          state={isAdjudicated ? "complete" : "pending"}
                          last
                        />
                      </View>
                    </>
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

function DetailItem({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.detailItem}>
      <Text style={styles.detailLabel}>{label}</Text>
      <Text style={styles.detailValue}>{value}</Text>
    </View>
  );
}

function TimelineItem({
  title,
  detail,
  state,
  last,
}: {
  title: string;
  detail: string;
  state: "complete" | "current" | "pending";
  last: boolean;
}) {
  return (
    <View style={styles.timelineItem}>
      <View style={styles.timelineTrack}>
        <View
          style={[
            styles.timelineDot,
            state === "complete" && styles.timelineDotComplete,
            state === "current" && styles.timelineDotCurrent,
          ]}
        />
        {!last && <View style={styles.timelineLine} />}
      </View>
      <View style={styles.timelineCopy}>
        <Text style={styles.timelineTitle}>{title}</Text>
        <Text style={styles.timelineDetail}>{detail}</Text>
      </View>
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
    marginBottom: 18,
  },
  headerCopy: { flex: 1, minWidth: 0 },
  headerActions: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "flex-end",
    alignItems: "center",
    gap: 6,
  },
  pageHeaderMobile: { alignItems: "flex-start" },
  title: { color: "#193553", fontSize: 24, fontWeight: "800" },
  subtitle: { color: "#29435f", fontSize: 10, marginTop: 9 },
  backButton: { minHeight: 36, justifyContent: "center", paddingHorizontal: 8 },
  backButtonText: { color: "#0a55b2", fontSize: 10, fontWeight: "700" },
  updateButton: {
    minHeight: 36,
    justifyContent: "center",
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: "#0a55b2",
    borderRadius: 6,
  },
  updateButtonText: { color: "#0a55b2", fontSize: 10, fontWeight: "700" },
  deleteButton: {
    minHeight: 36,
    justifyContent: "center",
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: "#d8a4a0",
    borderRadius: 6,
    backgroundColor: "#fff8f7",
  },
  deleteButtonText: { color: "#a43d35", fontSize: 10, fontWeight: "700" },
  deleteConfirm: {
    minHeight: 52,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    backgroundColor: "#fff8f7",
    borderColor: "#e8c8c5",
    borderWidth: 1,
    borderRadius: 7,
    paddingHorizontal: 14,
    marginBottom: 14,
  },
  deleteConfirmText: { color: "#763c38", fontSize: 10, fontWeight: "700" },
  deleteConfirmActions: { flexDirection: "row", alignItems: "center", gap: 8 },
  detailLayout: { flex: 1, flexDirection: "row", gap: 22 },
  detailLayoutMobile: { flexDirection: "column", gap: 14 },
  rejectedRootLayout: { flexDirection: "column", gap: 22 },
  rejectedDetailLayout: {
    flex: 1,
    minHeight: 323,
    flexDirection: "row",
    gap: 30,
  },
  rejectedSummary: {
    minHeight: 106,
    backgroundColor: "#ffffff",
    borderColor: "#dce5ee",
    borderWidth: 1,
    borderRadius: 9,
    padding: 14,
  },
  rejectedSummaryRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 18,
    paddingHorizontal: 8,
  },
  rejectedBadge: {
    minWidth: 78,
    minHeight: 22,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
    backgroundColor: "#fbeaec",
  },
  rejectedBadgeText: { color: "#8294a8", fontSize: 8 },
  rejectedSummaryText: {
    color: "#29435f",
    fontSize: 10,
    fontWeight: "700",
  },
  rejectionPanel: {
    flex: 1.75,
    minHeight: 323,
    backgroundColor: "#ffffff",
    borderColor: "#dce5ee",
    borderWidth: 1,
    borderRadius: 9,
    padding: 14,
  },
  recommendedPanel: {
    flex: 1,
    minWidth: 220,
    minHeight: 323,
    backgroundColor: "#ffffff",
    borderColor: "#dce5ee",
    borderWidth: 1,
    borderRadius: 9,
    padding: 14,
  },
  rejectionLabel: {
    marginHorizontal: 8,
    marginBottom: 8,
    color: "#29435f",
    fontSize: 10,
    fontWeight: "800",
  },
  feedbackLabel: { marginTop: 22 },
  rejectionCopy: {
    marginHorizontal: 8,
    color: "#29435f",
    fontSize: 10,
    lineHeight: 17,
  },
  rejectedActions: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 14,
    marginHorizontal: 8,
    marginTop: 42,
  },
  editClaimButton: {
    minWidth: 142,
    minHeight: 30,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 6,
    backgroundColor: "#0a55b2",
  },
  editClaimButtonText: { color: "#ffffff", fontSize: 9, fontWeight: "700" },
  resubmitButton: {
    minWidth: 142,
    minHeight: 30,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#0a55b2",
    borderRadius: 6,
    backgroundColor: "#ffffff",
  },
  resubmitButtonText: { color: "#0a55b2", fontSize: 9, fontWeight: "700" },
  recommendedStep: {
    marginLeft: 8,
    color: "#29435f",
    fontSize: 10,
    lineHeight: 26,
  },
  informationPanel: {
    flex: 2,
    minHeight: 488,
    backgroundColor: "#ffffff",
    borderColor: "#dce5ee",
    borderWidth: 1,
    borderRadius: 9,
    padding: 16,
  },
  timelinePanel: {
    flex: 0.9,
    minWidth: 220,
    minHeight: 488,
    backgroundColor: "#ffffff",
    borderColor: "#dce5ee",
    borderWidth: 1,
    borderRadius: 9,
    padding: 16,
  },
  panelMobile: { flex: undefined, width: "100%", minWidth: 0, minHeight: 0 },
  panelTitle: {
    color: "#29435f",
    fontSize: 12,
    fontWeight: "800",
    marginBottom: 8,
  },
  detailItem: { marginHorizontal: 8, marginBottom: 20 },
  detailLabel: {
    color: "#29435f",
    fontSize: 10,
    fontWeight: "800",
    marginBottom: 6,
  },
  detailValue: { color: "#29435f", fontSize: 10 },
  timelineItem: { minHeight: 79, flexDirection: "row", gap: 12 },
  timelineTrack: { width: 24, alignItems: "center" },
  timelineDot: {
    width: 15,
    height: 15,
    borderRadius: 8,
    backgroundColor: "#e4edf4",
    zIndex: 1,
  },
  timelineDotComplete: { backgroundColor: "#16a06a" },
  timelineDotCurrent: { backgroundColor: "#e99313" },
  timelineLine: {
    position: "absolute",
    top: 15,
    bottom: -1,
    width: 1,
    backgroundColor: "#dce5ee",
  },
  timelineCopy: { flex: 1, paddingTop: 2 },
  timelineTitle: { color: "#29435f", fontSize: 10, fontWeight: "700" },
  timelineDetail: { color: "#8294a8", fontSize: 9, marginTop: 6 },
});
