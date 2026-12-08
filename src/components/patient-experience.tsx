import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { DashboardSidebar } from "@/components/dashboard-sidebar";
import { DashboardTopBar } from "@/components/dashboard-topbar";
import { FontSizes, MaxContentWidth } from "@/constants/theme";
import {
  useMockUser,
  type AppointmentRequest,
} from "@/components/mock-user-context";

const upcomingAppointments = [
  { date: "10 Sep · 10:30", provider: "Dr. Practitioner" },
  { date: "18 Sep · 14:00", provider: "Dr. Ndlovu" },
];

const patientClaims = [
  { number: "CLM-000250", status: "Accepted", amount: "R 860" },
  { number: "CLM-000249", status: "Rejected", amount: "R 2,340" },
  { number: "CLM-000248", status: "Submitted", amount: "R 980" },
];
const appointmentTypes = ["Consultation", "Follow-up", "Review", "Results"];
const timePreferences = ["Any time", "Morning", "Afternoon"] as const;

function getRequestDateOptions() {
  return Array.from({ length: 14 }, (_, index) => {
    const date = new Date();
    date.setHours(0, 0, 0, 0);
    date.setDate(date.getDate() + index);
    const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
    return {
      key,
      label: date.toLocaleDateString("en", {
        weekday: "short",
        day: "numeric",
        month: "short",
      }),
    };
  });
}

function requestStatusLabel(request: AppointmentRequest) {
  if (request.status === "Scheduled") {
    return `Scheduled for ${request.scheduledDate} at ${request.scheduledTime}`;
  }
  return `Requested for ${formatRequestDate(request.preferredDate)} · ${request.timePreference}`;
}

