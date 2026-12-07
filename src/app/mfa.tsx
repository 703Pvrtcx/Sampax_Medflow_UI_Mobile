import { router } from "expo-router";
import {
    Alert,
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function MfaScreen() {
  return (
    <View style={styles.page}>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.card}>
            <Pressable style={styles.brand} onPress={() => router.replace("/")}>
              <View style={styles.logo}>
                <View style={styles.logoVertical} />
                <View style={styles.logoHorizontal} />
              </View>
              <Text style={styles.brandName}>MedFlow</Text>
            </Pressable>

            <Text style={styles.title}>Verify your identity</Text>
            <Text style={styles.subtitle}>
              Enter the 6-digit code sent to your registered device.
            </Text>

            <View style={styles.form}>
              <Text style={styles.label}>Verification code</Text>
              <TextInput
                style={styles.input}
                placeholder="------"
                placeholderTextColor="#8294a8"
                keyboardType="number-pad"
                maxLength={6}
                textAlign="left"
              />
              <Pressable style={styles.verifyButton} onPress={showVerifyAlert}>
                <Text style={styles.verifyButtonText}>Verify</Text>
              </Pressable>
              <View style={styles.resendRow}>
                <Text style={styles.mutedText}>Didn't receive a code?</Text>
                <Pressable onPress={showResendAlert}>
                  <Text style={styles.linkText}>Resend code</Text>
                </Pressable>
              </View>
              <Pressable onPress={showAlternateAlert}>
                <Text style={styles.alternateText}>
                  Use another verification method
                </Text>
              </Pressable>
            </View>

            <View style={styles.divider} />
            <Text style={styles.securityNote}>
              Security tip: MedFlow will never ask for your password by email.
            </Text>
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
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  card: {
    width: "100%",
    maxWidth: 436,
    minHeight: 524,
    padding: 30,
    backgroundColor: "#ffffff",
    borderColor: "#dce5ee",
    borderWidth: 1,
    borderRadius: 15,
    alignItems: "center",
  },
  brand: { flexDirection: "row", alignItems: "center", gap: 4 },
  logo: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "#ffd21f",
    borderColor: "#0a4fa8",
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  logoVertical: {
    position: "absolute",
    width: 4,
    height: 19,
    backgroundColor: "#0a4fa8",
  },
  logoHorizontal: { width: 19, height: 4, backgroundColor: "#0a4fa8" },
  brandName: { color: "#193553", fontSize: 15, fontWeight: "800" },
  title: { color: "#193553", fontSize: 22, fontWeight: "800", marginTop: 6 },
  subtitle: {
    color: "#29435f",
    fontSize: 9,
    marginTop: 9,
    textAlign: "center",
  },
  form: { width: "100%", marginTop: 32 },
  label: { color: "#8294a8", fontSize: 8, marginBottom: 7 },
  input: {
    width: "100%",
    height: 32,
    borderColor: "#dce5ee",
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 12,
    color: "#29435f",
    fontSize: 11,
    letterSpacing: 3,
  },
  verifyButton: {
    backgroundColor: "#0751aa",
    borderRadius: 6,
    alignItems: "center",
    paddingVertical: 9,
    marginTop: 30,
  },
  verifyButtonText: { color: "#ffffff", fontSize: 10, fontWeight: "700" },
  resendRow: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 18,
    marginTop: 18,
  },
  mutedText: { color: "#8294a8", fontSize: 8 },
  linkText: { color: "#0a55b2", fontSize: 8, fontWeight: "700" },
  alternateText: {
    color: "#8294a8",
    fontSize: 8,
    textAlign: "center",
    marginTop: 22,
  },
  divider: {
    width: "100%",
    height: 1,
    backgroundColor: "#e5ebf2",
    marginTop: 23,
  },
  securityNote: {
    color: "#8294a8",
    fontSize: 8,
    textAlign: "center",
    marginTop: 22,
  },
});
