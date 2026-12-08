import { router, type Href } from "expo-router";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { DashboardSidebar } from "@/components/dashboard-sidebar";
import { DashboardTopBar } from "@/components/dashboard-topbar";
import { useMockUser } from "@/components/mock-user-context";
import { PatientHome } from "@/components/patient-experience";
import { FontSizes, Fonts, MaxContentWidth, ReceptionistFontSizes } from "@/constants/theme";
import { useReceptionistData } from "@/hooks/use-receptionist-data";

const DashboardTextSizes = {
  heading: FontSizes.heading,
  section: FontSizes.section,
  body: 16,
  label: 14,
  secondary: 13,
  caption: 12,
  metric: 28,
} as const;

const metrics = [
  ["Today’s appointments", "8", "View schedule"],
  ["Active patients", "248", "View patients"],
  ["Pending claims", "17", "Review claims"],
  ["Outstanding tasks", "6", "View tasks"],
];
const sampleAppointments = [
  ["09:00", "Thandiwe Mokoena", "Consultation", "Checked in"],
  ["10:30", "Lerato Dlamini", "Follow-up", "Arrived"],
  ["12:00", "Patric Ndlovu", "Consultation", "Upcoming"],
  ["14:00", "Sipho Khumalo", "Review", "Upcoming"],
  ["16:00", "Nomsa Molefe", "Results", "Upcoming"],
];
const actions = [
  ["Register patient", "Add a patient record", "/patients/register-patient"],
  ["Create claim", "Start a new claim", "/claims"],
  ["Schedule appointment", "Book a patient visit", "/appointments"],
  ["Add clinical note", "Record a consultation", "/appointments/consultations"],
  ["Upload document", "Add a patient document", "/claims/documents"],
  ["View reports", "Review practice reports", "/dashboard/reports"],
] as const;

const roleMetrics = {
  Practitioner: metrics,
  "Practice Admin": [
    ["Team members", "18", "Manage users"],
    ["Active patients", "248", "View patients"],
    ["Pending claims", "17", "Review claims"],
    ["Audit events", "42", "View audit logs"],
  ],
  "Claims Officer": [
    ["Claims awaiting review", "17", "Review claims"],
    ["Claims submitted today", "8", "View submissions"],
    ["Rejected claims", "3", "Review claims"],
    ["Outstanding tasks", "6", "View tasks"],
  ],
  Receptionist: [
    ["Today’s appointments", "8", "View schedule"],
    ["Patients awaiting check-in", "3", "View patients"],
    ["New messages", "4", "View messages"],
    ["Outstanding tasks", "6", "View tasks"],
  ],
} as const;

const roleActions = {
  Practitioner: actions,
  "Practice Admin": [
    ["Manage users", "Review team access", "/dashboard/users-roles"],
    ["View reports", "Review practice reports", "/dashboard/reports"],
    ["Review audit logs", "See recent activity", "/dashboard/audit-logs"],
    ["Update practice settings", "Manage preferences", "/settings"],
  ],
  "Claims Officer": [
    ["Review claims", "Process pending claims", "/claims"],
    ["Create claim", "Start a medical claim", "/claims"],
    ["View medical aids", "Review payer details", "/claims/medical-aids"],
    ["View reports", "Review claims reports", "/dashboard/reports"],
  ],
  Receptionist: [
    ["Schedule appointment", "Book a patient visit", "/appointments"],
    ["Register patient", "Add a patient record", "/patients/register-patient"],
    ["View messages", "Read patient messages", "/dashboard/messages"],
    ["View tasks", "Review assigned tasks", "/dashboard/tasks"],
  ],
} as const;

export default function DashboardHome() {
  const { role } = useMockUser();
  return role === "Patient" ? <PatientHome /> : <StaffDashboardHome />;
}

