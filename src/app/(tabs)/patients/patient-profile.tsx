import { router } from "expo-router";
import { useState } from "react";
import {
  Platform,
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
import { FontSizes, MaxContentWidth } from "@/constants/theme";

const tabs = [
  "Overview",
  "Clinical notes",
  "Diagnoses",
  "Medications",
  "Documents",
  "Claims",
  "Billing",
  "Consent",
] as const;
type ProfileTab = (typeof tabs)[number];
type DataTab = Exclude<ProfileTab, "Overview">;
type PatientProfile = {
  name: string;
  age: string;
  gender: string;
  status: string;
  medicalAid: string;
  membershipNumber: string;
};

const initialPatientProfile: PatientProfile = {
  name: "Thandiwe S. Mokoena",
  age: "40",
  gender: "Female",
  status: "Active",
  medicalAid: "Discovery Health",
  membershipNumber: "1234567890",
};

const patientProfileFields: {
  key: keyof PatientProfile;
  label: string;
  keyboardType?: "default" | "numeric";
}[] = [
  { key: "name", label: "Full name" },
  { key: "age", label: "Age", keyboardType: "numeric" },
  { key: "gender", label: "Gender" },
  { key: "status", label: "Status" },
  { key: "medicalAid", label: "Medical aid" },
  { key: "membershipNumber", label: "Membership number" },
];

const clinicalNoteRows = [
  ["02 Sep 2026", "Consultation", "Hypertension review", "Dr. Practitioner"],
  ["15 Aug 2026", "Follow-up", "Medication adherence", "Dr. Practitioner"],
  ["01 Jul 2026", "Consultation", "General wellness", "Dr. Practitioner"],
];
const diagnosisRows = [
  ["Hypertension", "I10", "02 Sep 2026", "Active"],
  ["Headache, unspecified", "R51.9", "27 Sep 2026", "Under review"],
];
const medicationRows = [
  ["Amlodipine", "5mg", "1 x daily", "Active"],
  ["Atorvastatin", "20mg", "1 x daily", "Active"],
  ["Metformin", "500mg", "2 x daily", "Active"],
];
const documentRows = [
  ["Blood test results.pdf", "02 Sep 2026", "Laboratory", "Available"],
  ["Referral letter.pdf", "15 Aug 2026", "Referral", "Available"],
];
const claimRows = [
  ["CLM-009821", "02 Sep 2026", "Discovery Health", "Submitted"],
  ["CLM-009412", "15 Aug 2026", "Discovery Health", "Paid"],
];
const billingRows = [
  ["Consultation", "02 Sep 2026", "R 850.00", "Paid"],
  ["Follow-up", "15 Aug 2026", "R 450.00", "Outstanding"],
];
const consentRows = [
  ["Healthcare processing", "Granted", "14 May 2026"],
  ["Medical aid claim submission", "Granted", "14 May 2026"],
  ["Share records with referral provider", "Not granted", "Not recorded"],
];

const addItemConfig: Record<
  ProfileTab,
  { title: string; button: string; fields: string[] }
> = {
  Overview: {
    title: "overview item",
    button: "+ Add overview item",
    fields: ["Label", "Value"],
  },
  "Clinical notes": {
    title: "clinical note",
    button: "+ Add clinical note",
    fields: ["Date", "Type", "Summary", "Author"],
  },
  Diagnoses: {
    title: "diagnosis",
    button: "+ Add diagnosis",
    fields: ["Diagnosis", "ICD-10", "Recorded", "Status"],
  },
  Medications: {
    title: "medication",
    button: "+ Add medication",
    fields: ["Medication", "Strength", "Directions", "Status"],
  },
  Documents: {
    title: "document",
    button: "+ Add document",
    fields: ["Document", "Date", "Category", "Status"],
  },
  Claims: {
    title: "claim",
    button: "+ Add claim",
    fields: ["Claim", "Date", "Medical aid", "Status"],
  },
  Billing: {
    title: "billing item",
    button: "+ Add billing item",
    fields: ["Service", "Date", "Amount", "Status"],
  },
  Consent: {
    title: "consent record",
    button: "+ Add consent",
    fields: ["Consent", "Status", "Last updated"],
  },
};

export default function PatientProfileScreen() {
  const { width } = useWindowDimensions();
  const isMobile = width < 760;
  const [activeTab, setActiveTab] = useState<ProfileTab>("Overview");
  const [patientProfile, setPatientProfile] = useState<PatientProfile>(
    initialPatientProfile,
  );
  const [profileDraft, setProfileDraft] = useState<PatientProfile>(
    initialPatientProfile,
  );
  const [editingProfile, setEditingProfile] = useState(false);
  const [profileData, setProfileData] = useState<Record<DataTab, string[][]>>({
    "Clinical notes": clinicalNoteRows,
    Diagnoses: diagnosisRows,
    Medications: medicationRows,
    Documents: documentRows,
    Claims: claimRows,
    Billing: billingRows,
    Consent: consentRows,
  });
  const [overviewRows, setOverviewRows] = useState<string[][]>([]);
  const [addingItemPage, setAddingItemPage] = useState(false);
  const [editingItemIndex, setEditingItemIndex] = useState<number | null>(null);
  const [draftValues, setDraftValues] = useState<string[]>([]);

  const canSaveItem =
    draftValues.length > 0 && draftValues.every((value) => value.trim());
  const canSaveProfile =
    Object.values(profileDraft).every((value) => value.trim()) &&
    /^\d+$/.test(profileDraft.age);

  function openProfileEditor() {
    setProfileDraft({ ...patientProfile });
    setEditingProfile(true);
  }

  function savePatientProfile() {
    if (!canSaveProfile) return;
    setPatientProfile({
      name: profileDraft.name.trim(),
      age: profileDraft.age.trim(),
      gender: profileDraft.gender.trim(),
      status: profileDraft.status.trim(),
      medicalAid: profileDraft.medicalAid.trim(),
      membershipNumber: profileDraft.membershipNumber.trim(),
    });
    setEditingProfile(false);
  }

  function cancelProfileEdit() {
    setProfileDraft({ ...patientProfile });
    setEditingProfile(false);
  }

  function openAddItem() {
    setEditingItemIndex(null);
    setDraftValues(addItemConfig[activeTab].fields.map(() => ""));
    setAddingItemPage(true);
  }

  function openEditBillingItem(index: number) {
    const item = profileData.Billing[index];
    if (!item) return;
    setEditingItemIndex(index);
    setDraftValues([...item]);
    setAddingItemPage(true);
  }

  function closeItemPage() {
    setAddingItemPage(false);
    setEditingItemIndex(null);
  }

  function selectTab(tab: ProfileTab) {
    if (tab === "Consent") {
      router.navigate({
        pathname: "/patients/consent-management",
        params: {
          patient: "Thandiwe S. Mokoena",
          patientId: "P-00012345",
        },
      });
      return;
    }
    if (Platform.OS !== "web") {
      setActiveTab(tab);
      return;
    }
    if (tab === "Clinical notes") {
      router.navigate("/appointments/clinical-notes");
      return;
    }
    if (tab === "Diagnoses") {
      router.navigate("/appointments/diagnoses");
      return;
    }
    if (tab === "Medications") {
      router.navigate("/appointments/medications");
      return;
    }
    if (tab === "Documents") {
      router.navigate("/patients/patient-documents");
      return;
    }
    setActiveTab(tab);
    setAddingItemPage(false);
  }

  function saveNewItem() {
    if (!canSaveItem) return;
    const item = draftValues.map((value) => value.trim());
    if (activeTab === "Overview") {
      setOverviewRows((current) => [item, ...current]);
    } else if (activeTab === "Billing" && editingItemIndex !== null) {
      setProfileData((current) => ({
        ...current,
        Billing: current.Billing.map((row, index) =>
          index === editingItemIndex ? item : row,
        ),
      }));
    } else {
      setProfileData((current) => ({
        ...current,
        [activeTab]: [item, ...current[activeTab]],
      }));
    }
    closeItemPage();
  }

  return (
    <View style={styles.page}>
      <SafeAreaView style={styles.safeArea}>
        <DashboardTopBar />
        <View style={styles.layout}>
          <DashboardSidebar active="Patients" />
          <ScrollView
            style={styles.content}
            contentContainerStyle={[
              styles.container,
              isMobile && styles.containerMobile,
            ]}
          >
            {addingItemPage ? (
              <>
                <View
                  style={[
                    styles.addPageHeader,
                    isMobile && styles.addPageHeaderMobile,
                  ]}
                >
                  <View
                    style={[
                      styles.addPageCopy,
                      isMobile && styles.addPageCopyMobile,
                    ]}
                  >
                    <Text
                      style={[styles.title, isMobile && styles.titleMobile]}
                    >
                      {editingItemIndex === null ? "Add" : "Update"}{" "}
                      {addItemConfig[activeTab].title}
                    </Text>
                    <Text style={[styles.meta, isMobile && styles.metaMobile]}>
                      Thandiwe S. Mokoena • P-00012345
                    </Text>
                  </View>
                  <Pressable
                    accessibilityRole="button"
                    onPress={closeItemPage}
                    style={[
                      styles.backButton,
                      isMobile && styles.mobileActionButton,
                    ]}
                  >
                    <Text style={styles.backButtonText}>‹ Back to profile</Text>
                  </Pressable>
                </View>
                <View
                  style={[
                    styles.addFormPanel,
                    isMobile && styles.addFormPanelMobile,
                  ]}
                >
                  {addItemConfig[activeTab].fields.map((field, index) => (
                    <View key={field} style={styles.addField}>
                      <Text
                        style={[
                          styles.addFieldLabel,
                          isMobile && styles.addFieldLabelMobile,
                        ]}
                      >
                        {field}
                      </Text>
                      <TextInput
                        accessibilityLabel={field}
                        multiline={field === "Summary" || field === "Value"}
                        onChangeText={(value) =>
                          setDraftValues((current) =>
                            current.map((entry, entryIndex) =>
                              entryIndex === index ? value : entry,
                            ),
                          )
                        }
                        placeholder={`Enter ${field.toLowerCase()}...`}
                        placeholderTextColor="#8294a8"
                        style={[
                          styles.addInput,
                          isMobile && styles.inputMobile,
                          (field === "Summary" || field === "Value") &&
                            styles.addInputMultiline,
                        ]}
                        textAlignVertical="top"
                        value={draftValues[index] ?? ""}
                      />
                    </View>
                  ))}
                  <View
                    style={[
                      styles.modalActions,
                      isMobile && styles.modalActionsMobile,
                    ]}
                  >
                    <Pressable
                      accessibilityRole="button"
                      onPress={closeItemPage}
                      style={[
                        styles.dismissButton,
                        isMobile && styles.dismissButtonMobile,
                      ]}
                    >
                      <Text style={styles.dismissButtonText}>Cancel</Text>
                    </Pressable>
                    <Pressable
                      accessibilityRole="button"
                      disabled={!canSaveItem}
                      onPress={saveNewItem}
                      style={[
                        styles.addButton,
                        isMobile && styles.addButtonMobile,
                        !canSaveItem && styles.disabledButton,
                      ]}
                    >
                      <Text
                        style={[
                          styles.addButtonText,
                          isMobile && styles.addButtonTextMobile,
                        ]}
                      >
                        {editingItemIndex === null
                          ? "Add item"
                          : "Save changes"}
                      </Text>
                    </Pressable>
                  </View>
                </View>
              </>
            ) : (
              <>
                <View
                  style={[
                    styles.profileTitleRow,
                    isMobile && styles.profileTitleRowMobile,
                  ]}
                >
                  <Text
                    style={[
                      styles.title,
                      styles.profileTitle,
                      isMobile && styles.titleMobile,
                    ]}
                  >
                    Patient Profile
                  </Text>
                  <Pressable
                    accessibilityRole="button"
                    onPress={() => router.navigate("/patients")}
                    style={[
                      styles.backButton,
                      isMobile && styles.mobileActionButton,
                    ]}
                  >
                    <Text style={styles.backButtonText}>‹ Patients</Text>
                  </Pressable>
                </View>
                <View
                  style={[
                    styles.profileHeader,
                    isMobile && styles.profileHeaderMobile,
                  ]}
                >
                  <View
                    style={[styles.initials, isMobile && styles.initialsMobile]}
                  >
                    <Text style={styles.initialsText}>
                      {patientProfile.name
                        .trim()
                        .split(/\s+/)
                        .filter(Boolean)
                        .map((part) => part[0])
                        .filter(
                          (_, index, initials) =>
                            index === 0 || index === initials.length - 1,
                        )
                        .join("")
                        .toUpperCase()}
                    </Text>
                  </View>
                  <View
                    style={[styles.identity, isMobile && styles.identityMobile]}
                  >
                    <Text
                      style={[
                        styles.patientName,
                        isMobile && styles.patientNameMobile,
                      ]}
                    >
                      {patientProfile.name}
                    </Text>
                    <Text style={[styles.meta, isMobile && styles.metaMobile]}>
                      P-00012345 • {patientProfile.age} yrs •{" "}
                      {patientProfile.gender} • {patientProfile.status}
                    </Text>
                    <Text
                      style={[
                        styles.medicalAid,
                        isMobile && styles.medicalAidMobile,
                      ]}
                    >
                      Medical aid: {patientProfile.medicalAid} •{" "}
                      {patientProfile.membershipNumber}
                    </Text>
                  </View>
                  <View
                    style={[
                      styles.headerActions,
                      isMobile && styles.headerActionsMobile,
                    ]}
                  >
                    <Text
                      style={[
                        styles.activeBadge,
                        isMobile && styles.activeBadgeMobile,
                      ]}
                    >
                      {patientProfile.status}
                    </Text>
                    <Pressable
                      accessibilityRole="button"
                      onPress={openProfileEditor}
                      style={[
                        styles.editButton,
                        isMobile && styles.editButtonMobile,
                      ]}
                    >
                      <Text
                        style={[
                          styles.editText,
                          isMobile && styles.editTextMobile,
                        ]}
                      >
                        Edit
                      </Text>
                    </Pressable>
                  </View>
                </View>
                {editingProfile && (
                  <View
                    style={[
                      styles.profileEditPanel,
                      isMobile && styles.profileEditPanelMobile,
                    ]}
                  >
                    <Text style={styles.profileEditTitle}>Update profile</Text>
                    <View
                      style={[
                        styles.profileEditFields,
                        isMobile && styles.profileEditFieldsMobile,
                      ]}
                    >
                      {patientProfileFields.map((field) => (
                        <View
                          key={field.key}
                          style={[
                            styles.profileEditField,
                            isMobile && styles.profileEditFieldMobile,
                          ]}
                        >
                          <Text
                            style={[
                              styles.addFieldLabel,
                              isMobile && styles.addFieldLabelMobile,
                            ]}
                          >
                            {field.label}
                          </Text>
                          <TextInput
                            accessibilityLabel={field.label}
                            keyboardType={field.keyboardType ?? "default"}
                            onChangeText={(value) =>
                              setProfileDraft((current) => ({
                                ...current,
                                [field.key]: value,
                              }))
                            }
                            style={[
                              styles.addInput,
                              isMobile && styles.inputMobile,
                            ]}
                            value={profileDraft[field.key]}
                          />
                        </View>
                      ))}
                    </View>
                    <View
                      style={[
                        styles.modalActions,
                        isMobile && styles.modalActionsMobile,
                      ]}
                    >
                      <Pressable
                        accessibilityRole="button"
                        onPress={cancelProfileEdit}
                        style={[
                          styles.dismissButton,
                          isMobile && styles.dismissButtonMobile,
                        ]}
                      >
                        <Text style={styles.dismissButtonText}>Cancel</Text>
                      </Pressable>
                      <Pressable
                        accessibilityRole="button"
                        disabled={!canSaveProfile}
                        onPress={savePatientProfile}
                        style={[
                          styles.addButton,
                          isMobile && styles.addButtonMobile,
                          !canSaveProfile && styles.disabledButton,
                        ]}
                      >
                        <Text style={styles.addButtonText}>Save changes</Text>
                      </Pressable>
                    </View>
                  </View>
                )}
                {isMobile ? (
                  <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    style={styles.tabsScroll}
                  >
                    <View style={[styles.tabs, styles.tabsMobile]}>
                      {tabs.map((tab) => (
                        <ProfileTabButton
                          key={tab}
                          tab={tab}
                          activeTab={activeTab}
                          isMobile={isMobile}
                          onPress={() => selectTab(tab)}
                        />
                      ))}
                    </View>
                  </ScrollView>
                ) : (
                  <View style={styles.tabs}>
                    {tabs.map((tab) => (
                      <ProfileTabButton
                        key={tab}
                        tab={tab}
                        activeTab={activeTab}
                        isMobile={false}
                        onPress={() => selectTab(tab)}
                      />
                    ))}
                  </View>
                )}
                {activeTab !== "Overview" && (
                  <View
                    style={[
                      styles.sectionToolbar,
                      activeTab === "Billing" && styles.billingSectionToolbar,
                      isMobile && styles.sectionToolbarMobile,
                      isMobile &&
                        activeTab === "Billing" &&
                        styles.billingSectionToolbarMobile,
                    ]}
                  >
                    <Text
                      style={[
                        styles.sectionHeading,
                        isMobile && styles.sectionHeadingMobile,
                      ]}
                    >
                      {activeTab}
                    </Text>
                    <Pressable
                      accessibilityRole="button"
                      onPress={openAddItem}
                      style={({ pressed }) => [
                        styles.addButton,
                        isMobile && styles.addButtonMobile,
                        pressed && styles.pressed,
                      ]}
                    >
                      <Text
                        style={[
                          styles.addButtonText,
                          isMobile && styles.addButtonTextMobile,
                        ]}
                      >
                        {addItemConfig[activeTab].button}
                      </Text>
                    </Pressable>
                  </View>
                )}
                <View
                  style={[
                    styles.grid,
                    activeTab !== "Overview" && styles.recordGrid,
                    isMobile && styles.gridMobile,
                  ]}
                >
                  {activeTab === "Overview" ? (
                    <>
                      <InfoPanel title="Patient overview" isMobile={isMobile}>
                        <InfoItem
                          label="Last visit"
                          value="02 Sep 2026 • Hypertension review"
                          isMobile={isMobile}
                        />
                        <InfoItem
                          label="Allergies"
                          value="Penicillin"
                          isMobile={isMobile}
                        />
                        <InfoItem
                          label="Chronic conditions"
                          value="Hypertension"
                          isMobile={isMobile}
                        />
                      </InfoPanel>
                      <InfoPanel title="Quick information" isMobile={isMobile}>
                        <InfoItem
                          label="Next appointment"
                          value="10 Sep 2026 • 10:30"
                          isMobile={isMobile}
                        />
                        <InfoItem
                          label="Contact"
                          value="082 123 4567 • thandiwe@gmail.com"
                          isMobile={isMobile}
                        />
                      </InfoPanel>
                      <InfoPanel
                        title="Recent clinical notes"
                        isMobile={isMobile}
                      >
                        {profileData["Clinical notes"].map(
                          ([date, type, summary]) => (
                            <Text
                              key={date}
                              style={[
                                styles.detail,
                                isMobile && styles.detailMobile,
                              ]}
                            >
                              {date} • {type} • {summary}
                            </Text>
                          ),
                        )}
                      </InfoPanel>
                      <InfoPanel
                        title="Current medications"
                        isMobile={isMobile}
                      >
                        {profileData.Medications.map(
                          ([name, strength, frequency]) => (
                            <Text
                              key={name}
                              style={[
                                styles.detail,
                                isMobile && styles.detailMobile,
                              ]}
                            >
                              {name} {strength} • {frequency}
                            </Text>
                          ),
                        )}
                      </InfoPanel>
                      {overviewRows.length > 0 && (
                        <InfoPanel
                          title="Additional information"
                          isMobile={isMobile}
                        >
                          {overviewRows.map(([label, value], index) => (
                            <InfoItem
                              key={`${label}-${index}`}
                              label={label}
                              value={value}
                              isMobile={isMobile}
                            />
                          ))}
                        </InfoPanel>
                      )}
                    </>
                  ) : activeTab === "Clinical notes" ? (
                    <ProfileTable
                      columns={["Date", "Type", "Summary", "Author"]}
                      rows={profileData["Clinical notes"]}
                      isMobile={isMobile}
                    />
                  ) : activeTab === "Diagnoses" ? (
                    <ProfileTable
                      columns={["Diagnosis", "ICD-10", "Recorded", "Status"]}
                      rows={profileData.Diagnoses}
                      isMobile={isMobile}
                    />
                  ) : activeTab === "Medications" ? (
                    <ProfileTable
                      columns={[
                        "Medication",
                        "Strength",
                        "Directions",
                        "Status",
                      ]}
                      rows={profileData.Medications}
                      isMobile={isMobile}
                    />
                  ) : activeTab === "Documents" ? (
                    <ProfileTable
                      columns={["Document", "Date", "Category", "Status"]}
                      rows={profileData.Documents}
                      isMobile={isMobile}
                    />
                  ) : activeTab === "Claims" ? (
                    <ProfileTable
                      columns={["Claim", "Date", "Medical aid", "Status"]}
                      rows={profileData.Claims}
                      isMobile={isMobile}
                    />
                  ) : activeTab === "Billing" ? (
                    <ProfileTable
                      columns={["Service", "Date", "Amount", "Status"]}
                      rows={profileData.Billing}
                      isMobile={isMobile}
                      // onEditRow={openEditBillingItem}
                    />
                  ) : (
                    <ProfileTable
                      columns={["Consent", "Status", "Last updated"]}
                      rows={profileData.Consent}
                      isMobile={isMobile}
                    />
                  )}
                </View>
              </>
            )}
          </ScrollView>
        </View>
      </SafeAreaView>
    </View>
  );
}

function InfoPanel({
  title,
  children,
  isMobile,
}: {
  title: string;
  children: React.ReactNode;
  isMobile: boolean;
}) {
  return (
    <View style={[styles.panel, isMobile && styles.panelMobile]}>
      <Text style={[styles.panelTitle, isMobile && styles.panelTitleMobile]}>
        {title}
      </Text>
      {children}
    </View>
  );
}

function ProfileTabButton({
  tab,
  activeTab,
  isMobile,
  onPress,
}: {
  tab: ProfileTab;
  activeTab: ProfileTab;
  isMobile: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: activeTab === tab }}
      onPress={onPress}
      style={[
        styles.tab,
        isMobile && styles.tabMobile,
        activeTab === tab && styles.tabActive,
      ]}
    >
      <Text
        style={[
          styles.tabText,
          isMobile && styles.tabTextMobile,
          activeTab === tab && styles.tabTextActive,
        ]}
      >
        {tab}
      </Text>
    </Pressable>
  );
}

