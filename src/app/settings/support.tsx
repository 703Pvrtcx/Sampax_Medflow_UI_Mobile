import { useMemo, useState } from "react";
import { router } from "expo-router";
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { DashboardSection } from "@/components/dashboard-section";

const guides = [
  "Submitting a medical claim",
  "Managing patient consent",
  "Setting up medical aid integration",
  "Managing users and roles",
];

export default function SupportScreen() {
  const [query, setQuery] = useState("");
  const [ticketOpen, setTicketOpen] = useState(false);
  const [ticketMessage, setTicketMessage] = useState("");
  const visibleGuides = useMemo(() => {
    const search = query.trim().toLowerCase();
    return search
      ? guides.filter((guide) => guide.toLowerCase().includes(search))
      : guides;
  }, [query]);

  return (
    <DashboardSection
      active="Settings"
      title="Support Centre"
      headerAction={
        <Pressable
          accessibilityRole="button"
          onPress={() => router.navigate("/settings")}
          style={styles.backButton}
        >
          <Text style={styles.backButtonText}>‹ Back to Settings</Text>
        </Pressable>
      }
    >
      <View style={styles.searchPanel}>
        <Text style={styles.panelTitle}>Search knowledge centre</Text>
        <Text style={styles.caption}>Search articles, guides and FAQs</Text>
        <TextInput
          accessibilityLabel="Search support articles"
          onChangeText={setQuery}
          placeholder="How do I submit a rejected claim?"
          placeholderTextColor="#526a83"
          style={styles.searchInput}
          value={query}
        />
        {query && visibleGuides.length === 0 ? (
          <Text style={styles.noResults}>No matching guides found.</Text>
        ) : null}
      </View>

      <View style={styles.lowerPanels}>
        <View style={[styles.panel, styles.guidesPanel]}>
          <Text style={styles.panelTitle}>Popular guides</Text>
          <View style={styles.guideList}>
            {visibleGuides.map((guide) => (
              <Pressable
                key={guide}
                accessibilityRole="button"
                onPress={() => setQuery(guide)}
                style={styles.guideButton}
              >
                <Text style={styles.guideText}>→  {guide}</Text>
              </Pressable>
            ))}
          </View>
        </View>
        <View style={[styles.panel, styles.contactPanel]}>
          <Text style={styles.panelTitle}>Contact support</Text>
          <Text style={styles.contactText}>Need assistance?</Text>
          <Text style={styles.contactText}>
            Open a support ticket or chat with MedFlow support.
          </Text>
          {ticketOpen ? (
            <View style={styles.ticketForm}>
              <TextInput
                accessibilityLabel="Support request details"
                multiline
                onChangeText={setTicketMessage}
                placeholder="Describe how we can help"
                placeholderTextColor="#8294a8"
                style={styles.ticketInput}
                value={ticketMessage}
              />
              <Text style={styles.demoNotice}>
                Support ticket submission is not connected in this demo.
              </Text>
            </View>
          ) : null}
          <Pressable
            accessibilityRole="button"
            onPress={() => setTicketOpen((open) => !open)}
            style={styles.ticketButton}
          >
            <Text style={styles.ticketButtonText}>
              {ticketOpen ? "Close support form" : "Create support ticket"}
            </Text>
          </Pressable>
        </View>
      </View>
    </DashboardSection>
  );
}

const styles = StyleSheet.create({
  backButton: {
    minHeight: 36,
    justifyContent: "center",
    paddingHorizontal: 8,
  },
  backButtonText: { color: "#0a55b2", fontSize: 10, fontWeight: "700" },
  searchPanel: {
    minHeight: 136,
    padding: 14,
    marginTop: 24,
    borderWidth: 1,
    borderColor: "#dce5ee",
    borderRadius: 9,
    backgroundColor: "#ffffff",
  },
  panelTitle: { color: "#29435f", fontSize: 11, fontWeight: "800" },
  caption: { color: "#8294a8", fontSize: 9, marginTop: 3, marginLeft: 8 },
  searchInput: {
    minHeight: 34,
    marginHorizontal: 8,
    marginTop: 4,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: "#dce5ee",
    borderRadius: 6,
    color: "#29435f",
    fontSize: 10,
  },
  noResults: { marginTop: 8, marginLeft: 8, color: "#8294a8", fontSize: 10 },
  lowerPanels: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 18,
    marginTop: 20,
  },
  panel: {
    minHeight: 300,
    padding: 14,
    borderWidth: 1,
    borderColor: "#dce5ee",
    borderRadius: 9,
    backgroundColor: "#ffffff",
  },
  guidesPanel: { flex: 1, flexBasis: 280 },
  contactPanel: { flex: 1, flexBasis: 280 },
  guideList: { gap: 22, marginTop: 6, paddingHorizontal: 8 },
  guideButton: { minHeight: 24, justifyContent: "center" },
  guideText: { color: "#29435f", fontSize: 10 },
  contactText: { color: "#29435f", fontSize: 10, marginTop: 14, marginLeft: 8 },
  ticketForm: { marginTop: 12, marginHorizontal: 8 },
  ticketInput: {
    minHeight: 76,
    padding: 10,
    borderWidth: 1,
    borderColor: "#dce5ee",
    borderRadius: 6,
    color: "#29435f",
    fontSize: 10,
    textAlignVertical: "top",
  },
  demoNotice: { color: "#8294a8", fontSize: 9, marginTop: 6 },
  ticketButton: {
    minHeight: 36,
    alignSelf: "flex-start",
    justifyContent: "center",
    marginTop: 28,
    marginLeft: 8,
    paddingHorizontal: 24,
    borderRadius: 7,
    backgroundColor: "#0a55b2",
  },
  ticketButtonText: { color: "#ffffff", fontSize: 10, fontWeight: "700" },
});
