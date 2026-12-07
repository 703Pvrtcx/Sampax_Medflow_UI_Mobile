import { useState } from "react";
import {
    Modal,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    useWindowDimensions,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { DashboardSidebar } from "@/components/dashboard-sidebar";
import { DashboardTopBar } from "@/components/dashboard-topbar";
import {
  useMockUser,
  type AppointmentRequest,
} from "@/components/mock-user-context";
import { PatientAppointments } from "@/components/patient-experience";
import { MaxContentWidth } from "@/constants/theme";

const START_HOUR = 9;
const END_HOUR = 16;
const HOUR_HEIGHT = 52;
const APPOINTMENT_TYPES = ["Consultation", "Follow-up", "Review", "Results"];
const HOURS = Array.from(
  { length: END_HOUR - START_HOUR },
  (_, index) => START_HOUR + index,
);

type Appointment = {
  id: number;
  patient: string;
  type: string;
  date: string;
  time: string;
};

function startOfWeek(date: Date) {
  const monday = new Date(date);
  monday.setHours(0, 0, 0, 0);
  monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));
  return monday;
}

function addDays(date: Date, amount: number) {
  const result = new Date(date);
  result.setDate(result.getDate() + amount);
  return result;
}

function dateKey(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function dateFromKey(key: string) {
  const [year, month, day] = key.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function formatMonth(date: Date) {
  return date.toLocaleDateString("en", { month: "long", year: "numeric" });
}

function formatDay(date: Date) {
  return date.toLocaleDateString("en", { weekday: "short", day: "numeric" });
}

function makeSampleAppointments(weekStart: Date): Appointment[] {
  return [
    {
      id: 1,
      patient: "Thandiwe Mokoena",
      type: "Consultation",
      date: dateKey(addDays(weekStart, 1)),
      time: "09:00",
    },
    {
      id: 2,
      patient: "Lerato Dlamini",
      type: "Follow-up",
      date: dateKey(addDays(weekStart, 3)),
      time: "11:00",
    },
  ];
}

export default function AppointmentsScreen() {
  const { role } = useMockUser();
  return role === "Patient" ? (
    <PatientAppointments />
  ) : (
    <StaffAppointmentsScreen />
  );
}

function StaffAppointmentsScreen() {
  const { appointmentRequests, updateAppointmentRequest } = useMockUser();
  const { width } = useWindowDimensions();
  const isMobile = width < 760;
  const [weekStart, setWeekStart] = useState(() => startOfWeek(new Date()));
  const [appointments, setAppointments] = useState(() =>
    makeSampleAppointments(startOfWeek(new Date())),
  );
  const [modalVisible, setModalVisible] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [patient, setPatient] = useState("");
  const [type, setType] = useState(APPOINTMENT_TYPES[0]);
  const [selectedDate, setSelectedDate] = useState(dateKey(new Date()));
  const [selectedTime, setSelectedTime] = useState("09:00");
  const [requestId, setRequestId] = useState<number | null>(null);

  const days = Array.from({ length: 7 }, (_, index) =>
    addDays(weekStart, index),
  );
  const today = new Date();
  const defaultAppointmentDay =
    today >= days[0] && today <= days[6] ? today : days[0];

  function openAppointment(
    date: Date,
    time: string,
    appointment?: Appointment,
  ) {
    setRequestId(null);
    setEditingId(appointment?.id ?? null);
    setPatient(appointment?.patient ?? "");
    setType(appointment?.type ?? APPOINTMENT_TYPES[0]);
    setSelectedDate(appointment?.date ?? dateKey(date));
    setSelectedTime(appointment?.time ?? time);
    setModalVisible(true);
  }

  function scheduleRequest(request: AppointmentRequest) {
    const requestDate = dateFromKey(request.preferredDate);
    setWeekStart(startOfWeek(requestDate));
    setRequestId(request.id);
    setEditingId(null);
    setPatient(request.patient);
    setType(request.type);
    setSelectedDate(request.preferredDate);
    setSelectedTime(request.timePreference === "Afternoon" ? "13:00" : "09:00");
    setModalVisible(true);
  }

  function closeModal() {
    setModalVisible(false);
    setEditingId(null);
    setRequestId(null);
  }

  function saveAppointment() {
    const cleanPatient = patient.trim();
    if (!cleanPatient) return;

    if (editingId === null) {
      setAppointments((current) => [
        ...current,
        {
          id: Date.now(),
          patient: cleanPatient,
          type,
          date: selectedDate,
          time: selectedTime,
        },
      ]);
    } else {
      setAppointments((current) =>
        current.map((appointment) =>
          appointment.id === editingId
            ? {
                ...appointment,
                patient: cleanPatient,
                type,
                date: selectedDate,
                time: selectedTime,
              }
            : appointment,
        ),
      );
    }
    if (requestId !== null) {
      updateAppointmentRequest(requestId, {
        status: "Scheduled",
        scheduledDate: dateFromKey(selectedDate).toLocaleDateString("en", {
          weekday: "short",
          day: "numeric",
          month: "short",
        }),
        scheduledTime: selectedTime,
      });
    }
    closeModal();
  }

  function cancelAppointment() {
    if (editingId === null) return;
    setAppointments((current) =>
      current.filter((appointment) => appointment.id !== editingId),
    );
    closeModal();
  }

  return (
    <View style={styles.page}>
      <SafeAreaView style={styles.safeArea}>
        <DashboardTopBar />
        <View style={styles.layout}>
          <DashboardSidebar active="Appointments" />
          <ScrollView
            style={styles.content}
            contentContainerStyle={[
              styles.container,
              isMobile && styles.containerMobile,
            ]}
          >
            <View style={styles.pageHeader}>
              <Text style={styles.title}>Appointments</Text>
              <Pressable
                accessibilityRole="button"
                onPress={() => openAppointment(defaultAppointmentDay, "09:00")}
                style={({ pressed }) => [
                  styles.primaryButton,
                  pressed && styles.pressed,
                ]}
              >
                <Text style={styles.primaryButtonText}>+ New appointment</Text>
              </Pressable>
            </View>

            <View style={styles.calendarPanel}>
              <View style={styles.calendarToolbar}>
                <Text style={styles.monthTitle}>{formatMonth(weekStart)}</Text>
                <View style={styles.weekControls}>
                  <Pressable
                    accessibilityLabel="Previous week"
                    onPress={() =>
                      setWeekStart((current) => addDays(current, -7))
                    }
                    hitSlop={8}
                  >
                    <Text style={styles.controlText}>‹ Previous</Text>
                  </Pressable>
                  <Pressable
                    accessibilityLabel="Go to this week"
                    onPress={() => setWeekStart(startOfWeek(new Date()))}
                    hitSlop={8}
                  >
                    <Text style={styles.controlText}>Today</Text>
                  </Pressable>
                  <Pressable
                    accessibilityLabel="Next week"
                    onPress={() =>
                      setWeekStart((current) => addDays(current, 7))
                    }
                    hitSlop={8}
                  >
                    <Text style={styles.controlText}>Next ›</Text>
                  </Pressable>
                </View>
              </View>

              <ScrollView
                horizontal
                contentContainerStyle={styles.calendarScrollContent}
                showsHorizontalScrollIndicator={isMobile}
                style={styles.calendarScroll}
              >
                <View
                  style={[styles.calendar, isMobile && styles.calendarMobile]}
                >
                  <View style={styles.dayHeader}>
                    <View style={styles.timeGutter} />
                    {days.map((day) => (
                      <View key={dateKey(day)} style={styles.dayHeading}>
                        <Text style={styles.dayHeadingText}>
                          {formatDay(day)}
                        </Text>
                      </View>
                    ))}
                  </View>

                  <View style={styles.schedule}>
                    <View style={styles.timeColumn}>
                      {HOURS.map((hour) => (
                        <View key={hour} style={styles.hourLabel}>
                          <Text
                            style={styles.hourText}
                          >{`${String(hour).padStart(2, "0")}:00`}</Text>
                        </View>
                      ))}
                    </View>
                    {days.map((day) => {
                      const dayKey = dateKey(day);
                      return (
                        <View key={dayKey} style={styles.dayColumn}>
                          {HOURS.map((hour) => (
                            <Pressable
                              key={hour}
                              accessibilityLabel={`Add appointment ${String(hour).padStart(2, "0")}:00 on ${formatDay(day)}`}
                              onPress={() =>
                                openAppointment(
                                  day,
                                  `${String(hour).padStart(2, "0")}:00`,
                                )
                              }
                              style={({ pressed }) => [
                                styles.hourSlot,
                                pressed && styles.slotPressed,
                              ]}
                            />
                          ))}
                          {appointments
                            .filter(
                              (appointment) => appointment.date === dayKey,
                            )
                            .map((appointment) => {
                              const hour = Number(appointment.time.slice(0, 2));
                              const minute = Number(
                                appointment.time.slice(3, 5),
                              );
                              const top =
                                (hour - START_HOUR + minute / 60) *
                                  HOUR_HEIGHT +
                                15;
                              const eventStyle =
                                appointment.type === "Follow-up"
                                  ? styles.followUpEvent
                                  : appointment.type === "Review"
                                    ? styles.reviewEvent
                                    : styles.consultationEvent;
                              return (
                                <Pressable
                                  key={appointment.id}
                                  accessibilityRole="button"
                                  accessibilityLabel={`${appointment.patient}, ${appointment.type}, ${appointment.time}`}
                                  onPress={() =>
                                    openAppointment(
                                      day,
                                      appointment.time,
                                      appointment,
                                    )
                                  }
                                  style={({ pressed }) => [
                                    styles.appointmentEvent,
                                    eventStyle,
                                    { top },
                                    pressed && styles.pressed,
                                  ]}
                                >
                                  <Text
                                    numberOfLines={1}
                                    style={styles.eventPatient}
                                  >
                                    {appointment.patient}
                                  </Text>
                                  <Text
                                    numberOfLines={1}
                                    style={styles.eventType}
                                  >
                                    {appointment.type}
                                  </Text>
                                </Pressable>
                              );
                            })}
                        </View>
                      );
                    })}
                  </View>
                </View>
              </ScrollView>
            </View>
            {appointmentRequests.some(
              (request) => request.status === "Pending",
            ) && (
              <View style={styles.requestsPanel}>
                <Text style={styles.requestsTitle}>Patient requests</Text>
                {appointmentRequests
                  .filter((request) => request.status === "Pending")
                  .map((request) => (
                    <View key={request.id} style={styles.requestCard}>
                      <View style={styles.requestDetails}>
                        <Text style={styles.requestPatient}>
                          {request.patient}
                        </Text>
                        <Text style={styles.requestMeta}>
                          {request.type} ·{" "}
                          {dateFromKey(request.preferredDate).toLocaleDateString(
                            "en",
                            { weekday: "short", day: "numeric", month: "short" },
                          )}{" "}
                          · {request.timePreference}
                        </Text>
                        {request.note ? (
                          <Text style={styles.requestMeta}>{request.note}</Text>
                        ) : null}
                      </View>
                      <Pressable
                        accessibilityRole="button"
                        onPress={() => scheduleRequest(request)}
                        style={({ pressed }) => [
                          styles.primaryButton,
                          isMobile && styles.primaryButtonMobile,
                          pressed && styles.pressed,
                        ]}
                      >
                        <Text style={styles.primaryButtonText}>Schedule</Text>
                      </Pressable>
                    </View>
                  ))}
              </View>
            )}
          </ScrollView>
        </View>
      </SafeAreaView>

      <Modal
        animationType="fade"
        transparent
        visible={modalVisible}
        onRequestClose={closeModal}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modal}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>
                {editingId === null ? "New appointment" : "Edit appointment"}
              </Text>
              <Pressable
                accessibilityLabel="Close"
                onPress={closeModal}
                hitSlop={10}
              >
                <Text style={styles.closeText}>×</Text>
              </Pressable>
            </View>

            <Text style={styles.fieldLabel}>Patient</Text>
            <TextInput
              accessibilityLabel="Patient name"
              autoFocus
              onChangeText={setPatient}
              placeholder="Enter patient name"
              placeholderTextColor="#8294a8"
              style={styles.textInput}
              value={patient}
            />

            <Text style={styles.fieldLabel}>Appointment type</Text>
            <View style={styles.optionRow}>
              {APPOINTMENT_TYPES.map((option) => (
                <Pressable
                  key={option}
                  accessibilityRole="button"
                  accessibilityState={{ selected: type === option }}
                  onPress={() => setType(option)}
                  style={[
                    styles.typeOption,
                    type === option && styles.typeOptionSelected,
                  ]}
                >
                  <Text
                    style={[
                      styles.typeOptionText,
                      type === option && styles.typeOptionTextSelected,
                    ]}
                  >
                    {option}
                  </Text>
                </Pressable>
              ))}
            </View>

            <Text style={styles.fieldLabel}>Day</Text>
            <View style={styles.optionRow}>
              {days.map((day) => {
                const key = dateKey(day);
                return (
                  <Pressable
                    key={key}
                    accessibilityRole="button"
                    accessibilityState={{ selected: selectedDate === key }}
                    onPress={() => setSelectedDate(key)}
                    style={[
                      styles.dayOption,
                      selectedDate === key && styles.typeOptionSelected,
                    ]}
                  >
                    <Text
                      style={[
                        styles.typeOptionText,
                        selectedDate === key && styles.typeOptionTextSelected,
                      ]}
                    >
                      {formatDay(day)}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            <Text style={styles.fieldLabel}>Time</Text>
            <View style={styles.optionRow}>
              {HOURS.map((hour) => {
                const time = `${String(hour).padStart(2, "0")}:00`;
                return (
                  <Pressable
                    key={time}
                    accessibilityRole="button"
                    accessibilityState={{ selected: selectedTime === time }}
                    onPress={() => setSelectedTime(time)}
                    style={[
                      styles.timeOption,
                      selectedTime === time && styles.typeOptionSelected,
                    ]}
                  >
                    <Text
                      style={[
                        styles.typeOptionText,
                        selectedTime === time && styles.typeOptionTextSelected,
                      ]}
                    >
                      {time}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            <View style={styles.modalActions}>
              {editingId !== null && (
                <Pressable
                  onPress={cancelAppointment}
                  style={styles.cancelButton}
                >
                  <Text style={styles.cancelButtonText}>
                    Cancel appointment
                  </Text>
                </Pressable>
              )}
              <Pressable
                disabled={!patient.trim()}
                onPress={saveAppointment}
                style={[
                  styles.primaryButton,
                  !patient.trim() && styles.disabledButton,
                ]}
              >
                <Text style={styles.primaryButtonText}>
                  {editingId === null ? "Create appointment" : "Save changes"}
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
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
    padding: 26,
    flexGrow: 1,
  },
  containerMobile: { padding: 16 },
  pageHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  title: { color: "#193553", fontSize: 24, fontWeight: "800" },
  primaryButton: {
    minHeight: 40,
    paddingHorizontal: 18,
    borderRadius: 7,
    backgroundColor: "#0a55b2",
    alignItems: "center",
    justifyContent: "center",
  },
  primaryButtonMobile: { minHeight: 44, paddingHorizontal: 16 },
  primaryButtonText: { color: "#ffffff", fontSize: 12, fontWeight: "700" },
  pressed: { opacity: 0.78 },
  calendarPanel: {
    flex: 1,
    minHeight: 526,
    backgroundColor: "#ffffff",
    borderColor: "#dce5ee",
    borderWidth: 1,
    borderRadius: 9,
    padding: 16,
    marginTop: 26,
  },
  requestsPanel: {
    gap: 12,
    marginTop: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: "#dce5ee",
    borderRadius: 9,
    backgroundColor: "#ffffff",
  },
  requestsTitle: { color: "#193553", fontSize: 14, fontWeight: "800" },
  requestCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: "#e8eef4",
  },
  requestDetails: { flex: 1, minWidth: 0, gap: 4 },
  requestPatient: { color: "#29435f", fontSize: 12, fontWeight: "700" },
  requestMeta: { color: "#8294a8", fontSize: 10 },
  calendarToolbar: {
    minHeight: 30,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  monthTitle: { color: "#29435f", fontSize: 12, fontWeight: "800" },
  weekControls: { flexDirection: "row", alignItems: "center", gap: 10 },
  controlText: { color: "#8294a8", fontSize: 10 },
  calendarScroll: { flex: 1 },
  calendarScrollContent: { flexGrow: 1 },
  calendar: { width: "100%", minWidth: 0, flexGrow: 1 },
  calendarMobile: { width: 760, flexGrow: 0 },
  dayHeader: {
    height: 38,
    flexDirection: "row",
    borderBottomColor: "#dce5ee",
    borderBottomWidth: 1,
  },
  timeGutter: { width: 38 },
  dayHeading: { flex: 1, paddingHorizontal: 7, justifyContent: "center" },
  dayHeadingText: { color: "#29435f", fontSize: 11, fontWeight: "800" },
  schedule: { flex: 1, flexDirection: "row" },
  timeColumn: { width: 38 },
  hourLabel: {
    height: HOUR_HEIGHT,
    paddingTop: 12,
    borderTopColor: "#e1e9f0",
    borderTopWidth: 1,
  },
  hourText: { color: "#8294a8", fontSize: 9 },
  dayColumn: { flex: 1, position: "relative" },
  hourSlot: {
    height: HOUR_HEIGHT,
    borderTopColor: "#e1e9f0",
    borderTopWidth: 1,
    paddingHorizontal: 5,
  },
  slotPressed: { backgroundColor: "#f2f7fc" },
  appointmentEvent: {
    position: "absolute",
    left: 5,
    right: 5,
    height: 36,
    justifyContent: "center",
    paddingHorizontal: 8,
    borderRadius: 6,
    zIndex: 2,
  },
  consultationEvent: { backgroundColor: "#e8f2fc" },
  followUpEvent: { backgroundColor: "#fffbe1" },
  reviewEvent: { backgroundColor: "#e9f6ef" },
  eventPatient: { color: "#526b83", fontSize: 9, fontWeight: "600" },
  eventType: { color: "#71869b", fontSize: 8, marginTop: 2 },
  modalBackdrop: {
    flex: 1,
    padding: 16,
    backgroundColor: "rgba(17, 37, 58, 0.38)",
    justifyContent: "center",
    alignItems: "center",
  },
  modal: {
    width: "100%",
    maxWidth: 520,
    maxHeight: "92%",
    backgroundColor: "#ffffff",
    borderRadius: 9,
    padding: 22,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },
  modalTitle: { color: "#193553", fontSize: 18, fontWeight: "800" },
  closeText: { color: "#8294a8", fontSize: 26, lineHeight: 28 },
  fieldLabel: {
    color: "#29435f",
    fontSize: 11,
    fontWeight: "700",
    marginTop: 12,
    marginBottom: 7,
  },
  textInput: {
    minHeight: 42,
    borderWidth: 1,
    borderColor: "#dce5ee",
    borderRadius: 6,
    paddingHorizontal: 12,
    color: "#193553",
    fontSize: 12,
  },
  optionRow: { flexDirection: "row", flexWrap: "wrap", gap: 7 },
  typeOption: {
    minHeight: 32,
    justifyContent: "center",
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: "#dce5ee",
    borderRadius: 5,
  },
  dayOption: {
    minHeight: 34,
    minWidth: 66,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 8,
    borderWidth: 1,
    borderColor: "#dce5ee",
    borderRadius: 5,
  },
  timeOption: {
    minHeight: 32,
    minWidth: 56,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 8,
    borderWidth: 1,
    borderColor: "#dce5ee",
    borderRadius: 5,
  },
  typeOptionSelected: { borderColor: "#0a55b2", backgroundColor: "#e8f2fc" },
  typeOptionText: { color: "#526b83", fontSize: 10 },
  typeOptionTextSelected: { color: "#0a55b2", fontWeight: "700" },
  modalActions: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "flex-end",
    alignItems: "center",
    gap: 10,
    marginTop: 22,
  },
  cancelButton: {
    minHeight: 40,
    justifyContent: "center",
    paddingHorizontal: 8,
  },
  cancelButtonText: { color: "#b13b3b", fontSize: 11, fontWeight: "700" },
  disabledButton: { opacity: 0.45 },
});