function InfoItem({
  label,
  value,
  isMobile,
}: {
  label: string;
  value: string;
  isMobile: boolean;
}) {
  return (
    <View style={[styles.infoItem, isMobile && styles.infoItemMobile]}>
      <Text style={[styles.label, isMobile && styles.labelMobile]}>
        {label}
      </Text>
      <Text style={[styles.value, isMobile && styles.valueMobile]}>
        {value}
      </Text>
    </View>
  );
}

function ProfileTable({
  columns,
  rows,
  isMobile,
  onEditRow,
}: {
  columns: string[];
  rows: string[][];
  isMobile: boolean;
  onEditRow?: (index: number) => void;
}) {
  const table = (
    <View style={[styles.table, isMobile && styles.tableMobile]}>
      <View style={[styles.tableHeader, isMobile && styles.tableHeaderMobile]}>
        {[...columns, ...(onEditRow ? ["Actions"] : [])].map(
          (column, index) => (
            <Text
              key={column}
              style={[
                styles.tableCell,
                styles.tableHeaderText,
                isMobile && styles.tableCellMobile,
                isMobile && styles.tableHeaderTextMobile,
                onEditRow && index === columns.length && styles.tableActionCell,
              ]}
            >
              {column}
            </Text>
          ),
        )}
      </View>
      {rows.map((row, rowIndex) => (
        <View
          key={`${row.join("-")}-${rowIndex}`}
          style={[
            styles.tableRow,
            isMobile && styles.tableRowMobile,
            isMobile && onEditRow && styles.tableRowActionMobile,
          ]}
        >
          {row.map((value, index) => (
            <Text
              key={`${index}-${value}`}
              numberOfLines={2}
              style={[styles.tableCell, isMobile && styles.tableCellMobile]}
            >
              {value}
            </Text>
          ))}
          {onEditRow && (
            <View style={[styles.tableCell, styles.tableActionCell]}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={`Update billing item: ${row[0]}`}
                onPress={() => onEditRow(rowIndex)}
                style={({ pressed }) => [
                  styles.addButton,
                  styles.rowActionButton,
                  isMobile && styles.rowActionButtonMobile,
                  pressed && styles.pressed,
                ]}
              >
                <Text
                  style={[
                    styles.addButtonText,
                    isMobile && styles.addButtonTextMobile,
                  ]}
                >
                  Edit
                </Text>
              </Pressable>
            </View>
          )}
        </View>
      ))}
    </View>
  );

  return (
    <View style={[styles.tablePanel, isMobile && styles.tablePanelMobile]}>
      {table}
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
    padding: 26,
  },
  containerMobile: { padding: 16 },
  title: {
    color: "#193553",
    fontSize: 24,
    fontWeight: "800",
    marginBottom: 24,
  },
  profileTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    marginBottom: 20,
  },
  profileTitleRowMobile: { alignItems: "center", marginBottom: 14 },
  profileTitle: { marginBottom: 0 },
  profileHeader: {
    minHeight: 100,
    backgroundColor: "#ffffff",
    borderColor: "#dce5ee",
    borderWidth: 1,
    borderRadius: 9,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
  },
  profileHeaderMobile: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "flex-start",
    padding: 16,
  },
  profileEditPanel: {
    marginTop: 12,
    padding: 18,
    borderWidth: 1,
    borderColor: "#dce5ee",
    borderRadius: 9,
    backgroundColor: "#ffffff",
  },
  profileEditPanelMobile: { padding: 16 },
  profileEditTitle: {
    color: "#193553",
    fontSize: 16,
    fontWeight: "800",
    marginBottom: 4,
  },
  profileEditFields: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  profileEditFieldsMobile: { flexDirection: "column" },
  profileEditField: { width: "48%", marginTop: 10 },
  profileEditFieldMobile: { width: "100%" },
  initials: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#e8f2ff",
    alignItems: "center",
    justifyContent: "center",
  },
  initialsMobile: {
    width: 52,
    height: 52,
    borderRadius: 26,
  },
  initialsText: { color: "#0a55b2", fontSize: 14, fontWeight: "800" },
  identity: { flex: 1, marginLeft: 16 },
  identityMobile: { minWidth: 0, marginLeft: 12, flex: 1 },
  patientName: { color: "#29435f", fontSize: 14, fontWeight: "800" },
  patientNameMobile: { fontSize: 16 },
  meta: { color: "#8294a8", fontSize: 9, marginTop: 6 },
  metaMobile: { fontSize: 12, lineHeight: 18 },
  medicalAid: { color: "#8294a8", fontSize: 9, marginTop: 18 },
  medicalAidMobile: { marginTop: 8, lineHeight: 18 },
  headerActions: { alignItems: "flex-end", gap: 10 },
  headerActionsMobile: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 14,
  },
  activeBadge: {
    color: "#6e9b8d",
    backgroundColor: "#e8f5f1",
    borderRadius: 6,
    paddingHorizontal: 18,
    paddingVertical: 7,
    fontSize: 8,
  },
  activeBadgeMobile: { fontSize: 12 },
  editButton: {
    borderColor: "#0a55b2",
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 28,
    paddingVertical: 8,
  },
  editButtonMobile: { minHeight: 44, paddingHorizontal: 24 },
  editText: { color: "#0a55b2", fontSize: 9, fontWeight: "700" },
  editTextMobile: { fontSize: 12 },
  tabsScroll: { width: "100%", flexGrow: 0, marginTop: 14 },
  tabs: {
    minHeight: 38,
    backgroundColor: "#ffffff",
    borderColor: "#dce5ee",
    borderWidth: 1,
    borderRadius: 7,
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    flexWrap: "wrap",
  },
  tabsMobile: {
    minWidth: 720,
    flexWrap: "nowrap",
    justifyContent: "flex-start",
  },
  tab: {
    minHeight: 38,
    flexGrow: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 8,
    paddingVertical: 10,
  },
  tabMobile: {
    minWidth: 90,
    minHeight: 44,
    flexGrow: 0,
    paddingHorizontal: 8,
  },
  tabActive: {
    backgroundColor: "#eef5fb",
    borderBottomColor: "#0a55b2",
    borderBottomWidth: 2,
  },
  tabText: { color: "#29435f", fontSize: 9, fontWeight: "700" },
  tabTextMobile: { fontSize: 12 },
  tabTextActive: { color: "#0a55b2", fontWeight: "800" },
  sectionToolbar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    marginTop: 18,
  },
  sectionToolbarMobile: {
    flexWrap: "wrap",
    gap: 10,
    marginTop: 16,
  },
  billingSectionToolbar: { marginTop: 14 },
  billingSectionToolbarMobile: { marginTop: 12 },
  sectionHeading: { color: "#29435f", fontSize: 14, fontWeight: "800" },
  sectionHeadingMobile: { fontSize: 16 },
  addButtonMobile: {
    width: "100%",
    minHeight: 44,
    borderRadius: 7,
    paddingHorizontal: 16,
  },
  rowActionButtonMobile: {
    width: "100%",
    minHeight: 44,
    borderRadius: 7,
    paddingHorizontal: 6,
  },
  mobileActionButton: { minHeight: 44, paddingHorizontal: 12 },
  addPageHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    marginBottom: 20,
  },
  addPageHeaderMobile: { flexWrap: "wrap", rowGap: 10, marginBottom: 16 },
  addPageCopy: { flex: 1, minWidth: 0 },
  addPageCopyMobile: { width: "100%", flexBasis: "100%" },
  backButton: { minHeight: 36, justifyContent: "center", paddingHorizontal: 8 },
  backButtonText: { color: "#0a55b2", fontSize: 10, fontWeight: "700" },
  titleMobile: { fontSize: 22 },
  addButton: {
    minHeight: 36,
    borderRadius: 6,
    backgroundColor: "#0a55b2",
    paddingHorizontal: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  addButtonText: { color: "#ffffff", fontSize: 10, fontWeight: "700" },
  addButtonTextMobile: { fontSize: 10 },
  rowActionButton: { minHeight: 30, paddingHorizontal: 8 },
  pressed: { opacity: 0.8 },
  grid: {
    width: "100%",
    minWidth: 0,
    alignSelf: "stretch",
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 18,
    marginTop: 18,
  },
  recordGrid: {
    flexDirection: "column",
    flexWrap: "nowrap",
    alignContent: "stretch",
  },
  gridMobile: { flexDirection: "column", gap: 12 },
  panel: {
    flexGrow: 1,
    flexBasis: "46%",
    minWidth: 0,
    minHeight: 170,
    backgroundColor: "#ffffff",
    borderColor: "#dce5ee",
    borderWidth: 1,
    borderRadius: 9,
    padding: 16,
  },
  panelMobile: {
    width: "100%",
    flexBasis: "auto",
    flexGrow: 0,
    minHeight: 0,
    padding: 18,
  },
  tablePanel: {
    width: "100%",
    minWidth: 0,
    alignSelf: "stretch",
    backgroundColor: "#ffffff",
    borderColor: "#dce5ee",
    borderWidth: 1,
    borderRadius: 8,
    overflow: "hidden",
  },
  tablePanelMobile: {
    minHeight: 430,
    padding: 14,
    borderRadius: 9,
  },
  table: { width: "100%", minWidth: 0, alignSelf: "stretch" },
  tableMobile: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#dce5ee",
    borderRadius: 6,
    overflow: "hidden",
  },
  tableHeader: {
    minHeight: 36,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f1f6fa",
    borderBottomColor: "#dce5ee",
    borderBottomWidth: 1,
  },
  tableHeaderMobile: { minHeight: 32 },
  tableHeaderText: { color: "#8294a8", fontWeight: "700" },
  tableHeaderTextMobile: { fontSize: 8 },
  tableRow: {
    minHeight: 42,
    flexDirection: "row",
    alignItems: "center",
    borderBottomColor: "#e8eef4",
    borderBottomWidth: 1,
  },
  tableRowMobile: { minHeight: 32 },
  tableRowActionMobile: { minHeight: 44 },
  tableCell: {
    flex: 1,
    minWidth: 0,
    color: "#29435f",
    fontSize: 10,
    paddingHorizontal: 12,
    paddingVertical: 9,
  },
  tableCellMobile: {
    flexShrink: 1,
    paddingHorizontal: 9,
    fontSize: 10,
  },
  tableActionCell: { flex: 0, width: 72, paddingHorizontal: 6 },
  addFormPanel: {
    minHeight: 420,
    backgroundColor: "#ffffff",
    borderColor: "#dce5ee",
    borderWidth: 1,
    borderRadius: 9,
    padding: 20,
  },
  addFormPanelMobile: { minHeight: 0, padding: 16 },
  modalBackdrop: {
    flex: 1,
    padding: 16,
    backgroundColor: "rgba(17, 37, 58, 0.38)",
    justifyContent: "center",
    alignItems: "center",
  },
  addModal: {
    width: "100%",
    maxWidth: 520,
    maxHeight: "92%",
    backgroundColor: "#ffffff",
    borderRadius: 9,
    padding: 22,
  },
  modalHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  modalTitle: { color: "#193553", fontSize: 18, fontWeight: "800" },
  closeText: { color: "#8294a8", fontSize: 26, lineHeight: 28 },
  addField: { marginTop: 10 },
  addFieldLabel: {
    color: "#29435f",
    fontSize: 10,
    fontWeight: "700",
    marginBottom: 6,
  },
  addFieldLabelMobile: { fontSize: 12 },
  addInput: {
    minHeight: 38,
    borderWidth: 1,
    borderColor: "#dce5ee",
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 8,
    color: "#29435f",
    fontSize: 11,
  },
  inputMobile: { minHeight: 44, fontSize: 14 },
  addInputMultiline: { minHeight: 64 },
  disabledButton: { opacity: 0.45 },
  modalActions: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    gap: 10,
    marginTop: 20,
  },
  modalActionsMobile: {
    flexDirection: "column-reverse",
    alignItems: "stretch",
    gap: 8,
  },
  dismissButton: {
    minHeight: 36,
    justifyContent: "center",
    paddingHorizontal: 10,
  },
  dismissButtonMobile: { minHeight: 44, alignItems: "center" },
  dismissButtonText: { color: "#526b83", fontSize: 10, fontWeight: "700" },
  panelTitle: {
    color: "#29435f",
    fontSize: FontSizes.section,
    fontWeight: "800",
    marginBottom: 8,
  },
  panelTitleMobile: { fontSize: 16 },
  infoItem: { marginBottom: 18 },
  infoItemMobile: { marginBottom: 14 },
  label: { color: "#8294a8", fontSize: 9, marginBottom: 6 },
  labelMobile: { fontSize: 11 },
  value: { color: "#29435f", fontSize: 10 },
  valueMobile: { fontSize: 14, lineHeight: 21 },
  detail: { color: "#29435f", fontSize: 10, marginBottom: 12 },
  detailMobile: { fontSize: 13, marginBottom: 12 },
});
