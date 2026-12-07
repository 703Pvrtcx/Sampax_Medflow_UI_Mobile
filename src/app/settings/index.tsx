import { useState } from "react";
import { router } from "expo-router";
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { DashboardSection } from "@/components/dashboard-section";

const notificationOptions = [
  "Appointment reminders",
  "Claim status notifications",
  "Marketing communications",
];
const securityOptions = ["Require MFA", "Session timeout", "Audit logging"];

export default function SettingsScreen() {
  const [practiceName, setPracticeName] = useState("MedFlow Medical Centre");
  const [email, setEmail] = useState("admin@practice.co.za");
  const [duration, setDuration] = useState("30 minutes");
  const [timezone, setTimezone] = useState("Africa/Johannesburg");
  const [enabled, setEnabled] = useState<Record<string, boolean>>({
    "Appointment reminders": false,
    "Claim status notifications": false,
    "Marketing communications": false,
    "Require MFA": false,
    "Session timeout": false,
    "Audit logging": false,
  });
  const [saved, setSaved] = useState(false);

  function toggleOption(option: string, value: boolean) {
    setEnabled((current) => ({ ...current, [option]: value }));
    setSaved(false);
  }

  return (
    <DashboardSection active="Settings" title="Settings">
      <View style={styles.panel}>
        <Text style={styles.panelTitle}>Practice settings</Text>
        <View style={styles.fields}>
          <FormField
            label="Practice name"
            value={practiceName}
            onChangeText={(value) => {
              setPracticeName(value);
              setSaved(false);
            }}
          />
          <FormField
            label="Primary email"
            value={email}
            onChangeText={(value) => {
              setEmail(value);
              setSaved(false);
            }}
          />
          <FormField
            label="Default consultation duration"
            value={duration}
            onChangeText={(value) => {
              setDuration(value);
              setSaved(false);
            }}
          />
          <FormField
            label="Timezone"
            value={timezone}
            onChangeText={(value) => {
              setTimezone(value);
              setSaved(false);
            }}
          />
        </View>

        <View style={styles.preferences}>
          <PreferenceGroup
            title="Notifications"
            options={notificationOptions}
            enabled={enabled}
            onToggle={toggleOption}
          />
          <PreferenceGroup
            title="Security"
            options={securityOptions}
            enabled={enabled}
            onToggle={toggleOption}
          />
        </View>

        <View style={styles.tools}>
          <Text style={styles.groupTitle}>Workspace tools</Text>
          <View style={styles.toolLinks}>
            <Pressable
              accessibilityRole="button"
              onPress={() => router.navigate("/settings/integrations")}
              style={styles.toolLink}
            >
              <View style={styles.toolLinkCopy}>
                <Text style={styles.toolLinkTitle}>Integrations &amp; API</Text>
                <Text style={styles.toolLinkDetail}>
                  Manage connected services and API access
                </Text>
              </View>
              <Text style={styles.toolArrow}>→</Text>
            </Pressable>
            <Pressable
              accessibilityRole="button"
              onPress={() => router.navigate("/settings/support")}
              style={styles.toolLink}
            >
              <View style={styles.toolLinkCopy}>
                <Text style={styles.toolLinkTitle}>Support Centre</Text>
                <Text style={styles.toolLinkDetail}>
                  Find guides or contact MedFlow support
                </Text>
              </View>
              <Text style={styles.toolArrow}>→</Text>
            </Pressable>
          </View>
        </View>

        <View style={styles.footer}>
          {saved ? (
            <Text accessibilityLiveRegion="polite" style={styles.savedText}>
              Settings saved
            </Text>
          ) : null}
          <Pressable
            accessibilityRole="button"
            onPress={() => setSaved(true)}
            style={styles.saveButton}
          >
            <Text style={styles.saveButtonText}>Save settings</Text>
          </Pressable>
        </View>
      </View>
    </DashboardSection>
  );
}

function FormField({
  label,
  value,
  onChangeText,
}: {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
}) {
  return (
    <View style={styles.field}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <TextInput
        accessibilityLabel={label}
        onChangeText={onChangeText}
        style={styles.input}
        value={value}
      />
    </View>
  );
}

function PreferenceGroup({
  title,
  options,
  enabled,
  onToggle,
}: {
  title: string;
  options: string[];
  enabled: Record<string, boolean>;
  onToggle: (option: string, value: boolean) => void;
}) {
  return (
    <View style={styles.group}>
      <Text style={styles.groupTitle}>{title}</Text>
      {options.map((option) => (
        <Pressable
          key={option}
          accessibilityRole="checkbox"
          accessibilityState={{ checked: enabled[option] }}
          onPress={() => onToggle(option, !enabled[option])}
          style={styles.preferenceRow}
        >
          <View
            style={[styles.checkbox, enabled[option] && styles.checkboxChecked]}
          >
            {enabled[option] ? <Text style={styles.checkmark}>✓</Text> : null}
          </View>
          <Text style={styles.preferenceLabel}>{option}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  panel: {
    minHeight: 488,
    padding: 14,
    marginTop: 24,
    borderWidth: 1,
    borderColor: "#dce5ee",
    borderRadius: 9,
    backgroundColor: "#ffffff",
  },
  panelTitle: { color: "#29435f", fontSize: 12, fontWeight: "800" },
  fields: {
    flexDirection: "row",
    flexWrap: "wrap",
    columnGap: 22,
    rowGap: 14,
    paddingHorizontal: 8,
    marginTop: 4,
  },
  field: { flex: 1, flexBasis: 320, minWidth: 220, gap: 5 },
  fieldLabel: { color: "#8294a8", fontSize: 9 },
  input: {
    minHeight: 38,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: "#dce5ee",
    borderRadius: 6,
    color: "#29435f",
    fontSize: 10,
  },
  preferences: {
    flexDirection: "row",
    flexWrap: "wrap",
    columnGap: 24,
    rowGap: 18,
    marginTop: 22,
    paddingHorizontal: 8,
  },
  tools: { marginTop: 22, paddingHorizontal: 8 },
  toolLinks: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    marginTop: 8,
  },
  toolLink: {
    flex: 1,
    flexBasis: 260,
    minHeight: 56,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: "#dce5ee",
    borderRadius: 7,
    backgroundColor: "#ffffff",
  },
  toolLinkCopy: { flex: 1, gap: 4 },
  toolLinkTitle: { color: "#29435f", fontSize: 10, fontWeight: "700" },
  toolLinkDetail: { color: "#8294a8", fontSize: 9 },
  toolArrow: { color: "#0a55b2", fontSize: 16 },
  group: { flex: 1, flexBasis: 280, gap: 2 },
  groupTitle: {
    marginBottom: 4,
    color: "#29435f",
    fontSize: 12,
    fontWeight: "800",
  },
  preferenceRow: {
    minHeight: 25,
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: 6,
  },
  checkbox: {
    width: 10,
    height: 10,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#8294a8",
    borderRadius: 1,
  },
  checkboxChecked: { borderColor: "#0a55b2", backgroundColor: "#0a55b2" },
  checkmark: { color: "#ffffff", fontSize: 8, lineHeight: 9 },
  preferenceLabel: { color: "#29435f", fontSize: 10 },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    gap: 14,
    marginTop: "auto",
    paddingHorizontal: 8,
    paddingTop: 20,
  },
  savedText: { color: "#32754b", fontSize: 10 },
  saveButton: {
    minHeight: 38,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 16,
    borderRadius: 7,
    backgroundColor: "#0a55b2",
  },
  saveButtonText: { color: "#ffffff", fontSize: 10, fontWeight: "700" },
});
