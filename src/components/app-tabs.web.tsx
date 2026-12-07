import {
    TabList,
    TabListProps,
    Tabs,
    TabSlot,
    TabTrigger,
    TabTriggerSlotProps,
} from "expo-router/ui";
import { SymbolView } from "expo-symbols";
import { Pressable, StyleSheet, useColorScheme, View } from "react-native";

import { ExternalLink } from "./external-link";
import { ThemedText } from "./themed-text";
import { ThemedView } from "./themed-view";

import { Colors, MaxContentWidth, Spacing } from "@/constants/theme";

export default function AppTabs() {
  return (
    <Tabs>
      <TabSlot style={{ height: "100%" }} />
      <TabList asChild>
        <CustomTabList>
          <TabTrigger name="home" href="/" asChild>
            <TabButton>Home</TabButton>
          </TabTrigger>
          <TabTrigger name="explore" href="/explore" asChild>
            <TabButton>Explore</TabButton>
          </TabTrigger>
          <TabTrigger name="login" href="/login" asChild>
            <View style={styles.hiddenRouteTrigger} />
          </TabTrigger>
          <TabTrigger name="register" href="/register" asChild>
            <View style={styles.hiddenRouteTrigger} />
          </TabTrigger>
          <TabTrigger name="mfa" href="/mfa" asChild>
            <View style={styles.hiddenRouteTrigger} />
          </TabTrigger>
          <TabTrigger name="forgot-password" href="/forgot-password" asChild>
            <View style={styles.hiddenRouteTrigger} />
          </TabTrigger>
          <TabTrigger name="reset-password" href="/reset-password" asChild>
            <View style={styles.hiddenRouteTrigger} />
          </TabTrigger>
          <TabTrigger name="dashboard" href="/dashboard" asChild>
            <View style={styles.hiddenRouteTrigger} />
          </TabTrigger>
          <TabTrigger name="profile" href="/profile" asChild>
            <View style={styles.hiddenRouteTrigger} />
          </TabTrigger>
          <TabTrigger
            name="register-practice"
            href="/register-practice"
            asChild
          >
            <View style={styles.hiddenRouteTrigger} />
          </TabTrigger>
          <TabTrigger name="patients" href="/patients" asChild>
            <View style={styles.hiddenRouteTrigger} />
          </TabTrigger>
          <TabTrigger name="register-patient" href="/register-patient" asChild>
            <View style={styles.hiddenRouteTrigger} />
          </TabTrigger>
          <TabTrigger name="patient-profile" href="/patient-profile" asChild>
            <View style={styles.hiddenRouteTrigger} />
          </TabTrigger>
          <TabTrigger
            name="consent-management"
            href="/consent-management"
            asChild
          >
            <View style={styles.hiddenRouteTrigger} />
          </TabTrigger>
          <TabTrigger
            name="patient-documents"
            href="/patient-documents"
            asChild
          >
            <View style={styles.hiddenRouteTrigger} />
          </TabTrigger>
          <TabTrigger name="clinical-notes" href="/clinical-notes" asChild>
            <View style={styles.hiddenRouteTrigger} />
          </TabTrigger>
          <TabTrigger name="diagnoses" href="/diagnoses" asChild>
            <View style={styles.hiddenRouteTrigger} />
          </TabTrigger>
          <TabTrigger name="medications" href="/medications" asChild>
            <View style={styles.hiddenRouteTrigger} />
          </TabTrigger>
          <TabTrigger name="appointments" href="/appointments" asChild>
            <View style={styles.hiddenRouteTrigger} />
          </TabTrigger>
          <TabTrigger
            name="appointment-details"
            href="/appointment-details"
            asChild
          >
            <View style={styles.hiddenRouteTrigger} />
          </TabTrigger>
          <TabTrigger name="consultations" href="/consultations" asChild>
            <View style={styles.hiddenRouteTrigger} />
          </TabTrigger>
          <TabTrigger name="claims" href="/claims" asChild>
            <View style={styles.hiddenRouteTrigger} />
          </TabTrigger>
          <TabTrigger name="claim-detail" href="/claim-detail" asChild>
            <View style={styles.hiddenRouteTrigger} />
          </TabTrigger>
          <TabTrigger name="medical-aids" href="/medical-aids" asChild>
            <View style={styles.hiddenRouteTrigger} />
          </TabTrigger>
          <TabTrigger name="add-medical-aid" href="/add-medical-aid" asChild>
            <View style={styles.hiddenRouteTrigger} />
          </TabTrigger>
          <TabTrigger
            name="medical-aid-detail"
            href="/medical-aid-detail"
            asChild
          >
            <View style={styles.hiddenRouteTrigger} />
          </TabTrigger>
          <TabTrigger
            name="membership-details"
            href="/membership-details"
            asChild
          >
            <View style={styles.hiddenRouteTrigger} />
          </TabTrigger>
          <TabTrigger name="documents" href="/documents" asChild>
            <View style={styles.hiddenRouteTrigger} />
          </TabTrigger>
          <TabTrigger name="messages" href="/messages" asChild>
            <View style={styles.hiddenRouteTrigger} />
          </TabTrigger>
          <TabTrigger name="notifications" href="/notifications" asChild>
            <View style={styles.hiddenRouteTrigger} />
          </TabTrigger>
          <TabTrigger name="tasks" href="/tasks" asChild>
            <View style={styles.hiddenRouteTrigger} />
          </TabTrigger>
          <TabTrigger name="reports" href="/reports" asChild>
            <View style={styles.hiddenRouteTrigger} />
          </TabTrigger>
          <TabTrigger name="audit-logs" href="/audit-logs" asChild>
            <View style={styles.hiddenRouteTrigger} />
          </TabTrigger>
          <TabTrigger name="users-roles" href="/users-roles" asChild>
            <View style={styles.hiddenRouteTrigger} />
          </TabTrigger>
          <TabTrigger name="settings" href="/settings" asChild>
            <View style={styles.hiddenRouteTrigger} />
          </TabTrigger>
        </CustomTabList>
      </TabList>
    </Tabs>
  );
}

