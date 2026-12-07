import { router } from "expo-router";
import {
  Alert,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Fonts, MaxContentWidth } from "@/constants/theme";

export default function HomeScreen() {
  const { width } = useWindowDimensions();
  const isMobile = width < 700;

  return (
    <View style={styles.page}>
      <SafeAreaView style={styles.safeArea} edges={["top"]}>
        <View style={styles.header}>
          <View
            style={[styles.headerInner, isMobile && styles.headerInnerMobile]}
          >
            <View style={styles.brand}>
              <View style={styles.logo}>
                <View style={styles.logoVertical} />
                <View style={styles.logoHorizontal} />
              </View>
              <Text style={styles.brandName}>MedFlow</Text>
            </View>
            <View style={[styles.nav, isMobile && styles.navMobile]}>
              {!isMobile && <Text style={styles.navLink}>Solutions</Text>}
              {!isMobile && <Text style={styles.navLink}>Features</Text>}
              {!isMobile && <Text style={styles.navLink}>Security</Text>}
              {!isMobile && <Text style={styles.navLink}>Pricing</Text>}
              <Pressable
                style={StyleSheet.flatten([
                  styles.signInButton,
                  isMobile && styles.signInButtonMobile,
                ])}
                onPress={() => {
                  // showSignInAlert();
                  router.push("/login");
                }}
              >
                <Text style={styles.signInText}>Sign in</Text>
              </Pressable>
              <Pressable
                style={styles.primarySmallButton}
                onPress={() => {
                  // showSignInAlert();
                  router.push("/register");
                }}
              >
                <Text style={styles.primaryButtonText}>Get started</Text>
              </Pressable>
            </View>
          </View>
        </View>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={[styles.hero, isMobile && styles.heroMobile]}>
            <View style={styles.heroCopy}>
              <Text style={styles.headline}>
                Healthcare workflows,{"\n"}
                <Text style={styles.headlineAccent}>connected.</Text>
              </Text>
              <Text style={styles.description}>
                MedFlow brings patient records, consultations, appointments
                {"\n"}
                and medical claims together in one secure platform.
              </Text>
              <View style={styles.heroActions}>
                <Pressable style={styles.primaryButton}>
                  <Text style={styles.primaryButtonText}>Book a demo</Text>
                </Pressable>
                <Pressable style={styles.secondaryButton}>
                  <Text style={styles.secondaryButtonText}>
                    Explore platform
                  </Text>
                </Pressable>
              </View>
            </View>

            <View
              style={[
                styles.workflowPanel,
                isMobile && styles.workflowPanelMobile,
              ]}
            >
              <Text style={styles.workflowTitle}>
                One patient. One workflow.
              </Text>
              <WorkflowRow label="Patient record" style={styles.recordRow} />
              <WorkflowRow
                label="Consultation & diagnosis"
                style={styles.consultationRow}
              />
              <WorkflowRow
                label="Claim & medical aid"
                style={styles.claimRow}
              />
            </View>
          </View>
          <View style={styles.capabilitiesSection}>
            <Text style={styles.sectionTitle}>
              Built for connected healthcare teams
            </Text>
            <View
              style={[
                styles.capabilityGrid,
                isMobile && styles.capabilityGridMobile,
              ]}
            >
              <CapabilityCard
                title="Patient management"
                detail="Centralised records and consent"
              />
              <CapabilityCard
                title="Clinical workflows"
                detail="Appointments, notes and treatment"
              />
              <CapabilityCard
                title="Claims"
                detail="Validate, submit and track"
              />
              <CapabilityCard
                title="Collaboration"
                detail="Practices, bureaus and patients"
              />
            </View>
          </View>
          <View style={styles.pricingSection}>
            <Text style={styles.pricingTitle}>Simple, transparent plans</Text>
            <Text style={styles.pricingSubtitle}>
              Choose the workflow that fits your practice.
            </Text>
            <View
              style={[styles.pricingGrid, isMobile && styles.pricingGridMobile]}
            >
              <PricingCard
                title="Practice"
                subtitle="For individual practices"
                features={["Patient records", "appointments", "claims"]}
              />
              <PricingCard
                title="Professional"
                subtitle="For growing teams"
                features={["Advanced workflows", "reports", "integrations"]}
              />
              <PricingCard
                title="Enterprise"
                subtitle="For networks & bureaus"
                features={["Multi-branch", "API", "advanced governance"]}
              />
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

function showSignInAlert() {
  if (Platform.OS === "web") {
    window.alert("Sign in button clicked.");
    return;
  }

  Alert.alert("Sign in", "Sign in button clicked.");
}

function WorkflowRow({ label, style }: { label: string; style: object }) {
  return (
    <View style={[styles.workflowRow, style]}>
      <Text style={styles.workflowLabel}>{label}</Text>
    </View>
  );
}

function CapabilityCard({ title, detail }: { title: string; detail: string }) {
  return (
    <View style={styles.capabilityCard}>
      <Text style={styles.cardTitle}>{title}</Text>
      <Text style={styles.cardDetail}>{detail}</Text>
    </View>
  );
}

function PricingCard({
  title,
  subtitle,
  features,
}: {
  title: string;
  subtitle: string;
  features: string[];
}) {
  return (
    <View style={styles.pricingCard}>
      <Text style={styles.pricingCardTitle}>{title}</Text>
      <Text style={styles.pricingCardSubtitle}>{subtitle}</Text>
      <Text style={styles.pricingCardLabel}>Everything in one workspace</Text>
      <View style={styles.featureList}>
        {features.map((feature) => (
          <Text key={feature} style={styles.featureItem}>
            □ {feature}
          </Text>
        ))}
      </View>
      <Pressable style={styles.salesButton}>
        <Text style={styles.salesButtonText}>Talk to sales</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: "#f7faff",
  },
  safeArea: {
    flex: 1,
    width: "100%",
    alignSelf: "center",
  },
  header: {
    height: 56,
    backgroundColor: "#ffffff",
    borderBottomWidth: 1,
    borderBottomColor: "#e5ebf2",
  },
  headerInner: {
    width: "100%",
    maxWidth: MaxContentWidth,
    height: "100%",
    paddingHorizontal: 24,
    alignSelf: "center",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  headerInnerMobile: { paddingHorizontal: 16 },
  brand: { flexDirection: "row", alignItems: "center", gap: 10 },
  logo: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: "#ffd21f",
    borderWidth: 1,
    borderColor: "#0a4fa8",
    alignItems: "center",
    justifyContent: "center",
  },
  logoVertical: {
    position: "absolute",
    width: 4,
    height: 17,
    backgroundColor: "#0a4fa8",
  },
  logoHorizontal: { width: 17, height: 4, backgroundColor: "#0a4fa8" },
  brandName: {
    color: "#193553",
    fontFamily: Fonts.sans,
    fontSize: 14,
    fontWeight: "700",
  },
  nav: { flexDirection: "row", alignItems: "center", gap: 25 },
  navMobile: { gap: 8 },
  navLink: { color: "#193553", fontSize: 9, fontWeight: "700" },
  signInButton: {
    borderColor: "#0a4fa8",
    borderWidth: 1,
    borderRadius: 7,
    paddingHorizontal: 25,
    paddingVertical: 8,
  },
  signInButtonMobile: { paddingHorizontal: 12 },
  signInText: { color: "#0a4fa8", fontSize: 9, fontWeight: "700" },
  primarySmallButton: {
    backgroundColor: "#0751aa",
    borderRadius: 7,
    paddingHorizontal: 12,
    paddingVertical: 9,
  },
  primaryButtonText: { color: "#ffffff", fontSize: 10, fontWeight: "700" },
  scrollContent: { flexGrow: 1 },
  hero: {
    width: "100%",
    maxWidth: MaxContentWidth,
    alignSelf: "center",
    minHeight: 383,
    paddingVertical: 52,
    paddingHorizontal: 24,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 38,
  },
  heroMobile: { padding: 32, flexDirection: "column", alignItems: "stretch" },
  heroCopy: { flex: 1, maxWidth: 545 },
  headline: {
    color: "#193553",
    fontFamily: Fonts.sans,
    fontSize: 38,
    lineHeight: 45,
    fontWeight: "800",
  },
  headlineAccent: { color: "#0a55b2" },
  description: {
    color: "#29435f",
    fontSize: 10,
    lineHeight: 20,
    marginTop: 18,
  },
  heroActions: { flexDirection: "row", gap: 10, marginTop: 25 },
  primaryButton: {
    backgroundColor: "#0751aa",
    borderRadius: 6,
    paddingHorizontal: 32,
    paddingVertical: 10,
  },
  secondaryButton: {
    borderColor: "#0a55b2",
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 24,
    paddingVertical: 10,
  },
  secondaryButtonText: { color: "#0a55b2", fontSize: 10, fontWeight: "700" },
  workflowPanel: {
    width: 362,
    minHeight: 248,
    padding: 26,
    backgroundColor: "#ffffff",
    borderColor: "#dce5ee",
    borderWidth: 1,
    borderRadius: 15,
    justifyContent: "center",
    gap: 11,
  },
  workflowPanelMobile: { width: "100%" },
  workflowTitle: {
    color: "#193553",
    fontSize: 14,
    fontWeight: "700",
    marginBottom: 6,
  },
  workflowRow: {
    height: 41,
    borderRadius: 8,
    justifyContent: "center",
    paddingHorizontal: 19,
  },
  workflowLabel: { color: "#29435f", fontSize: 11, fontWeight: "700" },
  recordRow: { backgroundColor: "#e8f2ff" },
  consultationRow: { backgroundColor: "#fff9dc" },
  claimRow: { backgroundColor: "#e8f5f1" },
  capabilitiesSection: {
    backgroundColor: "#ffffff",
    paddingVertical: 46,
    paddingHorizontal: 24,
  },
  sectionTitle: {
    width: "100%",
    maxWidth: MaxContentWidth,
    alignSelf: "center",
    color: "#193553",
    fontSize: 14,
    fontWeight: "700",
  },
  capabilityGrid: {
    width: "100%",
    maxWidth: MaxContentWidth,
    alignSelf: "center",
    flexDirection: "row",
    gap: 28,
    marginTop: 26,
  },
  capabilityGridMobile: { flexDirection: "column", gap: 12 },
  capabilityCard: {
    flex: 1,
    minHeight: 91,
    borderColor: "#dce5ee",
    borderWidth: 1,
    borderRadius: 9,
    padding: 13,
  },
  cardTitle: { color: "#193553", fontSize: 11, fontWeight: "700" },
  cardDetail: { color: "#8294a8", fontSize: 8, marginTop: 8 },
  pricingSection: {
    backgroundColor: "#ffffff",
    paddingTop: 38,
    paddingBottom: 64,
    paddingHorizontal: 24,
    alignItems: "center",
  },
  pricingTitle: {
    color: "#193553",
    fontFamily: Fonts.sans,
    fontSize: 22,
    fontWeight: "800",
    textAlign: "center",
  },
  pricingSubtitle: {
    color: "#29435f",
    fontSize: 10,
    marginTop: 7,
    textAlign: "center",
  },
  pricingGrid: {
    width: "100%",
    maxWidth: MaxContentWidth,
    flexDirection: "row",
    gap: 28,
    marginTop: 34,
  },
  pricingGridMobile: { flexDirection: "column", gap: 16 },
  pricingCard: {
    flex: 1,
    minHeight: 376,
    borderColor: "#dce5ee",
    borderWidth: 1,
    borderRadius: 9,
    padding: 18,
  },
  pricingCardTitle: { color: "#193553", fontSize: 11, fontWeight: "700" },
  pricingCardSubtitle: { color: "#29435f", fontSize: 9, marginTop: 7 },
  pricingCardLabel: {
    color: "#29435f",
    fontSize: 10,
    fontWeight: "700",
    marginTop: 31,
  },
  featureList: { gap: 14, marginTop: 22 },
  featureItem: { color: "#29435f", fontSize: 9 },
  salesButton: {
    borderColor: "#0a55b2",
    borderWidth: 1,
    borderRadius: 6,
    paddingVertical: 8,
    alignItems: "center",
    marginTop: "auto",
  },
  salesButtonText: { color: "#0a55b2", fontSize: 10, fontWeight: "700" },
});
