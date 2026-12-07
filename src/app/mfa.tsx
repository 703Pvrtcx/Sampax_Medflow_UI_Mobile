import { router } from "expo-router";
import { useState } from "react";
import {
  Alert,
  Platform,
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
import { MaxContentWidth } from "@/constants/theme";

export default function MfaScreen() {
  const { width } = useWindowDimensions();
  const isMobile = width < 760;
  const [verificationCode, setVerificationCode] = useState("");

  function updateVerificationCode(value: string) {
    setVerificationCode(value.replace(/\D/g, "").slice(0, 6));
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
                  Complete this security check to continue to your MedFlow
                  workspace.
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
                <AuthText variant="heading">Verify your identity</AuthText>
                <AuthText
                  variant="body"
                  color={AuthColors.body}
                  style={styles.subtitle}
                >
                  Enter the 6-digit code sent to your registered device.
                </AuthText>

                <View style={styles.fields}>
                  <AuthInput
                    label="Verification code"
                    placeholder="000000"
                    value={verificationCode}
                    onChangeText={updateVerificationCode}
                    keyboardType="number-pad"
                    autoComplete="one-time-code"
                    textContentType="oneTimeCode"
                    maxLength={6}
                    style={styles.codeInput}
                  />
                </View>

                <AuthButton
                  label="Verify"
                  onPress={showVerifyAlert}
                  style={styles.verifyButton}
                />

                <View style={styles.resendRow}>
                  <AuthText variant="small" color={AuthColors.muted}>
                    Didn&apos;t receive a code?
                  </AuthText>
                  <Pressable
                    accessibilityRole="button"
                    onPress={showResendAlert}
                  >
                    <AuthText
                      variant="link"
                      color={AuthColors.primaryText}
                      style={styles.linkText}
                    >
                      Resend code
                    </AuthText>
                  </Pressable>
                </View>

                <Pressable
                  accessibilityRole="button"
                  onPress={showAlternateAlert}
                  style={styles.alternateAction}
                >
                  <AuthText
                    variant="small"
                    color={AuthColors.primaryText}
                    style={styles.linkText}
                  >
                    Use another verification method
                  </AuthText>
                </Pressable>

                <View style={styles.divider} />
                <AuthText
                  variant="caption"
                  color={AuthColors.muted}
                  style={styles.securityNote}
                >
                  Security tip: MedFlow will never ask for your password by
                  email.
                </AuthText>
              </View>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

function showVerifyAlert() {
  router.replace("/dashboard");
}

function showResendAlert() {
  showAlert("Resend code", "A new verification code has been sent.");
}

function showAlternateAlert() {
  showAlert("Verification method", "Choose another verification method.");
}

function showAlert(title: string, message: string) {
  if (Platform.OS === "web") {
    window.alert(message);
    return;
  }

  Alert.alert(title, message);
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
  codeInput: {
    textAlign: "center",
    letterSpacing: 8,
  },
  verifyButton: { marginTop: 24 },
  resendRow: {
    minHeight: 44,
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginTop: 14,
  },
  linkText: { textDecorationLine: "underline" },
  alternateAction: {
    minHeight: 44,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 4,
  },
  divider: {
    height: 1,
    backgroundColor: "#e5ebf2",
    marginTop: 18,
  },
  securityNote: {
    textAlign: "center",
    marginTop: 18,
  },
});