export function TabButton({
  children,
  isFocused,
  ...props
}: TabTriggerSlotProps) {
  return (
    <Pressable {...props} style={({ pressed }) => pressed && styles.pressed}>
      <ThemedView
        type={isFocused ? "backgroundSelected" : "backgroundElement"}
        style={styles.tabButtonView}
      >
        <ThemedText
          type="small"
          themeColor={isFocused ? "text" : "textSecondary"}
        >
          {children}
        </ThemedText>
      </ThemedView>
    </Pressable>
  );
}

export function CustomTabList(props: TabListProps) {
  const scheme = useColorScheme();
  const colors = Colors[scheme === "unspecified" ? "light" : scheme];

  return (
    <View {...props} style={styles.tabListContainer}>
      <ThemedView type="backgroundElement" style={styles.innerContainer}>
        <ThemedText type="smallBold" style={styles.brandText}>
          Expo Starter
        </ThemedText>

        {props.children}

        <ExternalLink href="https://docs.expo.dev" asChild>
          <Pressable style={styles.externalPressable}>
            <ThemedText type="link">Docs</ThemedText>
            <SymbolView
              tintColor={colors.text}
              name={{ ios: "arrow.up.right.square", web: "link" }}
              size={12}
            />
          </Pressable>
        </ExternalLink>
      </ThemedView>
    </View>
  );
}

const styles = StyleSheet.create({
  tabListContainer: {
    display: "none",
    position: "absolute",
    width: "100%",
    padding: Spacing.three,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
  },
  hiddenRouteTrigger: { display: "none" },
  innerContainer: {
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.five,
    borderRadius: Spacing.five,
    flexDirection: "row",
    alignItems: "center",
    flexGrow: 1,
    gap: Spacing.two,
    maxWidth: MaxContentWidth,
  },
  brandText: {
    marginRight: "auto",
  },
  pressed: {
    opacity: 0.7,
  },
  tabButtonView: {
    paddingVertical: Spacing.one,
    paddingHorizontal: Spacing.three,
    borderRadius: Spacing.three,
  },
  externalPressable: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: Spacing.one,
    marginLeft: Spacing.three,
  },
});
