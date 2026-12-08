import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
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

type RecordEntry = { id: number; values: string[] };

export function PatientProfileRecords({
  title,
  addLabel,
  itemLabel,
  columns,
  initialRows,
}: {
  title: string;
  addLabel: string;
  itemLabel: string;
  columns: string[];
  initialRows: string[][];
}) {
  const { width } = useWindowDimensions();
  const isMobile = width < 760;
  const [records, setRecords] = useState<RecordEntry[]>(() =>
    initialRows.map((values, index) => ({ id: index + 1, values })),
  );
  const [adding, setAdding] = useState(false);
  const [values, setValues] = useState(() => columns.map(() => ""));
  const canSave = values.every((value) => value.trim().length > 0);

  useEffect(() => {
    setRecords(
      initialRows.map((recordValues, index) => ({
        id: index + 1,
        values: recordValues,
      })),
    );
    setValues(columns.map(() => ""));
    setAdding(false);
  }, [columns, initialRows, title]);

  function beginAdd() {
    setValues(columns.map(() => ""));
    setAdding(true);
  }

  function saveRecord() {
    if (!canSave) return;
    setRecords((current) => [
      { id: Date.now(), values: values.map((value) => value.trim()) },
      ...current,
    ]);
    setAdding(false);
  }

  function cancelAdd() {
    setValues(columns.map(() => ""));
    setAdding(false);
  }

  function navigateBack() {
    router.navigate("/patients/patient-profile");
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
            <View
              style={[styles.pageHeader, isMobile && styles.pageHeaderMobile]}
            >
              <View
                style={[styles.headerCopy, isMobile && styles.headerCopyMobile]}
              >
                <Text style={[styles.title, isMobile && styles.titleMobile]}>
                  {adding ? `New ${itemLabel}` : title}
                </Text>
              </View>
              {adding ? (
                <Pressable
                  accessibilityRole="button"
                  onPress={cancelAdd}
                  style={[styles.backButton, isMobile && styles.mobileButton]}
                >
                  <Text style={styles.backButtonText}>‹ Back to {title}</Text>
                </Pressable>
              ) : (
                <View
                  style={[
                    styles.headerActions,
                    isMobile && styles.headerActionsMobile,
                  ]}
                >
                  <Pressable
                    accessibilityRole="button"
                    onPress={navigateBack}
                    style={[styles.backButton, isMobile && styles.mobileButton]}
                  >
                    <Text style={styles.backButtonText}>‹ Patient Profile</Text>
                  </Pressable>
                  <Pressable
                    accessibilityRole="button"
                    onPress={beginAdd}
                    style={({ pressed }) => [
                      styles.primaryButton,
                      isMobile && styles.mobilePrimaryButton,
                      pressed && styles.pressed,
                    ]}
                  >
                    <Text
                      style={[
                        styles.primaryButtonText,
                        isMobile && styles.mobilePrimaryButtonText,
                      ]}
                    >
                      + {addLabel}
                    </Text>
                  </Pressable>
                </View>
              )}
            </View>

            {adding ? (
              <View
                style={[styles.formPanel, isMobile && styles.formPanelMobile]}
              >
                {columns.map((column, index) => (
                  <View key={column} style={styles.formField}>
                    <Text style={styles.fieldLabel}>{column}</Text>
                    <TextInput
                      accessibilityLabel={column}
                      multiline={column === "Summary"}
                      onChangeText={(value) =>
                        setValues((current) =>
                          current.map((entry, entryIndex) =>
                            entryIndex === index ? value : entry,
                          ),
                        )
                      }
                      placeholder={`Enter ${column.toLowerCase()}...`}
                      placeholderTextColor="#8294a8"
                      style={[
                        styles.input,
                        isMobile && styles.inputMobile,
                        column === "Summary" && styles.multilineInput,
                      ]}
                      textAlignVertical="top"
                      value={values[index] ?? ""}
                    />
                  </View>
                ))}
                <View
                  style={[
                    styles.formActions,
                    isMobile && styles.formActionsMobile,
                  ]}
                >
                  <Pressable
                    onPress={cancelAdd}
                    style={[styles.cancelButton, isMobile && styles.mobileButton]}
                  >
                    <Text style={styles.cancelButtonText}>Cancel</Text>
                  </Pressable>
                  <Pressable
                    accessibilityRole="button"
                    disabled={!canSave}
                    onPress={saveRecord}
                    style={[
                      styles.primaryButton,
                      isMobile && styles.mobilePrimaryButton,
                      !canSave && styles.disabledButton,
                    ]}
                  >
                    <Text
                      style={[
                        styles.primaryButtonText,
                        isMobile && styles.mobilePrimaryButtonText,
                      ]}
                    >
                      Add {itemLabel}
                    </Text>
                  </Pressable>
                </View>
              </View>
            ) : (
              <View
                style={[styles.listPanel, isMobile && styles.listPanelMobile]}
              >
                <RecordsTable
                  columns={columns}
                  records={records}
                  mobile={isMobile}
                />
              </View>
            )}
          </ScrollView>
        </View>
      </SafeAreaView>
    </View>
  );
}

