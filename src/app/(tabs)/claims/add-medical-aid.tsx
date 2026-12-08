import { router } from "expo-router";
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
import { addMedicalAid } from "@/data/medical-aid-store";

export default function AddMedicalAidScreen() {
  const { width } = useWindowDimensions();
  const isMobile = width < 760;
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState("");

  function saveMedicalAid() {
    const normalizedName = name.trim();
    const normalizedCode = code.trim().toUpperCase();
    if (!normalizedName || !normalizedCode) {
      setError("Enter a medical aid name and code.");
      return;
    }

    const added = addMedicalAid(normalizedName, normalizedCode);
    if (!added) {
      setError("A medical aid with this code already exists.");
      return;
    }
    router.replace({
      pathname: "/claims/medical-aid-detail",
      params: { id: String(added.id) },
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
            <View style={[styles.pageHeader, isMobile && styles.pageHeaderMobile]}>
              <Text style={styles.title}>Add Medical Aid</Text>
              <Pressable
                accessibilityRole="button"
                onPress={() => router.navigate("/claims/medical-aids")}
                style={styles.backButton}
              >
                <Text style={styles.backButtonText}>Back to Medical Aids</Text>
              </Pressable>
            </View>

            <View style={styles.formPanel}>
              <Text style={styles.panelTitle}>Medical aid details</Text>
              <View style={[styles.fields, isMobile && styles.fieldsMobile]}>
                <FormField
                  label="Medical aid name"
                  value={name}
                  onChangeText={(value) => {
                    setName(value);
                    setError("");
                  }}
                  placeholder="e.g. Discovery Health"
                />
                <FormField
                  label="Code"
                  value={code}
                  onChangeText={(value) => {
                    setCode(value);
                    setError("");
                  }}
                  placeholder="e.g. DHS"
                  autoCapitalize="characters"
                />
              </View>
              {error ? <Text style={styles.errorText}>{error}</Text> : null}
              <View style={styles.actions}>
                <Pressable
                  accessibilityRole="button"
                  onPress={() => router.navigate("/claims/medical-aids")}
                  style={styles.secondaryButton}
                >
                  <Text style={styles.secondaryButtonText}>Cancel</Text>
                </Pressable>
                <Pressable
                  accessibilityRole="button"
                  onPress={saveMedicalAid}
                  style={styles.primaryButton}
                >
                  <Text style={styles.primaryButtonText}>Add medical aid</Text>
                </Pressable>
              </View>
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
  actions: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginTop: 26,
  },
  primaryButton: {
    minHeight: 38,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 16,
    borderRadius: 7,
    backgroundColor: "#0a55b2",
  },
  primaryButtonText: { color: "#ffffff", fontSize: 10, fontWeight: "700" },
  secondaryButton: {
    minHeight: 38,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: "#0a55b2",
    borderRadius: 7,
    backgroundColor: "#ffffff",
  },
  secondaryButtonText: { color: "#0a55b2", fontSize: 10, fontWeight: "700" },
  errorText: { color: "#a43d35", fontSize: 10, marginTop: 12 },
});