import { router } from "expo-router";
import { useState } from "react";
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  useWindowDimensions,
  View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import {
  AuthButton,
  AuthCheckbox,
  AuthColors,
  AuthInput,
  AuthText,
} from "@/components/auth-ui";
import { MaxContentWidth } from "@/constants/theme";

export default function LoginScreen() {
  const { width } = useWindowDimensions();
  const isMobile = width < 760;
  const [rememberMe, setRememberMe] = useState(false);

  return (
    <View style={styles.page}>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View
            style={[styles.loginShell, isMobile && styles.loginShellMobile]}
          >
            <View
              style={[styles.brandPanel, isMobile && styles.brandPanelMobile]}
            >
              <Pressable
                style={styles.brand}
                onPress={() => router.replace("/")}
              >
                <View style={styles.logo}>
                  <View style={styles.logoVertical} />
                  <View style={styles.logoHorizontal} />
                </View>
                <AuthText
                  variant="brand"
                  color={AuthColors.white}
                  style={styles.brandName}
                >
                  MedFlow
                </AuthText>
              </Pressable>
              <View style={styles.brandMessage}>
                <AuthText
                  variant="hero"
                  color={AuthColors.white}
                  style={styles.brandHeadline}
                >
                  Better care.
                </AuthText>
                <AuthText
                  variant="hero"
                  color="#ffd21f"
                  style={styles.brandAccent}
                >
                  Smarter workflows.
                </AuthText>
                <AuthText
                  variant="small"
                  color={AuthColors.white}
                  style={styles.brandDescription}
                >
                  One secure platform for patients,{"\n"}
                  practitioners, medical claims and bureaus.
                </AuthText>
              </View>
              <View style={styles.benefits}>
                <Benefit label="Electronic Health Records" />
                <Benefit label="Medical Claim Management" />
                <Benefit label="Secure Patient Collaboration" />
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
                <AuthText variant="heading" style={styles.formTitle}>
                  Welcome back
                </AuthText>
                <AuthText
                  variant="body"
                  color={AuthColors.body}
                  style={styles.formSubtitle}
                >
                  Sign in to your MedFlow workspace.
                </AuthText>

                <View style={styles.fields}>
                  <AuthInput
                    label="Email address"
                    placeholder="name@practice.co.za"
                    keyboardType="email-address"
                    autoComplete="email"
                    textContentType="emailAddress"
                  />
                  <AuthInput
                    label="Password"
                    placeholder="Enter your password"
                    secureTextEntry
                    autoComplete="current-password"
                    textContentType="password"
                  />
                </View>

                <View style={styles.formOptions}>
                  <AuthCheckbox
                    label="Remember me"
                    checked={rememberMe}
                    onChange={setRememberMe}
                  />
                  <Pressable accessibilityRole="button">
                    <AuthText
                      variant="small"
                      color={AuthColors.muted}
                      style={styles.forgotText}
                    >
                      Forgot password?
                    </AuthText>
                  </Pressable>
                </View>

                <AuthButton
                  label="Sign in"
                  onPress={submitLogin}
                  style={styles.signInAction}
                />
                <AuthText
                  variant="caption"
                  color={AuthColors.muted}
                  style={styles.orText}
                >
                  or
                </AuthText>
                <AuthButton
                  label="Continue with Microsoft"
                  variant="outline"
                  style={styles.microsoftAction}
                />
                <AuthText
                  variant="small"
                  color={AuthColors.muted}
                  style={styles.registerText}
                >
                  Don&apos;t have an account?{" "}
                  <AuthText
                    variant="link"
                    color={AuthColors.primaryText}
                    style={styles.registerLink}
                    onPress={() => router.navigate("/register")}
                  >
                    Register your practice
                  </AuthText>
                </AuthText>
              </View>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

function submitLogin() {
  if (Platform.OS === "web") {
    window.alert("Sign in button clicked.");
    router.replace("/mfa");
    return;
  }

  // Alert.alert("Sign in", "Sign in button clicked.");
  router.replace("/mfa");
}

function Benefit({ label }: { label: string }) {
  return (
    <View style={styles.benefit}>
      <View style={styles.benefitDot} />
      <AuthText
        variant="small"
        color={AuthColors.white}
        style={styles.benefitText}
      >
        {label}
      </AuthText>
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
  loginShell: {
    width: "100%",
    maxWidth: MaxContentWidth,
    minHeight: 592,
    alignSelf: "center",
    flexDirection: "row",
    backgroundColor: "#ffffff",
    borderColor: "#dce5ee",
    borderWidth: 1,
    borderRadius: 16,
    overflow: "hidden",
  },
  loginShellMobile: { flexDirection: "column", marginVertical: 12 },
  brandPanel: {
    width: "43%",
    minHeight: 592,
    padding: 40,
    backgroundColor: "#0751aa",
    borderRadius: 16,
    justifyContent: "space-between",
  },
  brandPanelMobile: { width: "100%", minHeight: 390, padding: 28 },
  brand: { flexDirection: "row", alignItems: "center", gap: 14 },
  logo: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: "#ffd21f",
    borderWidth: 1,
    borderColor: "#ffffff",
    alignItems: "center",
    justifyContent: "center",
  },
  logoVertical: {
    position: "absolute",
    width: 5,
    height: 26,
    backgroundColor: "#0a4fa8",
  },
  logoHorizontal: { width: 26, height: 5, backgroundColor: "#0a4fa8" },
  brandName: {},
  brandMessage: { marginTop: 32 },
  brandHeadline: {},
  brandAccent: {},
  brandDescription: {
    marginTop: 24,
  },
  benefits: { gap: 16, marginTop: 44 },
  benefit: { flexDirection: "row", alignItems: "center", gap: 14 },
  benefitDot: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: "#ffe01b",
  },
  benefitText: {},
  copyright: { marginTop: 28 },
  formPanel: { flex: 1, justifyContent: "center", padding: 40 },
  formContent: { width: "100%", maxWidth: 400, alignSelf: "center" },
  formTitle: {},
  formSubtitle: { marginTop: 8 },
  fields: { gap: 18, marginTop: 32 },
  formOptions: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
  },
  forgotText: { textDecorationLine: "underline" },
  signInAction: { marginTop: 18 },
  orText: {
    textAlign: "center",
    marginVertical: 18,
  },
  microsoftAction: {},
  registerText: {
    textAlign: "center",
    marginTop: 22,
  },
  registerLink: { textDecorationLine: "underline" },
});