function RecordsTable({
  columns,
  records,
  mobile = false,
}: {
  columns: string[];
  records: RecordEntry[];
  mobile?: boolean;
}) {
  return (
    <View style={[styles.table, mobile && styles.tableMobile]}>
      <View style={[styles.tableHeader, mobile && styles.tableHeaderMobile]}>
        {columns.map((column) => (
          <Text
            key={column}
            style={[
              styles.cell,
              styles.headerText,
              mobile && styles.cellMobile,
              mobile && styles.headerTextMobile,
            ]}
          >
            {column}
          </Text>
        ))}
      </View>
      {records.map((record) => (
        <View
          key={record.id}
          style={[styles.tableRow, mobile && styles.tableRowMobile]}
        >
          {record.values.map((value, index) => (
            <Text
              key={`${record.id}-${index}`}
              numberOfLines={2}
              style={[styles.cell, mobile && styles.cellMobile]}
            >
              {value}
            </Text>
          ))}
        </View>
      ))}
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
  containerMobile: { padding: 16, paddingBottom: 28 },
  pageHeader: {
    minHeight: 32,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    marginBottom: 26,
  },
  pageHeaderMobile: { flexWrap: "wrap", rowGap: 8, marginBottom: 18 },
  headerCopy: { flex: 1, minWidth: 0 },
  headerCopyMobile: { width: "100%", flexBasis: "100%" },
  headerActions: { flexDirection: "row", alignItems: "center", gap: 8 },
  headerActionsMobile: {
    width: "100%",
    justifyContent: "space-between",
    gap: 8,
  },
  title: { color: "#193553", fontSize: 24, fontWeight: "800" },
  titleMobile: { fontSize: 22 },
  primaryButton: {
    minHeight: 40,
    borderRadius: 7,
    backgroundColor: "#0a55b2",
    paddingHorizontal: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  mobilePrimaryButton: {
    minHeight: 44,
    flex: 1,
    borderRadius: 7,
    paddingHorizontal: 16,
  },
  primaryButtonText: { color: "#ffffff", fontSize: 11, fontWeight: "700" },
  mobilePrimaryButtonText: { fontSize: 10 },
  backButton: { minHeight: 36, justifyContent: "center", paddingHorizontal: 8 },
  mobileButton: { minHeight: 44, paddingHorizontal: 8 },
  backButtonText: { color: "#0a55b2", fontSize: 10, fontWeight: "700" },
  pressed: { opacity: 0.8 },
  listPanel: {
    flex: 1,
    minHeight: 526,
    backgroundColor: "#ffffff",
    borderColor: "#dce5ee",
    borderWidth: 1,
    borderRadius: 9,
    padding: 14,
  },
  listPanelMobile: { minHeight: 430, padding: 14 },
  table: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#dce5ee",
    borderRadius: 6,
    overflow: "hidden",
  },
  tableMobile: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#dce5ee",
    borderRadius: 6,
    overflow: "hidden",
  },
  tableHeader: {
    minHeight: 32,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f1f6fa",
    borderBottomWidth: 1,
    borderBottomColor: "#dce5ee",
  },
  tableHeaderMobile: { minHeight: 32 },
  tableRow: {
    minHeight: 31,
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#e8eef4",
  },
  tableRowMobile: { minHeight: 32 },
  cell: {
    flex: 1,
    minWidth: 0,
    paddingHorizontal: 9,
    color: "#29435f",
    fontSize: 10,
  },
  cellMobile: { flexShrink: 1, paddingHorizontal: 9, fontSize: 10 },
  headerText: { color: "#8294a8", fontSize: 9, fontWeight: "700" },
  headerTextMobile: { fontSize: 8 },
  formPanel: {
    minHeight: 420,
    backgroundColor: "#ffffff",
    borderColor: "#dce5ee",
    borderWidth: 1,
    borderRadius: 9,
    padding: 20,
  },
  formPanelMobile: { minHeight: 0, padding: 18 },
  formField: { marginBottom: 14 },
  fieldLabel: {
    color: "#8294a8",
    fontSize: 10,
    marginBottom: 6,
  },
  input: {
    minHeight: 40,
    borderWidth: 1,
    borderColor: "#dce5ee",
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 8,
    color: "#29435f",
    fontSize: 11,
  },
  inputMobile: { minHeight: 48, fontSize: 16 },
  multilineInput: { minHeight: 90 },
  formActions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
    gap: 10,
    marginTop: 12,
  },
  formActionsMobile: { justifyContent: "space-between", gap: 12 },
  cancelButton: {
    minHeight: 40,
    justifyContent: "center",
    paddingHorizontal: 10,
  },
  cancelButtonText: { color: "#526b83", fontSize: 10, fontWeight: "700" },
  disabledButton: { opacity: 0.45 },
});
