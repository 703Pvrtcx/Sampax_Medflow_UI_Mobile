import { router } from "expo-router";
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
import { MaxContentWidth } from "@/constants/theme";

const diagnoses = [
  "R51.9 - Headache, unspecified",
  "G43.909 - Migraine, unspecified",
  "I10 - Essential (primary) hypertension",
];

type ConsultationRecord = {
  id: number;
  patient: string;
  patientId: string;
  date: string;
  time: string;
  complaint: string;
  observations: string;
  clinicalNotes: string;
  diagnosis: string;
  treatmentPlan: string;
  followUp: string;
  status: "In progress" | "Completed";
};

type ClinicalNote = {
  id: number;
  date: string;
  type: "Consultation" | "Follow-up";
  summary: string;
  author: string;
};

const patientName = "Thandiwe S. Mokoena";
const patientId = "P-00012345";
const initialConsultations: ConsultationRecord[] = [
  {
    id: 1,
    patient: patientName,
    patientId,
    date: "27 Sep 2026",
    time: "10:05",
    complaint: "Recurring headaches for 2 weeks",
    observations: "BP 148/92; Pulse 78; Temp 36.8 C; Weight 74 kg",
    clinicalNotes: "Recurring headaches over the past two weeks.",
    diagnosis: "R51.9 - Headache, unspecified",
    treatmentPlan: "Review blood pressure and keep a symptom diary.",
    followUp: "Review in 2 weeks",
    status: "In progress",
  },
  {
    id: 2,
    patient: patientName,
    patientId,
    date: "02 Sep 2026",
    time: "09:30",
    complaint: "Hypertension review",
    observations: "BP 142/90; Pulse 76",
    clinicalNotes: "Blood pressure remains above target.",
    diagnosis: "I10 - Essential (primary) hypertension",
    treatmentPlan: "Continue Amlodipine 5mg daily.",
    followUp: "Review in 4 weeks",
    status: "Completed",
  },
  {
    id: 3,
    patient: patientName,
    patientId,
    date: "15 Aug 2026",
    time: "14:15",
    complaint: "Medication adherence review",
    observations: "BP 138/86; Pulse 74",
    clinicalNotes: "Patient reports taking medication consistently.",
    diagnosis: "I10 - Essential (primary) hypertension",
    treatmentPlan: "Continue current medication.",
    followUp: "Routine follow-up",
    status: "Completed",
  },
];
const initialClinicalNotes: ClinicalNote[] = [
  {
    id: 1,
    date: "02 Sep 2026",
    type: "Consultation",
    summary: "Hypertension review",
    author: "Dr. Practitioner",
  },
  {
    id: 2,
    date: "15 Aug 2026",
    type: "Follow-up",
    summary: "Medication adherence",
    author: "Dr. Practitioner",
  },
  {
    id: 3,
    date: "01 Jul 2026",
    type: "Consultation",
    summary: "General wellness",
    author: "Dr. Practitioner",
  },
];

