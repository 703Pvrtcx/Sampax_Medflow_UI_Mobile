import { router } from "expo-router";
import { useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  useWindowDimensions,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import {
  AuthBrand,
  AuthButton,
  AuthColors,
  AuthInput,
  AuthText,
} from "@/components/auth-ui";

const MaxContentWidth = 1180;

export default function ResetPasswordScreen() {
  const { width } = useWindowDimensions();
  const isMobile = width < 760;
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  function resetPassword() {
    if (password.length < 8) {
      setError("Use at least 8 characters for your new password.");
      setMessage("");
      return;
    }

    if (password !== confirmPassword) {
      setError("The passwords don’t match. Check both fields and try again.");
      setMessage("");
      return;
    }

    setError("");
    setMessage(
      "Password changes aren’t connected in this preview. No changes were made to your account.",
    );
  }

  return (
    <View style={styles.page}>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={[styles.authShell, isMobile && styles.authShellMobile]}>
            <View
              style={[styles.brandPanel, isMobile && styles.brandPanelMobile]}
            >
              <AuthBrand onPress={() => router.replace("/")} inverted />
              <View style={styles.brandMessage}>
                <AuthText variant="hero" color={AuthColors.white}>
                  Better care.
                </AuthText>
                <AuthText variant="hero" color="#ffd21f">
                  Smarter workflows.
                </AuthText>
                <AuthText
                  variant="small"
                  color={AuthColors.white}
                  style={styles.brandDescription}
                >
                  Choose a new password to secure your MedFlow workspace.
                </AuthText>
              </View>
              <AuthText
                variant="caption"
                color="#d7e8ff"
                style={styles.copyright}
              >
                Copyright 2026 MedFlow - Secure healthcare platform
              </AuthText>
            </View>

            <View style={styles.formPanel}>
              <View style={styles.formContent}>
                <AuthText variant="heading">Reset your password</AuthText>
                <AuthText
                  variant="body"
                  color={AuthColors.body}
                  style={styles.subtitle}
                >
                  Enter your new password below.
                </AuthText>

                <View style={styles.fields}>
                  <AuthInput
                    label="New password"
                    placeholder="At least 8 characters"
                    value={password}
                    onChangeText={(value) => {
                      setPassword(value);
                      setError("");
                      setMessage("");
                    }}
                    secureTextEntry
                    autoComplete="new-password"
                    textContentType="newPassword"
                  />
                  <AuthInput
                    label="Confirm new password"
                    placeholder="Re-enter your new password"
                    value={confirmPassword}
                    onChangeText={(value) => {
                      setConfirmPassword(value);
                      setError("");
                      setMessage("");
                    }}
                    secureTextEntry
                    autoComplete="new-password"
                    textContentType="newPassword"
                    onSubmitEditing={resetPassword}
                  />
                </View>

                {error ? (
                  <AuthText
                    accessibilityRole="alert"
                    variant="small"
                    color="#b42318"
                    style={styles.feedback}
                  >
                    {error}
                  </AuthText>
                ) : null}
                {message ? (
                  <AuthText
                    accessibilityRole="alert"
                    variant="small"
                    color={AuthColors.body}
                    style={styles.feedback}
                  >
                    {message}
                  </AuthText>
                ) : null}

                <AuthButton
                  label="Reset password"
                  onPress={resetPassword}
                  style={styles.submitButton}
                />

                <Pressable
                  accessibilityRole="button"
                  onPress={() => router.navigate("/login")}
                  style={styles.backAction}
                >
                  <AuthText
                    variant="link"
                    color={AuthColors.primaryText}
                    style={styles.backLink}
                  >
                    Back to sign in
                  </AuthText>
                </Pressable>
              </View>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: "#f7faff" },
  safeArea: { flex: 1 },
  scrollContent: {
    flexGrow: 1,
    minHeight: "100%",
    justifyContent: "center",
    padding: 24,
  },
  authShell: {
    width: "100%",
    maxWidth: MaxContentWidth,
    minHeight: 592,
    alignSelf: "center",
    flexDirection: "row",
    backgroundColor: AuthColors.white,
    borderColor: AuthColors.border,
    borderWidth: 1,
    borderRadius: 16,
    overflow: "hidden",
  },
  authShellMobile: { flexDirection: "column", marginVertical: 12 },
  brandPanel: {
    width: "43%",
    minHeight: 592,
    padding: 40,
    backgroundColor: AuthColors.primary,
    justifyContent: "space-between",
  },
  brandPanelMobile: { width: "100%", minHeight: 320, padding: 28 },
  brandMessage: { marginTop: 32 },
  brandDescription: { marginTop: 24 },
  copyright: { marginTop: 28 },
  formPanel: { flex: 1, justifyContent: "center", padding: 40 },
  formContent: { width: "100%", maxWidth: 400, alignSelf: "center" },
  subtitle: { marginTop: 8 },
  fields: { gap: 18, marginTop: 32 },
  feedback: { marginTop: 14 },
  submitButton: { marginTop: 24 },
  backAction: {
    minHeight: 44,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 12,
  },
  backLink: { textDecorationLine: "underline" },
});
