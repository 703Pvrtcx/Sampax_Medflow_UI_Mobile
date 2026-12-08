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
import { FontSizes, MaxContentWidth } from "@/constants/theme";

function firstParam(value?: string | string[]) {
  return Array.isArray(value) ? value[0] : value;
}

export default function MembershipDetailsScreen() {
  const params = useLocalSearchParams<{
    medicalAid?: string | string[];
    code?: string | string[];
  }>();
  const { width } = useWindowDimensions();
  const isMobile = width < 760;
  const [medicalAid, setMedicalAid] = useState(
    () => firstParam(params.medicalAid) ?? "",
  );
  const [memberNumber, setMemberNumber] = useState("");
  const [dependentCode, setDependentCode] = useState("");
  const [patientId, setPatientId] = useState("");
  const [verificationState, setVerificationState] = useState<
    "idle" | "verified" | "error"
  >("idle");

  function updateField(setter: (value: string) => void) {
    return (value: string) => {
      setter(value);
      setVerificationState("idle");
    };
  }

  function verifyMembership() {
    const isComplete = [
      medicalAid,
      memberNumber,
      dependentCode,
      patientId,
    ].every((value) => value.trim().length > 0);
    setVerificationState(isComplete ? "verified" : "error");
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
              <Text style={styles.title}>Membership Details</Text>
              <Pressable
                accessibilityRole="button"
                onPress={() => router.navigate("/claims/medical-aids")}
                style={styles.backButton}
              >
                <Text style={styles.backButtonText}>Back to Medical Aids</Text>
              </Pressable>
            </View>

            <View style={styles.formPanel}>
              <Text style={styles.panelTitle}>Verify patient membership</Text>
              <View style={[styles.fields, isMobile && styles.fieldsMobile]}>
                <FormField
                  label="Medical aid"
                  value={medicalAid}
                  onChangeText={updateField(setMedicalAid)}
                  placeholder="Enter medical aid"
                />
                <FormField
                  label="Membership number"
                  value={memberNumber}
                  onChangeText={updateField(setMemberNumber)}
                  placeholder="Enter membership number"
                />
                <FormField
                  label="Dependent code"
                  value={dependentCode}
                  onChangeText={updateField(setDependentCode)}
                  placeholder="e.g. 00"
                  autoCapitalize="characters"
                />
                <FormField
                  label="Patient ID number"
                  value={patientId}
                  onChangeText={updateField(setPatientId)}
                  placeholder="Enter patient ID number"
                />
              </View>

              {verificationState === "error" && (
                <Text style={styles.errorText}>
                  Complete all fields before verifying membership.
                </Text>
              )}

              <Pressable
                accessibilityRole="button"
                onPress={verifyMembership}
                style={styles.primaryButton}
              >
                <Text style={styles.primaryButtonText}>Verify membership</Text>
              </Pressable>

              {verificationState === "verified" && (
                <View style={styles.successPanel}>
                  <Text style={styles.successTitle}>Membership verified</Text>
                  <Text style={styles.successText}>
                    Patient is active and eligible for benefits on the
                    verification date.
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

function FormField({
  label,
  value,
  onChangeText,
  placeholder,
  autoCapitalize = "sentences",
}: {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  placeholder: string;
  autoCapitalize?: "none" | "sentences" | "words" | "characters";
}) {
  return (
    <View style={styles.field}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <TextInput
        accessibilityLabel={label}
        autoCapitalize={autoCapitalize}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#8294a8"
        style={styles.input}
        value={value}
      />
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
  backButton: { minHeight: 36, justifyContent: "center", paddingHorizontal: 8 },
  backButtonText: { color: "#0a55b2", fontSize: 10, fontWeight: "700" },
  formPanel: {
    minHeight: 428,
    backgroundColor: "#ffffff",
    borderColor: "#dce5ee",
    borderWidth: 1,
    borderRadius: 9,
    padding: 22,
  },
  panelTitle: {
    color: "#29435f",
    fontSize: 12,
    fontWeight: "800",
    marginBottom: 8,
  },
  fields: { flexDirection: "row", flexWrap: "wrap", gap: 18, marginTop: 4 },
  fieldsMobile: { flexDirection: "column", gap: 14 },
  field: { flex: 1, flexBasis: "46%", minWidth: 220 },
  fieldLabel: { color: "#8294a8", fontSize: 9, marginBottom: 5 },
  input: {
    minHeight: 38,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: "#dce5ee",
    borderRadius: 6,
    color: "#29435f",
    fontSize: 10,
    backgroundColor: "#ffffff",
  },
  primaryButton: {
    minHeight: 38,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 16,
    borderRadius: 7,
    backgroundColor: "#0a55b2",
    alignSelf: "flex-start",
    marginTop: 26,
  },
  primaryButtonText: { color: "#ffffff", fontSize: 10, fontWeight: "700" },
  errorText: { color: "#a43d35", fontSize: 10, marginTop: 12 },
  successPanel: {
    marginTop: 28,
    padding: 18,
    backgroundColor: "#eaf5f1",
    borderColor: "#c7e7da",
    borderWidth: 1,
    borderRadius: 7,
  },
  successTitle: { color: "#29435f", fontSize: 11, fontWeight: "800" },
  successText: { color: "#29435f", fontSize: 10, marginTop: 7, lineHeight: 16 },
});