function formatNoteDate(date: Date) {
  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default function ConsultationsScreen() {
  const { width } = useWindowDimensions();
  const isMobile = width < 760;
  const [view, setView] = useState<"list" | "form" | "notes">("list");
  const [consultations, setConsultations] = useState(initialConsultations);
  const [notes, setNotes] = useState(initialClinicalNotes);
  const [noteModalVisible, setNoteModalVisible] = useState(false);
  const [noteType, setNoteType] =
    useState<ClinicalNote["type"]>("Consultation");
  const [noteDate, setNoteDate] = useState(() => formatNoteDate(new Date()));
  const [noteSummary, setNoteSummary] = useState("");
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [savedNotice, setSavedNotice] = useState("");
  const [complaint, setComplaint] = useState(
    "Patient reports recurring headaches for 2 weeks.",
  );
  const [observations, setObservations] = useState(
    "BP 148/92; Pulse 78; Temp 36.8 C; Weight 74 kg",
  );
  const [clinicalNotes, setClinicalNotes] = useState("");
  const [diagnosis, setDiagnosis] = useState("");
  const [diagnosisFocused, setDiagnosisFocused] = useState(false);
  const [treatmentPlan, setTreatmentPlan] = useState("");
  const [followUp, setFollowUp] = useState("Schedule follow-up appointment");
  const [saved, setSaved] = useState(false);

  const diagnosisMatches = diagnoses
    .filter(
      (item) =>
        !diagnosis || item.toLowerCase().includes(diagnosis.toLowerCase()),
    )
    .slice(0, 3);

  const filteredConsultations = consultations.filter((consultation) =>
    [
      consultation.patient,
      consultation.patientId,
      consultation.complaint,
      consultation.diagnosis,
      consultation.status,
    ].some((value) =>
      value.toLowerCase().includes(search.trim().toLowerCase()),
    ),
  );

  const notesTable = (
    <View style={[styles.notesTable, isMobile && styles.notesTableMobile]}>
      <View style={styles.notesTableHeader}>
        <Text style={[styles.notesHeaderText, styles.noteDateColumn]}>
          Date
        </Text>
        <Text style={[styles.notesHeaderText, styles.noteTypeColumn]}>
          Type
        </Text>
        <Text style={[styles.notesHeaderText, styles.noteSummaryColumn]}>
          Summary
        </Text>
        <Text style={[styles.notesHeaderText, styles.noteAuthorColumn]}>
          Author
        </Text>
      </View>
      {notes.map((note) => (
        <View key={note.id} style={styles.noteRow}>
          <Text style={[styles.noteCell, styles.noteDateColumn]}>
            {note.date}
          </Text>
          <Text style={[styles.noteCell, styles.noteTypeColumn]}>
            {note.type}
          </Text>
          <Text
            numberOfLines={1}
            style={[styles.noteCell, styles.noteSummaryColumn]}
          >
            {note.summary}
          </Text>
          <Text
            numberOfLines={1}
            style={[styles.noteCell, styles.noteAuthorColumn]}
          >
            {note.author}
          </Text>
        </View>
      ))}
    </View>
  );

  function startNewConsultation() {
    setEditingId(null);
    setComplaint("");
    setObservations("");
    setClinicalNotes("");
    setDiagnosis("");
    setTreatmentPlan("");
    setFollowUp("");
    setDiagnosisFocused(false);
    setSaved(false);
    setSavedNotice("");
    setView("form");
  }

  function openConsultation(consultation: ConsultationRecord) {
    setEditingId(consultation.id);
    setComplaint(consultation.complaint);
    setObservations(consultation.observations);
    setClinicalNotes(consultation.clinicalNotes);
    setDiagnosis(consultation.diagnosis);
    setTreatmentPlan(consultation.treatmentPlan);
    setFollowUp(consultation.followUp);
    setDiagnosisFocused(false);
    setSaved(false);
    setSavedNotice("");
    setView("form");
  }

  function saveConsultation() {
    if (!complaint.trim()) return;

    const existing = consultations.find((item) => item.id === editingId);
    const consultation: ConsultationRecord = {
      id: editingId ?? Date.now(),
      patient: existing?.patient ?? patientName,
      patientId: existing?.patientId ?? patientId,
      date:
        existing?.date ??
        new Date().toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }),
      time:
        existing?.time ??
        new Date().toLocaleTimeString("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
        }),
      complaint: complaint.trim(),
      observations: observations.trim(),
      clinicalNotes: clinicalNotes.trim(),
      diagnosis: diagnosis.trim(),
      treatmentPlan: treatmentPlan.trim(),
      followUp: followUp.trim(),
      status: "Completed",
    };

    if (editingId === null) {
      setConsultations((current) => [consultation, ...current]);
      setSavedNotice("Consultation added");
    } else {
      setConsultations((current) =>
        current.map((item) => (item.id === editingId ? consultation : item)),
      );
      setSavedNotice("Consultation updated");
    }
    setView("list");
  }

  function openNewClinicalNote() {
    setNoteType("Consultation");
    setNoteDate(formatNoteDate(new Date()));
    setNoteSummary("");
    setNoteModalVisible(true);
  }

  function saveClinicalNote() {
    const summary = noteSummary.trim();
    if (!summary) return;
    setNotes((current) => [
      {
        id: Date.now(),
        date: noteDate.trim() || formatNoteDate(new Date()),
        type: noteType,
        summary,
        author: "Dr. Practitioner",
      },
      ...current,
    ]);
    setNoteModalVisible(false);
  }

  return (
    <View style={styles.page}>
      <SafeAreaView style={styles.safeArea}>
        <DashboardTopBar />
        <View style={styles.layout}>
          <DashboardSidebar active="Consultations" />
          <ScrollView
            style={styles.content}
            contentContainerStyle={[
              styles.container,
              isMobile && styles.containerMobile,
            ]}
          >
            {view === "list" ? (
              <>
                <View
                  style={[
                    styles.pageHeader,
                    isMobile && styles.pageHeaderMobile,
                  ]}
                >
                  <View
                    style={[
                      styles.headerCopy,
                      isMobile && styles.headerCopyMobile,
                    ]}
                  >
                    <Text
                      style={[styles.title, isMobile && styles.titleMobile]}
                    >
                      Consultations
                    </Text>
                    <Text style={styles.subtitle}>
                      Review and manage clinical encounters.
                    </Text>
                  </View>
                  <Pressable
                    accessibilityRole="button"
                    onPress={() => setView("notes")}
                    style={[
                      styles.notesButton,
                      isMobile && styles.headerButtonMobile,
                    ]}
                  >
                    <Text style={styles.notesButtonText}>Clinical notes</Text>
                  </Pressable>
                  <Pressable
                    accessibilityRole="button"
                    onPress={startNewConsultation}
                    style={({ pressed }) => [
                      styles.addButton,
                      isMobile && styles.headerButtonMobile,
                      pressed && styles.pressed,
                    ]}
                  >
                    <Text style={styles.addButtonText}>+ Add consultation</Text>
                  </Pressable>
                </View>

                {savedNotice ? (
                  <Text
                    accessibilityLiveRegion="polite"
                    style={styles.savedNotice}
                  >
                    {savedNotice}
                  </Text>
                ) : null}

                <View style={styles.searchField}>
                  <TextInput
                    accessibilityLabel="Search consultations"
                    onChangeText={setSearch}
                    placeholder="Search patient, complaint, diagnosis..."
                    placeholderTextColor="#8294a8"
                    style={styles.searchInput}
                    value={search}
                  />
                </View>

                <View style={styles.consultationList}>
                  {!isMobile && (
                    <View style={styles.listHeader}>
                      <Text
                        style={[styles.listHeaderText, styles.patientColumn]}
                      >
                        Patient
                      </Text>
                      <Text
                        style={[styles.listHeaderText, styles.summaryColumn]}
                      >
                        Encounter
                      </Text>
                      <Text style={[styles.listHeaderText, styles.dateColumn]}>
                        Date and time
                      </Text>
                      <Text
                        style={[styles.listHeaderText, styles.statusColumn]}
                      >
                        Status
                      </Text>
                      <View style={styles.rowActionColumn} />
                    </View>
                  )}
                  {filteredConsultations.length === 0 ? (
                    <View style={styles.emptyState}>
                      <Text style={styles.emptyText}>
                        No consultations found
                      </Text>
                    </View>
                  ) : (
                    filteredConsultations.map((consultation) => (
                      <Pressable
                        key={consultation.id}
                        accessibilityRole="button"
                        onPress={() => openConsultation(consultation)}
                        style={({ pressed }) => [
                          styles.consultationRow,
                          isMobile && styles.consultationRowMobile,
                          pressed && styles.rowPressed,
                        ]}
                      >
                        {isMobile ? (
                          <>
                            <View>
                              <Text style={styles.rowPatientMobile}>
                                {consultation.patient}
                              </Text>
                              <Text style={styles.rowMetaMobile}>
                                {consultation.patientId}
                              </Text>
                            </View>
                            <View>
                              <Text style={styles.rowComplaintMobile}>
                                {consultation.complaint}
                              </Text>
                              <Text style={styles.rowMetaMobile}>
                                {consultation.diagnosis ||
                                  "No diagnosis recorded"}
                              </Text>
                            </View>
                            <View style={styles.mobileRowFooter}>
                              <View>
                                <Text style={styles.rowDateMobile}>
                                  {consultation.date}
                                </Text>
                                <Text style={styles.rowMetaMobile}>
                                  {consultation.time}
                                </Text>
                              </View>
                              <Text
                                style={[
                                  styles.statusBadge,
                                  consultation.status === "In progress"
                                    ? styles.statusInProgress
                                    : styles.statusCompleted,
                                ]}
                              >
                                {consultation.status}
                              </Text>
                              <Text style={styles.rowActionMobile}>Open</Text>
                            </View>
                          </>
                        ) : (
                          <>
                            <View style={styles.patientColumn}>
                              <Text style={styles.rowPatient}>
                                {consultation.patient}
                              </Text>
                              <Text style={styles.rowMeta}>
                                {consultation.patientId}
                              </Text>
                            </View>
                            <View style={styles.summaryColumn}>
                              <Text
                                numberOfLines={1}
                                style={styles.rowComplaint}
                              >
                                {consultation.complaint}
                              </Text>
                              <Text numberOfLines={1} style={styles.rowMeta}>
                                {consultation.diagnosis ||
                                  "No diagnosis recorded"}
                              </Text>
                            </View>
                            <View style={styles.dateColumn}>
                              <Text style={styles.rowDate}>
                                {consultation.date}
                              </Text>
                              <Text style={styles.rowMeta}>
                                {consultation.time}
                              </Text>
                            </View>
                            <View style={styles.statusColumn}>
                              <Text
                                style={[
                                  styles.statusBadge,
                                  consultation.status === "In progress"
                                    ? styles.statusInProgress
                                    : styles.statusCompleted,
                                ]}
                              >
                                {consultation.status}
                              </Text>
                            </View>
                            <Text style={styles.rowAction}>Open</Text>
                          </>
                        )}
                      </Pressable>
                    ))
                  )}
                </View>
              </>
            ) : view === "notes" ? (
              <>
                <View
                  style={[
                    styles.pageHeader,
                    isMobile && styles.pageHeaderMobile,
                  ]}
                >
                  <View
                    style={[
                      styles.headerCopy,
                      isMobile && styles.headerCopyMobile,
                    ]}
                  >
                    <Text
                      style={[styles.title, isMobile && styles.titleMobile]}
                    >
                      Clinical Notes
                    </Text>
                  </View>
                  <Pressable
                    accessibilityRole="button"
                    onPress={() => setView("list")}
                    style={[
                      styles.backButton,
                      isMobile && styles.headerButtonMobile,
                      isMobile && styles.backButtonMobile,
                    ]}
                  >
                    <Text
                      style={[
                        styles.backButtonText,
                        isMobile && styles.backButtonTextMobile,
                      ]}
                    >
                      ‹ Consultations
                    </Text>
                  </Pressable>
                  <Pressable
                    accessibilityRole="button"
                    onPress={openNewClinicalNote}
                    style={({ pressed }) => [
                      styles.addButton,
                      isMobile && styles.headerButtonMobile,
                      pressed && styles.pressed,
                    ]}
                  >
                    <Text style={styles.addButtonText}>
                      + New clinical note
                    </Text>
                  </Pressable>
                </View>
                <View style={styles.notesPanel}>
                  {isMobile ? (
                    <ScrollView horizontal showsHorizontalScrollIndicator>
                      {notesTable}
                    </ScrollView>
                  ) : (
                    notesTable
                  )}
                </View>
              </>
            ) : (
              <>
                <View
                  style={[
                    styles.pageHeader,
                    isMobile && styles.pageHeaderMobile,
                  ]}
                >
                  <View
                    style={[
                      styles.headerCopy,
                      isMobile && styles.headerCopyMobile,
                    ]}
                  >
                    <Text
                      style={[styles.title, isMobile && styles.titleMobile]}
                    >
                      {editingId === null ? "New consultation" : "Consultation"}
                    </Text>
                    <Text style={styles.patientMeta}>
                      {patientName} | {patientId} | Consultation started 10:05
                    </Text>
                  </View>
                  <Pressable
                    accessibilityRole="button"
                    onPress={() => setView("list")}
                    style={[
                      styles.backButton,
                      isMobile && styles.headerButtonMobile,
                      isMobile && styles.backButtonMobile,
                    ]}
                  >
                    <Text
                      style={[
                        styles.backButtonText,
                        isMobile && styles.backButtonTextMobile,
                      ]}
                    >
                      ‹ All consultations
                    </Text>
                  </Pressable>
                </View>

                <View
                  style={[styles.mainGrid, isMobile && styles.mainGridMobile]}
                >
                  <View
                    style={[
                      styles.patientPanel,
                      isMobile && styles.panelMobile,
                    ]}
                  >
                    <Text style={styles.panelTitle}>Patient snapshot</Text>
                    <SnapshotItem label="Allergies" value="Penicillin" />
                    <SnapshotItem label="Conditions" value="Hypertension" />
                    <SnapshotItem
                      label="Current medication"
                      value="Amlodipine 5mg"
                    />
                    <SnapshotItem label="Last visit" value="02 Sep 2026" />
                    <Pressable
                      accessibilityRole="button"
                      onPress={() => router.navigate("/patients/patient-profile")}
                      style={({ pressed }) => [
                        styles.patientButton,
                        pressed && styles.pressed,
                      ]}
                    >
                      <Text style={styles.patientButtonText}>
                        View full patient record
                      </Text>
                    </Pressable>
                  </View>

                  <View
                    style={[
                      styles.encounterPanel,
                      isMobile && styles.panelMobile,
                    ]}
                  >
                    <Text style={styles.panelTitle}>Clinical encounter</Text>

                    <FormField label="Presenting complaint">
                      <TextInput
                        accessibilityLabel="Presenting complaint"
                        onChangeText={(value) => {
                          setComplaint(value);
                          setSaved(false);
                        }}
                        style={styles.input}
                        value={complaint}
                      />
                    </FormField>

                    <FormField label="Observations / vitals">
                      <TextInput
                        accessibilityLabel="Observations and vitals"
                        onChangeText={(value) => {
                          setObservations(value);
                          setSaved(false);
                        }}
                        style={styles.input}
                        value={observations}
                      />
                    </FormField>

                    <FormField label="Clinical notes">
                      <TextInput
                        accessibilityLabel="Clinical notes"
                        multiline
                        onChangeText={(value) => {
                          setClinicalNotes(value);
                          setSaved(false);
                        }}
                        placeholder="Enter consultation notes..."
                        placeholderTextColor="#8294a8"
                        style={[styles.input, styles.multilineInput]}
                        textAlignVertical="top"
                        value={clinicalNotes}
                      />
                    </FormField>

                    <FormField label="Diagnosis">
                      <TextInput
                        accessibilityLabel="Search ICD-10 diagnosis"
                        onBlur={() => setDiagnosisFocused(false)}
                        onChangeText={(value) => {
                          setDiagnosis(value);
                          setSaved(false);
                        }}
                        onFocus={() => setDiagnosisFocused(true)}
                        placeholder="Search ICD-10 diagnosis..."
                        placeholderTextColor="#8294a8"
                        style={styles.input}
                        value={diagnosis}
                      />
                      {diagnosisFocused && diagnosisMatches.length > 0 && (
                        <View style={styles.suggestions}>
                          {diagnosisMatches.map((item) => (
                            <Pressable
                              key={item}
                              accessibilityRole="button"
                              onPress={() => {
                                setDiagnosis(item);
                                setDiagnosisFocused(false);
                                setSaved(false);
                              }}
                              style={styles.suggestion}
                            >
                              <Text style={styles.suggestionText}>{item}</Text>
                            </Pressable>
                          ))}
                        </View>
                      )}
                    </FormField>

                    <FormField label="Treatment plan">
                      <TextInput
                        accessibilityLabel="Treatment plan"
                        multiline
                        onChangeText={(value) => {
                          setTreatmentPlan(value);
                          setSaved(false);
                        }}
                        placeholder="Enter treatment plan..."
                        placeholderTextColor="#8294a8"
                        style={[styles.input, styles.multilineInput]}
                        textAlignVertical="top"
                        value={treatmentPlan}
                      />
                    </FormField>

                    <FormField label="Follow-up">
                      <TextInput
                        accessibilityLabel="Follow-up plan"
                        onChangeText={(value) => {
                          setFollowUp(value);
                          setSaved(false);
                        }}
                        style={styles.input}
                        value={followUp}
                      />
                    </FormField>

                    <View style={styles.formActions}>
                      {saved && (
                        <Text
                          accessibilityLiveRegion="polite"
                          style={styles.savedText}
                        >
                          Consultation saved
                        </Text>
                      )}
                      <Pressable
                        accessibilityRole="button"
                        disabled={!complaint.trim()}
                        onPress={saveConsultation}
                        style={({ pressed }) => [
                          styles.saveButton,
                          !complaint.trim() && styles.disabledButton,
                          pressed && styles.pressed,
                        ]}
                      >
                        <Text style={styles.saveButtonText}>
                          {editingId === null
                            ? "Add consultation"
                            : "Save changes"}
                        </Text>
                      </Pressable>
                    </View>
                  </View>
                </View>
              </>
            )}
          </ScrollView>
        </View>
      </SafeAreaView>
      <Modal
        animationType="fade"
        transparent
        visible={noteModalVisible}
        onRequestClose={() => setNoteModalVisible(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.noteModal}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>New clinical note</Text>
              <Pressable
                accessibilityLabel="Close"
                onPress={() => setNoteModalVisible(false)}
                hitSlop={10}
              >
                <Text style={styles.closeText}>×</Text>
              </Pressable>
            </View>
            <Text style={styles.noteFieldLabel}>Date</Text>
            <TextInput
              accessibilityLabel="Clinical note date"
              onChangeText={setNoteDate}
              style={styles.noteInput}
              value={noteDate}
            />
            <Text style={styles.noteFieldLabel}>Type</Text>
            <View style={styles.noteTypeOptions}>
              {(["Consultation", "Follow-up"] as const).map((option) => (
                <Pressable
                  key={option}
                  accessibilityRole="button"
                  accessibilityState={{ selected: noteType === option }}
                  onPress={() => setNoteType(option)}
                  style={[
                    styles.noteTypeOption,
                    noteType === option && styles.noteTypeOptionSelected,
                  ]}
                >
                  <Text
                    style={[
                      styles.noteTypeOptionText,
                      noteType === option && styles.noteTypeOptionTextSelected,
                    ]}
                  >
                    {option}
                  </Text>
                </Pressable>
              ))}
            </View>
            <Text style={styles.noteFieldLabel}>Summary</Text>
            <TextInput
              accessibilityLabel="Clinical note summary"
              multiline
              onChangeText={setNoteSummary}
              placeholder="Enter a concise clinical note..."
              placeholderTextColor="#8294a8"
              style={[styles.noteInput, styles.noteSummaryInput]}
              textAlignVertical="top"
              value={noteSummary}
            />
            <View style={styles.noteModalActions}>
              <Pressable
                disabled={!noteSummary.trim()}
                onPress={saveClinicalNote}
                style={[
                  styles.addButton,
                  !noteSummary.trim() && styles.disabledButton,
                ]}
              >
                <Text style={styles.addButtonText}>Save note</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

function SnapshotItem({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.snapshotItem}>
      <Text style={styles.snapshotLabel}>{label}</Text>
      <Text style={styles.snapshotValue}>{value}</Text>
    </View>
  );
}

function FormField({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <View style={styles.formField}>
      <Text style={styles.fieldLabel}>{label}</Text>
      {children}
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
    gap: 14,
    marginBottom: 18,
  },
  pageHeaderMobile: { flexWrap: "wrap", rowGap: 12 },
  headerCopy: { flex: 1, minWidth: 0 },
  headerCopyMobile: { width: "100%", flexBasis: "100%", flexGrow: 0 },
  headerButtonMobile: { flexGrow: 1, minHeight: 44 },
  notesButton: {
    minHeight: 36,
    borderWidth: 1,
    borderColor: "#dce5ee",
    borderRadius: 6,
    paddingHorizontal: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  notesButtonText: { color: "#0a55b2", fontSize: 12, fontWeight: "700" },
  title: { color: "#193553", fontSize: 24, fontWeight: "800" },
  titleMobile: { fontSize: 22 },
  subtitle: { color: "#8294a8", fontSize: 11, marginTop: 6 },
  addButton: {
    minHeight: 40,
    borderRadius: 7,
    backgroundColor: "#0a55b2",
    paddingHorizontal: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  addButtonText: { color: "#ffffff", fontSize: 12, fontWeight: "700" },
  backButton: { minHeight: 36, justifyContent: "center", paddingHorizontal: 8 },
  backButtonText: { color: "#0a55b2", fontSize: 10, fontWeight: "700" },
  backButtonMobile: { flexGrow: 0, alignSelf: "flex-start" },
  backButtonTextMobile: { fontSize: 12 },
  savedNotice: {
    color: "#46836e",
    fontSize: 10,
    marginTop: -8,
    marginBottom: 12,
  },
  searchField: {
    minHeight: 40,
    borderWidth: 1,
    borderColor: "#dce5ee",
    borderRadius: 7,
    backgroundColor: "#ffffff",
    marginBottom: 14,
  },
  searchInput: {
    minHeight: 40,
    paddingHorizontal: 12,
    color: "#29435f",
    fontSize: 11,
  },
  consultationList: {
    backgroundColor: "#ffffff",
    borderColor: "#dce5ee",
    borderWidth: 1,
    borderRadius: 9,
    overflow: "hidden",
  },
  listHeader: {
    minHeight: 38,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    backgroundColor: "#f7faff",
    borderBottomColor: "#dce5ee",
    borderBottomWidth: 1,
  },
  listHeaderText: { color: "#8294a8", fontSize: 9, fontWeight: "700" },
  patientColumn: { flex: 1.15, minWidth: 0 },
  summaryColumn: { flex: 2, minWidth: 0 },
  dateColumn: { flex: 1, minWidth: 0 },
  statusColumn: { flex: 0.9, minWidth: 0 },
  rowActionColumn: { width: 42 },
  consultationRow: {
    minHeight: 70,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderBottomColor: "#e8eef4",
    borderBottomWidth: 1,
  },
  consultationRowMobile: {
    minHeight: 0,
    flexDirection: "column",
    alignItems: "stretch",
    gap: 8,
    padding: 14,
  },
  mobileRowFooter: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  rowPressed: { backgroundColor: "#f7faff" },
  rowPatient: { color: "#29435f", fontSize: 10, fontWeight: "700" },
  rowPatientMobile: { color: "#29435f", fontSize: 14, fontWeight: "700" },
  rowComplaint: { color: "#29435f", fontSize: 10, fontWeight: "600" },
  rowComplaintMobile: { color: "#29435f", fontSize: 13, fontWeight: "600" },
  rowDate: { color: "#29435f", fontSize: 10 },
  rowDateMobile: { color: "#29435f", fontSize: 12 },
  rowMeta: { color: "#8294a8", fontSize: 9, marginTop: 4 },
  rowMetaMobile: { color: "#8294a8", fontSize: 11, marginTop: 4 },
  statusBadge: {
    alignSelf: "flex-start",
    overflow: "hidden",
    borderRadius: 5,
    paddingHorizontal: 8,
    paddingVertical: 5,
    fontSize: 9,
  },
  statusInProgress: { color: "#8d7520", backgroundColor: "#fff9dc" },
  statusCompleted: { color: "#46836e", backgroundColor: "#e8f5f1" },
  rowAction: {
    width: 42,
    alignSelf: "center",
    color: "#0a55b2",
    fontSize: 10,
    fontWeight: "700",
  },
  rowActionMobile: { color: "#0a55b2", fontSize: 12, fontWeight: "700" },
  emptyState: {
    minHeight: 110,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyText: { color: "#8294a8", fontSize: 11 },
  notesPanel: {
    flex: 1,
    minHeight: 526,
    backgroundColor: "#ffffff",
    borderColor: "#dce5ee",
    borderWidth: 1,
    borderRadius: 9,
    padding: 14,
  },
  notesTable: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#dce5ee",
    borderRadius: 6,
    overflow: "hidden",
  },
  notesTableMobile: { width: 700 },
  notesTableHeader: {
    minHeight: 32,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f1f6fa",
    borderBottomWidth: 1,
    borderBottomColor: "#dce5ee",
  },
  notesHeaderText: {
    color: "#8294a8",
    fontSize: 9,
    fontWeight: "700",
    paddingHorizontal: 9,
  },
  noteRow: {
    minHeight: 31,
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#e8eef4",
  },
  noteCell: { color: "#29435f", fontSize: 10, paddingHorizontal: 9 },
  noteDateColumn: { flex: 1 },
  noteTypeColumn: { flex: 1 },
  noteSummaryColumn: { flex: 1.1, minWidth: 0 },
  noteAuthorColumn: { flex: 1.05, minWidth: 0 },
  modalBackdrop: {
    flex: 1,
    padding: 16,
    backgroundColor: "rgba(17, 37, 58, 0.38)",
    justifyContent: "center",
    alignItems: "center",
  },
  noteModal: {
    width: "100%",
    maxWidth: 460,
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
  noteFieldLabel: {
    color: "#29435f",
    fontSize: 10,
    fontWeight: "700",
    marginTop: 12,
    marginBottom: 7,
  },
  noteInput: {
    minHeight: 40,
    borderWidth: 1,
    borderColor: "#dce5ee",
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 8,
    color: "#29435f",
    fontSize: 11,
  },
  noteSummaryInput: { minHeight: 100 },
  noteTypeOptions: { flexDirection: "row", gap: 8 },
  noteTypeOption: {
    minHeight: 34,
    borderWidth: 1,
    borderColor: "#dce5ee",
    borderRadius: 5,
    paddingHorizontal: 12,
    justifyContent: "center",
  },
  noteTypeOptionSelected: {
    borderColor: "#0a55b2",
    backgroundColor: "#e8f2fc",
  },
  noteTypeOptionText: { color: "#526b83", fontSize: 10 },
  noteTypeOptionTextSelected: { color: "#0a55b2", fontWeight: "700" },
  noteModalActions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginTop: 20,
  },
  patientMeta: {
    color: "#29435f",
    fontSize: 10,
    marginTop: 10,
    marginBottom: 18,
  },
  mainGrid: { flex: 1, flexDirection: "row", alignItems: "stretch", gap: 18 },
  mainGridMobile: { flexDirection: "column", gap: 14 },
  patientPanel: {
    width: "30%",
    minHeight: 532,
    backgroundColor: "#ffffff",
    borderColor: "#dce5ee",
    borderWidth: 1,
    borderRadius: 9,
    padding: 16,
  },
  encounterPanel: {
    flex: 1,
    minHeight: 532,
    backgroundColor: "#ffffff",
    borderColor: "#dce5ee",
    borderWidth: 1,
    borderRadius: 9,
    padding: 16,
  },
  panelMobile: { width: "100%", minHeight: 0 },
  panelTitle: {
    color: "#29435f",
    fontSize: 12,
    fontWeight: "800",
    marginBottom: 8,
  },
  snapshotItem: { marginHorizontal: 2, marginBottom: 22 },
  snapshotLabel: { color: "#8294a8", fontSize: 9, marginBottom: 6 },
  snapshotValue: { color: "#29435f", fontSize: 10 },
  patientButton: {
    minHeight: 34,
    marginTop: 12,
    borderWidth: 1,
    borderColor: "#0a55b2",
    borderRadius: 6,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 8,
  },
  patientButtonText: { color: "#0a55b2", fontSize: 10, fontWeight: "700" },
  formField: { marginHorizontal: 6, marginBottom: 15 },
  fieldLabel: { color: "#8294a8", fontSize: 9, marginBottom: 5 },
  input: {
    width: "100%",
    minHeight: 34,
    borderWidth: 1,
    borderColor: "#dce5ee",
    borderRadius: 6,
    paddingHorizontal: 9,
    paddingVertical: 7,
    color: "#29435f",
    backgroundColor: "#ffffff",
    fontSize: 10,
  },
  multilineInput: { minHeight: 48 },
  suggestions: {
    marginTop: 3,
    backgroundColor: "#ffffff",
    borderColor: "#dce5ee",
    borderWidth: 1,
    borderRadius: 6,
    overflow: "hidden",
  },
  suggestion: {
    minHeight: 34,
    justifyContent: "center",
    paddingHorizontal: 10,
  },
  suggestionText: { color: "#29435f", fontSize: 10 },
  formActions: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    gap: 12,
    marginTop: "auto",
    paddingTop: 8,
  },
  savedText: { color: "#46836e", fontSize: 10 },
  saveButton: {
    minHeight: 38,
    borderRadius: 7,
    backgroundColor: "#0a55b2",
    paddingHorizontal: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  saveButtonText: { color: "#ffffff", fontSize: 10, fontWeight: "700" },
  disabledButton: { opacity: 0.45 },
  pressed: { opacity: 0.8 },
});