function StaffDashboardHome() {
  const { role, name } = useMockUser();
  const { appointments, patients, conversations, tasks } = useReceptionistData();
  const { width } = useWindowDimensions();
  const isMobile = width < 760;
  const isReceptionist = role === "Receptionist";
  const todayKey = (() => {
    const today = new Date();
    return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  })();
  const todayAppointments = appointments
    .filter((appointment) => appointment.date === todayKey)
    .map((appointment) => [
      appointment.time,
      appointment.patient,
      appointment.type,
      appointment.status,
    ] as const);
  const receptionistMetrics = [
    ["Today’s appointments", String(todayAppointments.length), "View schedule"],
    [
      "Active patients",
      String(patients.filter((patient) => patient.status === "Active").length),
      "View patients",
    ],
    ["New messages", String(conversations.length), "View messages"],
    [
      "Outstanding tasks",
      String(tasks.filter((task) => task.status !== "Done").length),
      "View tasks",
    ],
  ] as const;
  const dashboardMetrics =
    role === "Receptionist"
      ? receptionistMetrics
      : role === "Patient"
        ? metrics
        : roleMetrics[role];
  const dashboardActions = role === "Patient" ? actions : roleActions[role];
  const dashboardAppointments = role === "Receptionist"
    ? todayAppointments
    : sampleAppointments;
  return (
    <View style={styles.page}>
      <SafeAreaView style={styles.safeArea}>
        <DashboardTopBar />
        <View style={styles.layout}>
          <DashboardSidebar />
          <ScrollView
            style={styles.content}
            contentContainerStyle={[
              styles.container,
              isMobile && styles.containerMobile,
            ]}
          >
            <Text style={[styles.title, isReceptionist && styles.receptionistTitle]}>
              {role === "Practice Admin" ? "Practice overview" : "Dashboard"}
            </Text>
            <Text style={[styles.subtitle, isReceptionist && styles.receptionistBody]}>
              Welcome back, {name}. Here’s what needs your attention today.
            </Text>
            <View
              style={[styles.metricGrid, isMobile && styles.metricGridMobile]}
            >
              {dashboardMetrics.map(([label, value, link]) => (
                <Pressable
                  key={label}
                  style={[
                    styles.metricCard,
                    isMobile && styles.metricCardMobile,
                  ]}
                >
                  <Text style={[styles.metricLabel, isReceptionist && styles.receptionistCaption]}>{label}</Text>
                  <Text style={[styles.metricValue, isReceptionist && styles.receptionistMetric]}>{value}</Text>
                  <Text style={[styles.metricLink, isReceptionist && styles.receptionistCaption]}>{link} →</Text>
                </Pressable>
              ))}
            </View>
            <View style={[styles.mainGrid, isMobile && styles.mainGridMobile]}>
              <View style={[styles.panel, isMobile && styles.panelMobile]}>
                <Text style={[styles.panelTitle, isReceptionist && styles.receptionistLabel]}>Today’s appointments</Text>
                {dashboardAppointments.map(([time, name, type, status]) => (
                  <View key={time} style={styles.appointmentRow}>
                    <Text style={[styles.time, isReceptionist && styles.receptionistCaption]}>{time}</Text>
                    <View style={styles.appointmentInfo}>
                      <Text style={[styles.patientName, isReceptionist && styles.receptionistBody]}>{name}</Text>
                      <Text style={[styles.appointmentType, isReceptionist && styles.receptionistCaption]}>{type}</Text>
                    </View>
                    <Text style={[styles.status, isReceptionist && styles.receptionistCaption]}>{status}</Text>
                  </View>
                ))}
              </View>
              <View style={[styles.panel, isMobile && styles.panelMobile]}>
                <Text style={[styles.panelTitle, isReceptionist && styles.receptionistLabel]}>Quick actions</Text>
                <View
                  style={[
                    styles.actionGrid,
                    isMobile && styles.actionGridMobile,
                  ]}
                >
                  {dashboardActions.map(([title, detail, route]) => (
                    <Pressable
                      key={title}
                      style={[
                        styles.actionCard,
                        isMobile && styles.actionCardMobile,
                      ]}
                      onPress={() => router.navigate(route as Href)}
                    >
                      <View style={styles.actionIcon} />
                      <View style={styles.actionCopy}>
                        <Text
                          style={[styles.actionTitle, isReceptionist && styles.receptionistBody]}
                        >
                          {title}
                        </Text>
                        <Text style={[styles.actionDetail, isReceptionist && styles.receptionistCaption]}>
                          {detail}
                        </Text>
                      </View>
                    </Pressable>
                  ))}
                </View>
              </View>
            </View>
          </ScrollView>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: "#f7faff" },
  safeArea: { flex: 1 },
  layout: { flex: 1, flexDirection: "row" },
  content: { flex: 1 },
  container: {
    width: "100%",
    maxWidth: MaxContentWidth,
    alignSelf: "center",
    padding: 18,
  },
  containerMobile: { padding: 16 },
  title: {
    color: "#193553",
    fontFamily: Fonts.sans,
    fontSize: DashboardTextSizes.heading,
    fontWeight: "700",
  },
  receptionistTitle: { fontSize: ReceptionistFontSizes.heading },
  subtitle: {
    color: "#29435f",
    fontFamily: Fonts.sans,
    fontSize: DashboardTextSizes.body,
    lineHeight: 24,
    marginTop: 8,
    marginBottom: 24,
  },
  receptionistBody: {
    fontSize: ReceptionistFontSizes.body,
    lineHeight: 24,
  },
  metricGrid: {
    width: "100%",
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 15,
  },
  metricGridMobile: { rowGap: 10 },
  metricCard: {
    width: "23%",
    minHeight: 128,
    backgroundColor: "#ffffff",
    borderColor: "#dce5ee",
    borderWidth: 1,
    borderRadius: 9,
    padding: 14,
  },
  metricCardMobile: { width: "48%" },
  metricLabel: {
    color: "#8294a8",
    fontFamily: Fonts.sans,
    fontSize: DashboardTextSizes.label,
    lineHeight: 19,
  },
  metricValue: {
    color: "#0a55b2",
    fontFamily: Fonts.sans,
    fontSize: DashboardTextSizes.metric,
    fontWeight: "700",
    marginTop: 8,
  },
  receptionistMetric: { fontSize: 32 },
  receptionistCaption: { fontSize: ReceptionistFontSizes.caption },
  metricLink: {
    color: "#0a55b2",
    fontFamily: Fonts.sans,
    fontSize: DashboardTextSizes.caption,
    lineHeight: 18,
    marginTop: 8,
  },
  mainGrid: { flexDirection: "row", gap: 18, marginTop: 18 },
  mainGridMobile: { flexDirection: "column", gap: 14 },
  panel: {
    flex: 1,
    alignSelf: "stretch",
    backgroundColor: "#ffffff",
    borderColor: "#dce5ee",
    borderWidth: 1,
    borderRadius: 9,
    padding: 16,
  },
  panelMobile: {
    flexGrow: 0,
    flexShrink: 0,
    flexBasis: "auto",
  },
  panelTitle: {
    color: "#29435f",
    fontFamily: Fonts.sans,
    fontSize: DashboardTextSizes.section,
    fontWeight: "700",
    marginBottom: 8,
  },
  receptionistLabel: { fontSize: ReceptionistFontSizes.section },
  appointmentRow: {
    minHeight: 64,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  time: {
    width: 48,
    color: "#193553",
    fontFamily: Fonts.sans,
    fontSize: DashboardTextSizes.secondary,
    fontWeight: "700",
  },
  appointmentInfo: { flex: 1 },
  patientName: {
    color: "#29435f",
    fontFamily: Fonts.sans,
    fontSize: DashboardTextSizes.secondary,
    lineHeight: 19,
  },
  appointmentType: {
    color: "#8294a8",
    fontFamily: Fonts.sans,
    fontSize: DashboardTextSizes.caption,
    lineHeight: 18,
    marginTop: 2,
  },
  status: {
    color: "#8294a8",
    backgroundColor: "#e8f5f1",
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 6,
    fontFamily: Fonts.sans,
    fontSize: DashboardTextSizes.caption,
    lineHeight: 16,
  },
  actionGrid: {
    width: "100%",
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 12,
    marginTop: 8,
    alignSelf: "stretch",
  },
  actionGridMobile: {
    flexDirection: "column",
    alignItems: "stretch",
    gap: 10,
  },
  actionCard: {
    width: "48%",
    minHeight: 60,
    borderColor: "#dce5ee",
    borderWidth: 1,
    borderRadius: 8,
    padding: 10,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  actionCardMobile: { width: "100%", minHeight: 64 },
  actionIcon: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: "#ffe01b",
  },
  actionCopy: { flex: 1 },
  actionTitle: {
    color: "#29435f",
    fontFamily: Fonts.sans,
    fontSize: DashboardTextSizes.label,
    lineHeight: 19,
    fontWeight: "700",
  },
  actionDetail: {
    color: "#8294a8",
    fontFamily: Fonts.sans,
    fontSize: DashboardTextSizes.caption,
    lineHeight: 18,
    marginTop: 4,
  },
});