function formatRequestDate(dateKey: string) {
  const [year, month, day] = dateKey.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("en", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
}

function PatientPage({
  active,
  title,
  subtitle,
  children,
}: {
  active: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <View style={styles.page}>
      <SafeAreaView style={styles.safeArea}>
        <DashboardTopBar />
        <View style={styles.layout}>
          <DashboardSidebar active={active} />
          <ScrollView style={styles.content}>
            <View style={styles.container}>
              <Text style={styles.pageTitle}>{title}</Text>
              {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
              {children}
            </View>
          </ScrollView>
        </View>
      </SafeAreaView>
    </View>
  );
}

export function PatientHome() {
  const { name } = useMockUser();
  return (
    <PatientPage
      active="Home"
      title={`Welcome, ${name.split(" ")[0]}`}
      subtitle="Your health at a glance."
    >
      <Text style={styles.sectionTitle}>Upcoming appointments</Text>
      <View style={styles.cardList}>
        {upcomingAppointments.map((appointment) => (
          <Pressable
            key={appointment.date}
            onPress={() => router.navigate("/appointments")}
            style={styles.appointmentCard}
          >
            <Text style={styles.appointmentDate}>{appointment.date}</Text>
            <Text style={styles.cardDetail}>{appointment.provider}</Text>
            <Text style={styles.mutedDetail}>General consultation</Text>
          </Pressable>
        ))}
      </View>
      <Pressable
        accessibilityRole="button"
        onPress={() =>
          router.navigate({
            pathname: "/appointments",
            params: { request: "1" },
          })
        }
        style={styles.primaryButton}
      >
        <Text style={styles.primaryButtonText}>Request appointment</Text>
      </Pressable>
      <Text style={styles.sectionTitle}>Recent claims</Text>
      <View style={styles.cardList}>
        {patientClaims.slice(0, 2).map((claim) => (
          <Pressable
            key={claim.number}
            onPress={() => router.navigate("/claims")}
            style={styles.claimCard}
          >
            <Text style={styles.cardTitle}>{claim.number}</Text>
            <View style={styles.claimMeta}>
              <Text style={styles.mutedDetail}>{claim.status}</Text>
              <Text style={styles.claimAmount}>{claim.amount}</Text>
            </View>
          </Pressable>
        ))}
      </View>
    </PatientPage>
  );
}

export function PatientAppointments() {
  const { name, appointmentRequests, addAppointmentRequest } = useMockUser();
  const params = useLocalSearchParams<{ request?: string | string[] }>();
  const requestShortcut = Array.isArray(params.request)
    ? params.request[0]
    : params.request;
  const dateOptions = getRequestDateOptions();
  const [manuallyOpen, setManuallyOpen] = useState(false);
  const requestFormOpen = requestShortcut === "1" || manuallyOpen;
  const [appointmentType, setAppointmentType] = useState(appointmentTypes[0]);
  const [preferredDate, setPreferredDate] = useState(
    () => getRequestDateOptions()[0].key,
  );
  const [timePreference, setTimePreference] =
    useState<(typeof timePreferences)[number]>("Any time");
  const [note, setNote] = useState("");

  function submitRequest() {
    const selectedDate = dateOptions.find(
      (option) => option.key === preferredDate,
    );
    if (!selectedDate) return;
    addAppointmentRequest({
      patient: name,
      patientId: "P-00012345",
      type: appointmentType,
      preferredDate: selectedDate.key,
      timePreference,
      note: note.trim(),
    });
    setNote("");
    setManuallyOpen(false);
    if (requestShortcut) router.setParams({ request: undefined });
  }

  function toggleRequestForm() {
    if (requestShortcut) {
      router.setParams({ request: undefined });
      setManuallyOpen(false);
      return;
    }
    setManuallyOpen((open) => !open);
  }

  return (
    <PatientPage active="Appointments" title="Appointments">
      <View style={styles.patientSectionHeader}>
        <Text style={styles.sectionTitle}>My appointments</Text>
        <Pressable
          accessibilityRole="button"
          onPress={toggleRequestForm}
          style={styles.primaryButton}
        >
          <Text style={styles.primaryButtonText}>
            {requestFormOpen ? "Close request form" : "Request appointment"}
          </Text>
        </Pressable>
      </View>
      {requestFormOpen && (
        <View style={styles.requestPanel}>
          <Text style={styles.requestTitle}>Request an appointment</Text>
          <Text style={styles.requestLabel}>Appointment type</Text>
          <View style={styles.requestOptions}>
            {appointmentTypes.map((type) => (
              <Pressable
                key={type}
                accessibilityRole="button"
                accessibilityState={{ selected: appointmentType === type }}
                onPress={() => setAppointmentType(type)}
                style={[
                  styles.requestOption,
                  appointmentType === type && styles.requestOptionSelected,
                ]}
              >
                <Text
                  style={[
                    styles.requestOptionText,
                    appointmentType === type && styles.requestOptionTextSelected,
                  ]}
                >
                  {type}
                </Text>
              </Pressable>
            ))}
          </View>
          <Text style={styles.requestLabel}>Preferred date</Text>
          <View style={styles.requestOptions}>
            {dateOptions.map((option) => (
              <Pressable
                key={option.key}
                accessibilityRole="button"
                accessibilityState={{ selected: preferredDate === option.key }}
                onPress={() => setPreferredDate(option.key)}
                style={[
                  styles.requestOption,
                  preferredDate === option.key && styles.requestOptionSelected,
                ]}
              >
                <Text
                  style={[
                    styles.requestOptionText,
                    preferredDate === option.key &&
                      styles.requestOptionTextSelected,
                  ]}
                >
                  {option.label}
                </Text>
              </Pressable>
            ))}
          </View>
          <Text style={styles.requestLabel}>Preferred time</Text>
          <View style={styles.requestOptions}>
            {timePreferences.map((preference) => (
              <Pressable
                key={preference}
                accessibilityRole="button"
                accessibilityState={{ selected: timePreference === preference }}
                onPress={() => setTimePreference(preference)}
                style={[
                  styles.requestOption,
                  timePreference === preference && styles.requestOptionSelected,
                ]}
              >
                <Text
                  style={[
                    styles.requestOptionText,
                    timePreference === preference &&
                      styles.requestOptionTextSelected,
                  ]}
                >
                  {preference}
                </Text>
              </Pressable>
            ))}
          </View>
          <Text style={styles.requestLabel}>Note for the practice (optional)</Text>
          <TextInput
            accessibilityLabel="Note for the practice"
            multiline
            onChangeText={setNote}
            placeholder="Add a short note"
            placeholderTextColor="#8294a8"
            style={styles.requestNote}
            textAlignVertical="top"
            value={note}
          />
          <Pressable
            accessibilityRole="button"
            onPress={submitRequest}
            style={styles.submitRequestButton}
          >
            <Text style={styles.primaryButtonText}>Send appointment request</Text>
          </Pressable>
        </View>
      )}

      {appointmentRequests.length > 0 && (
        <>
          <Text style={styles.sectionTitle}>My appointment requests</Text>
          <View style={styles.cardList}>
            {appointmentRequests.map((request) => (
              <View key={request.id} style={styles.requestCard}>
                <View style={styles.requestCardHeader}>
                  <Text style={styles.appointmentDate}>{request.type}</Text>
                  <Text
                    style={[
                      styles.requestStatus,
                      request.status === "Scheduled" && styles.requestStatusDone,
                    ]}
                  >
                    {request.status}
                  </Text>
                </View>
                <Text style={styles.cardDetail}>
                  {requestStatusLabel(request)}
                </Text>
                {request.note ? (
                  <Text style={styles.mutedDetail}>{request.note}</Text>
                ) : null}
              </View>
            ))}
          </View>
        </>
      )}
      <View style={styles.cardList}>
        {upcomingAppointments.map((appointment) => (
          <View key={appointment.date} style={styles.appointmentCard}>
            <Text style={styles.appointmentDate}>{appointment.date}</Text>
            <Text style={styles.cardDetail}>{appointment.provider}</Text>
            <Text style={styles.mutedDetail}>General consultation</Text>
            <Pressable
              accessibilityRole="button"
              onPress={() =>
                router.navigate({
                  pathname: "/appointments/appointment-details",
                  params: {
                    date: appointment.date,
                    provider: appointment.provider,
                    type: "General consultation",
                  },
                })
              }
              style={styles.detailsButton}
            >
              <Text style={styles.detailsButtonText}>Details</Text>
            </Pressable>
          </View>
        ))}
      </View>
    </PatientPage>
  );
}

export function PatientAppointmentDetails() {
  const { date, provider, type } = useLocalSearchParams<{
    date?: string;
    provider?: string;
    type?: string;
  }>();

  return (
    <PatientPage
      active="Appointments"
      title="Appointment details"
      subtitle="Review the information for your upcoming appointment."
    >
      <View style={styles.appointmentDetailsCard}>
        <Text style={styles.appointmentDetailsHeading}>Appointment</Text>
        <ProfileRow label="Date and time" value={date || "Not provided"} />
        <ProfileRow label="Provider" value={provider || "Not provided"} />
        <ProfileRow label="Appointment type" value={type || "Not provided"} />
        <ProfileRow label="Status" value="Scheduled" />
      </View>
      <Pressable
        accessibilityRole="button"
        onPress={() => router.navigate("/appointments")}
        style={styles.appointmentDetailsBackButton}
      >
        <Text style={styles.appointmentDetailsBackButtonText}>
          Back to appointments
        </Text>
      </Pressable>
    </PatientPage>
  );
}

export function PatientClaims() {
  return (
    <PatientPage
      active="Claims"
      title="My claims"
      subtitle="Track your medical claims."
    >
      <View style={styles.cardList}>
        {patientClaims.map((claim) => (
          <Pressable key={claim.number} style={styles.claimCard}>
            <Text style={styles.cardTitle}>{claim.number}</Text>
            <View style={styles.claimMeta}>
              <Text style={styles.mutedDetail}>{claim.status}</Text>
              <Text style={styles.claimAmount}>{claim.amount}</Text>
            </View>
            <Text style={styles.viewDetails}>View details →</Text>
          </Pressable>
        ))}
      </View>
    </PatientPage>
  );
}

export function PatientProfile() {
  const { name } = useMockUser();
  return (
    <PatientPage active="Profile" title="My profile">
      <View style={styles.profileCard}>
        <ProfileRow label="Name" value={name} />
        <ProfileRow label="Patient ID" value="P-00012345" />
        <ProfileRow label="Medical aid" value="Discovery Health" />
        <ProfileRow label="Membership number" value="DH-4829150" />
      </View>
    </PatientPage>
  );
}

function ProfileRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.profileRow}>
      <Text style={styles.mutedDetail}>{label}</Text>
      <Text style={styles.cardDetail}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: "#f4f8fb" },
  safeArea: { flex: 1 },
  layout: { flex: 1, flexDirection: "row" },
  content: { flex: 1 },
  container: {
    width: "100%",
    maxWidth: MaxContentWidth,
    alignSelf: "center",
    flexGrow: 1,
    padding: 20,
  },
  pageTitle: { color: "#193553", fontSize: 24, fontWeight: "800" },
  subtitle: { color: "#8294a8", fontSize: 11, marginTop: 7, marginBottom: 24 },
  sectionTitle: {
    color: "#193553",
    fontSize: FontSizes.section,
    fontWeight: "800",
    marginTop: 24,
    marginBottom: 12,
  },
  cardList: { gap: 16 },
  patientSectionHeader: { gap: 12, marginTop: 20, marginBottom: 16 },
  appointmentCard: {
    minHeight: 122,
    padding: 18,
    borderWidth: 1,
    borderColor: "#dce5ee",
    borderRadius: 12,
    backgroundColor: "#ffffff",
  },
  appointmentDate: {
    color: "#193553",
    fontSize: 15,
    fontWeight: "800",
    marginBottom: 12,
  },
  cardDetail: { color: "#29435f", fontSize: 12 },
  mutedDetail: { color: "#8294a8", fontSize: 10, marginTop: 10 },
  primaryButton: {
    minHeight: 42,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 24,
    borderRadius: 8,
    backgroundColor: "#0751aa",
  },
  primaryButtonText: { color: "#ffffff", fontSize: 11, fontWeight: "700" },
  requestPanel: {
    gap: 10,
    marginBottom: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: "#dce5ee",
    borderRadius: 10,
    backgroundColor: "#ffffff",
  },
  requestTitle: { color: "#193553", fontSize: 16, fontWeight: "800" },
  requestLabel: { color: "#526b83", fontSize: 11, fontWeight: "700" },
  requestOptions: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  requestOption: {
    minHeight: 40,
    justifyContent: "center",
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: "#dce5ee",
    borderRadius: 7,
  },
  requestOptionSelected: {
    borderColor: "#0a55b2",
    backgroundColor: "#eef5fb",
  },
  requestOptionText: { color: "#526b83", fontSize: 11 },
  requestOptionTextSelected: { color: "#0a55b2", fontWeight: "700" },
  requestNote: {
    minHeight: 76,
    padding: 12,
    borderWidth: 1,
    borderColor: "#dce5ee",
    borderRadius: 7,
    color: "#29435f",
    fontSize: 14,
  },
  submitRequestButton: {
    minHeight: 44,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 16,
    borderRadius: 8,
    backgroundColor: "#0751aa",
  },
  requestCard: {
    gap: 8,
    padding: 16,
    borderWidth: 1,
    borderColor: "#dce5ee",
    borderRadius: 10,
    backgroundColor: "#ffffff",
  },
  requestCardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 8,
  },
  requestStatus: {
    color: "#8d6a22",
    backgroundColor: "#fff5d8",
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 5,
    fontSize: 10,
    fontWeight: "700",
  },
  requestStatusDone: { color: "#35745b", backgroundColor: "#e8f5f1" },
  claimCard: {
    minHeight: 122,
    padding: 18,
    borderWidth: 1,
    borderColor: "#dce5ee",
    borderRadius: 12,
    backgroundColor: "#ffffff",
  },
  cardTitle: { color: "#193553", fontSize: 13, fontWeight: "800" },
  claimMeta: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  claimAmount: { color: "#193553", fontSize: 13, fontWeight: "800" },
  viewDetails: { color: "#8294a8", fontSize: 10, marginTop: 18 },
  detailsButton: {
    alignSelf: "flex-end",
    minWidth: 92,
    minHeight: 38,
    alignItems: "center",
    justifyContent: "center",
    marginTop: -6,
    borderWidth: 1,
    borderColor: "#0a55b2",
    borderRadius: 8,
  },
  detailsButtonText: { color: "#0a55b2", fontSize: 11, fontWeight: "700" },
  profileCard: {
    marginTop: 24,
    paddingHorizontal: 18,
    borderWidth: 1,
    borderColor: "#dce5ee",
    borderRadius: 12,
    backgroundColor: "#ffffff",
  },
  appointmentDetailsCard: {
    marginTop: 16,
    paddingHorizontal: 18,
    borderWidth: 1,
    borderColor: "#dce5ee",
    borderRadius: 12,
    backgroundColor: "#ffffff",
  },
  appointmentDetailsHeading: {
    color: "#193553",
    fontSize: 15,
    fontWeight: "800",
    paddingTop: 18,
  },
  appointmentDetailsBackButton: {
    alignSelf: "flex-start",
    minHeight: 44,
    justifyContent: "center",
    marginTop: 16,
    paddingHorizontal: 16,
    borderRadius: 8,
    backgroundColor: "#0a55b2",
  },
  appointmentDetailsBackButtonText: {
    color: "#ffffff",
    fontSize: 13,
    fontWeight: "700",
  },
  profileRow: {
    minHeight: 64,
    justifyContent: "center",
    gap: 5,
    borderBottomWidth: 1,
    borderBottomColor: "#e5ebf2",
  },
});
