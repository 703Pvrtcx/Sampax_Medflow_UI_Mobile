import { router } from "expo-router";
import { useState } from "react";
import {
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { DashboardSidebar } from "@/components/dashboard-sidebar";
import { DashboardTopBar } from "@/components/dashboard-topbar";
import { FontSizes, MaxContentWidth } from "@/constants/theme";

const fields = [
  ["Practice / organisation name", "MedFlow Medical Centre"],
  ["Practice registration number", "2026/123456/07"],
  ["Contact email", "admin@practice.co.za"],
  ["Contact number", "+27 11 000 0000"],
  ["Physical address", "123 Health Street"],
  ["Province", "Gauteng"],
  ["Primary practitioner", "Dr. Example"],
  ["Practice type", "General Practice"],
];

export default function RegisterPracticeScreen() {
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [authorised, setAuthorised] = useState(false);

  return (
    <View style={styles.page}>
      <SafeAreaView style={styles.safeArea}>
        <DashboardTopBar />
        <View style={styles.layout}>
          <DashboardSidebar />
          <View style={styles.content}>
            <View style={styles.contentInner}>
              <ScrollView contentContainerStyle={styles.body}>
                <Text style={styles.title}>Register Practice</Text>
                <Text style={styles.subtitle}>
                  Set up your organisation and first practitioner account.
                </Text>
                <View style={styles.formCard}>
                  <Text style={styles.sectionTitle}>Practice details</Text>
                  <View style={styles.fieldsGrid}>
                    {fields.map(([label, value]) => (
                      <View key={label} style={styles.field}>
                        <Text style={styles.label}>{label}</Text>
                        <TextInput
                          style={styles.input}
                          placeholder={value}
                          placeholderTextColor="#8294a8"
                        />
                      </View>
                    ))}
                  </View>
                  <Text style={styles.complianceTitle}>
                    Security & compliance
                  </Text>
                  <Checkbox
                    checked={termsAccepted}
                    onPress={() => setTermsAccepted((checked) => !checked)}
                    label="I agree to the MedFlow terms and privacy notice"
                  />
                  <Checkbox
                    checked={authorised}
                    onPress={() => setAuthorised((checked) => !checked)}
                    label="I confirm that this organisation is authorised to process patient information"
                  />
                  <Pressable
                    style={styles.createButton}
                    onPress={() => router.replace("/dashboard")}
                  >
                    <Text style={styles.createButtonText}>Create practice</Text>
                  </Pressable>
                </View>
              </ScrollView>
            </View>
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
}

function Checkbox({
  checked,
  label,
  onPress,
}: {
  checked: boolean;
  label: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      style={styles.checkboxRow}
      onPress={onPress}
      accessibilityRole="checkbox"
      accessibilityState={{ checked }}
    >
      <View style={[styles.checkboxBox, checked && styles.checkboxBoxChecked]}>
        {checked && <Text style={styles.checkboxMark}>✓</Text>}
      </View>
      <Text style={styles.checkbox}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: "#f7faff" },
  safeArea: { flex: 1 },
  layout: { flex: 1, flexDirection: "row" },
  content: { flex: 1 },
  contentInner: {
    flex: 1,
    width: "100%",
    maxWidth: MaxContentWidth,
    alignSelf: "center",
  },
  topBar: {
    height: 56,
    backgroundColor: "#ffffff",
    borderBottomColor: "#dce5ee",
    borderBottomWidth: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    paddingHorizontal: 28,
    gap: 24,
  },
  search: { color: "#8294a8", fontSize: FontSizes.caption },
  userName: { color: "#8294a8", fontSize: FontSizes.caption },
  body: { padding: 24, flexGrow: 1 },
  title: { color: "#193553", fontSize: FontSizes.heading, fontWeight: "800" },
  subtitle: { color: "#29435f", fontSize: FontSizes.body, marginTop: 8 },
  formCard: {
    backgroundColor: "#ffffff",
    borderColor: "#dce5ee",
    borderWidth: 1,
    borderRadius: 9,
    padding: 22,
    marginTop: 18,
  },
  sectionTitle: {
    color: "#29435f",
    fontSize: FontSizes.section,
    fontWeight: "800",
  },
  fieldsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    columnGap: 22,
    rowGap: 16,
    marginTop: 2,
  },
  field: { width: "48%", marginTop: 2 },
  label: { color: "#8294a8", fontSize: FontSizes.label, marginBottom: 6 },
  input: {
    height: 32,
    borderColor: "#dce5ee",
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 10,
    color: "#29435f",
    fontSize: FontSizes.body,
  },
  complianceTitle: {
    color: "#29435f",
    fontSize: FontSizes.section,
    fontWeight: "800",
    marginTop: 24,
    marginBottom: 12,
  },
  checkboxRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 12,
  },
  checkboxBox: {
    width: 15,
    height: 15,
    borderColor: "#a9bacb",
    borderWidth: 1,
    borderRadius: 3,
    alignItems: "center",
    justifyContent: "center",
  },
  checkboxBoxChecked: { backgroundColor: "#0751aa", borderColor: "#0751aa" },
  checkboxMark: {
    color: "#ffffff",
    fontSize: 11,
    lineHeight: 13,
    fontWeight: "800",
  },
  checkbox: { flex: 1, color: "#29435f", fontSize: FontSizes.body },
  createButton: {
    alignSelf: "flex-end",
    backgroundColor: "#0751aa",
    borderRadius: 6,
    paddingHorizontal: 34,
    paddingVertical: 10,
    marginTop: 28,
  },
  createButtonText: {
    color: "#ffffff",
    fontSize: FontSizes.body,
    fontWeight: "700",
  },
});
