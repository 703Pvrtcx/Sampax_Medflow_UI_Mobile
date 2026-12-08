import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { DashboardSection } from "@/components/dashboard-section";

const notifications = [
  {
    id: "claim",
    title: "Claim",
    detail: "CLM-000251 accepted",
    time: "10 min ago",
  },
  {
    id: "appointment",
    title: "Appointment",
    detail: "Appointment tomorrow at 10:30",
    time: "1 hr ago",
  },
  {
    id: "system",
    title: "System",
    detail: "Scheduled maintenance notice",
    time: "Yesterday",
  },
  {
    id: "document",
    title: "Document",
    detail: "Lab result uploaded",
    time: "Yesterday",
  },
];

export default function NotificationsScreen() {
  return (
    <DashboardSection
      active="Messages"
      title="Notifications"
      headerAction={
        <Pressable
          accessibilityRole="button"
          onPress={() => router.navigate("/dashboard/messages")}
          style={styles.backButton}
        >
          <Text style={styles.backButtonText}>Back to messages</Text>
        </Pressable>
      }
    >
      <View style={styles.card}>
        <Text style={styles.listTitle}>Notification centre</Text>
        {notifications.map((notification) => (
          <View
            key={notification.id}
            style={styles.notification}
          >
            <View style={styles.indicator} />
            <View style={styles.copy}>
              <View style={styles.titleRow}>
                <Text style={styles.title}>{notification.title}</Text>
                <Text style={styles.time}>{notification.time}</Text>
              </View>
              <Text style={styles.detail}>{notification.detail}</Text>
            </View>
            {notification.id !== notifications[notifications.length - 1].id ? (
              <View style={styles.divider} />
            ) : null}
          </View>
        ))}
      </View>
    </DashboardSection>
  );
}

const styles = StyleSheet.create({
  backButton: {
    minHeight: 38,
    justifyContent: "center",
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: "#dce5ee",
    borderRadius: 7,
    backgroundColor: "#ffffff",
  },
  backButtonText: { color: "#0a55b2", fontSize: 10, fontWeight: "700" },
  card: {
    marginTop: 24,
    paddingHorizontal: 14,
    paddingTop: 14,
    paddingBottom: 4,
    borderWidth: 1,
    borderColor: "#dce5ee",
    borderRadius: 9,
    backgroundColor: "#ffffff",
  },
  listTitle: { color: "#29435f", fontSize: 11, fontWeight: "800" },
  notification: {
    position: "relative",
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
    minHeight: 78,
    paddingHorizontal: 3,
    paddingTop: 14,
    paddingBottom: 12,
  },
  divider: {
    position: "absolute",
    right: 0,
    bottom: 0,
    left: 0,
    height: 1,
    backgroundColor: "#dce5ee",
  },
  indicator: {
    width: 18,
    height: 18,
    marginTop: 1,
    borderRadius: 9,
    backgroundColor: "#ffd21f",
  },
  copy: { flex: 1, gap: 6 },
  titleRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 6,
  },
  title: { color: "#193553", fontSize: 11, fontWeight: "700" },
  time: { color: "#8294a8", fontSize: 9 },
  detail: { color: "#526a83", fontSize: 10, lineHeight: 16 },
});
