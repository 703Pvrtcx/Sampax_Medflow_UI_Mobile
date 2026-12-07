import { useState } from "react";
import { router } from "expo-router";
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { DashboardSection } from "@/components/dashboard-section";

type IntegrationStatus = "Connected" | "Not connected";
type Integration = {
  id: number;
  name: string;
  purpose: string;
  status: IntegrationStatus;
};

const initialIntegrations: Integration[] = [
  { id: 1, name: "Microsoft Entra ID", purpose: "Identity", status: "Connected" },
  { id: 2, name: "Email / SMTP", purpose: "Notifications", status: "Connected" },
  {
    id: 3,
    name: "Medical aid verification",
    purpose: "Claims",
    status: "Connected",
  },
  {
    id: 4,
    name: "SMS provider",
    purpose: "Notifications",
    status: "Not connected",
  },
];
const columns = ["Integration", "Purpose", "Status", "Health", "Actions"];
const columnWidths = [23, 22, 22, 17, 16];

export default function IntegrationsScreen() {
  const [integrations, setIntegrations] = useState(initialIntegrations);
  const [notice, setNotice] = useState("");
  const [editing, setEditing] = useState<Integration | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [confirmingDelete, setConfirmingDelete] =
    useState<Integration | null>(null);
  const [name, setName] = useState("");
  const [purpose, setPurpose] = useState("");
  const [status, setStatus] = useState<IntegrationStatus>("Not connected");
  const [error, setError] = useState("");

  function openCreate() {
    setName("");
    setPurpose("");
    setStatus("Not connected");
    setError("");
    setEditing(null);
    setIsCreating(true);
  }

  function openEdit(integration: Integration) {
    setName(integration.name);
    setPurpose(integration.purpose);
    setStatus(integration.status);
    setError("");
    setEditing(integration);
    setIsCreating(true);
  }

  function closeEditor() {
    setIsCreating(false);
    setEditing(null);
    setError("");
  }

  function saveIntegration() {
    const cleanName = name.trim();
    const cleanPurpose = purpose.trim();
    if (!cleanName || !cleanPurpose) {
      setError("Enter an integration name and purpose.");
      return;
    }

    if (editing) {
      setIntegrations((current) =>
        current.map((item) =>
          item.id === editing.id
            ? { ...item, name: cleanName, purpose: cleanPurpose, status }
            : item,
        ),
      );
      setNotice(`${cleanName} updated.`);
    } else {
      setIntegrations((current) => [
        ...current,
        { id: Date.now(), name: cleanName, purpose: cleanPurpose, status },
      ]);
      setNotice(`${cleanName} added.`);
    }
    closeEditor();
  }

  function deleteIntegration() {
    if (!confirmingDelete) return;
    setIntegrations((current) =>
      current.filter((item) => item.id !== confirmingDelete.id),
    );
    setNotice(`${confirmingDelete.name} deleted.`);
    setConfirmingDelete(null);
  }

  return (
    <DashboardSection
      active="Settings"
      title="Integrations & API"
      headerAction={
        <View style={styles.headerActions}>
          <Pressable
            accessibilityRole="button"
            onPress={() => router.navigate("/settings")}
            style={styles.backButton}
          >
            <Text style={styles.backButtonText}>‹ Back to Settings</Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            onPress={openCreate}
            style={styles.addButton}
          >
            <Text style={styles.addButtonText}>+ Add integration</Text>
          </Pressable>
        </View>
      }
    >
      <View style={styles.panel}>
        <Text style={styles.panelTitle}>Connected services</Text>
        <ScrollView
          horizontal
          contentContainerStyle={styles.tableScrollContent}
          showsHorizontalScrollIndicator
        >
          <View style={styles.table}>
            <View style={[styles.row, styles.headerRow]}>
              {columns.map((column, index) => (
                <Text
                  key={column}
                  style={[
                    styles.cell,
                    styles.headerCell,
                    { width: `${columnWidths[index]}%` },
                  ]}
                >
                  {column}
                </Text>
              ))}
            </View>
            {integrations.map((integration) => (
              <View key={integration.id} style={styles.row}>
                <Text style={[styles.cell, { width: `${columnWidths[0]}%` }]}>
                  {integration.name}
                </Text>
                <Text style={[styles.cell, { width: `${columnWidths[1]}%` }]}>
                  {integration.purpose}
                </Text>
                <Text
                  style={[
                    styles.cell,
                    { width: `${columnWidths[2]}%` },
                    integration.status === "Connected"
                      ? styles.connected
                      : styles.notConnected,
                  ]}
                >
                  {integration.status}
                </Text>
                <Text style={[styles.cell, { width: `${columnWidths[3]}%` }]}>
                  {integration.status === "Connected" ? "Healthy" : "—"}
                </Text>
                <View style={[styles.rowActions, { width: `${columnWidths[4]}%` }]}>
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={`Edit ${integration.name}`}
                    onPress={() => openEdit(integration)}
                    hitSlop={6}
                  >
                    <Text style={styles.actionText}>Edit</Text>
                  </Pressable>
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={`Delete ${integration.name}`}
                    onPress={() => setConfirmingDelete(integration)}
                    hitSlop={6}
                  >
                    <Text style={styles.deleteText}>Delete</Text>
                  </Pressable>
                </View>
              </View>
            ))}
          </View>
        </ScrollView>
        {notice ? (
          <Text accessibilityLiveRegion="polite" style={styles.notice}>
            {notice}
          </Text>
        ) : null}
      </View>
      <Modal
        animationType="fade"
        onRequestClose={closeEditor}
        transparent
        visible={isCreating}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modal}>
            <Text style={styles.modalTitle}>
              {editing ? "Edit integration" : "Add integration"}
            </Text>
            <Text style={styles.fieldLabel}>Integration</Text>
            <TextInput
              accessibilityLabel="Integration name"
              onChangeText={(value) => {
                setName(value);
                setError("");
              }}
              placeholder="e.g. SMS provider"
              placeholderTextColor="#8294a8"
              style={styles.input}
              value={name}
            />
            <Text style={styles.fieldLabel}>Purpose</Text>
            <TextInput
              accessibilityLabel="Integration purpose"
              onChangeText={(value) => {
                setPurpose(value);
                setError("");
              }}
              placeholder="e.g. Notifications"
              placeholderTextColor="#8294a8"
              style={styles.input}
              value={purpose}
            />
            <Text style={styles.fieldLabel}>Status</Text>
            <View style={styles.statusOptions}>
              {(["Connected", "Not connected"] as const).map((option) => (
                <Pressable
                  key={option}
                  accessibilityRole="button"
                  accessibilityState={{ selected: status === option }}
                  onPress={() => setStatus(option)}
                  style={[
                    styles.statusOption,
                    status === option && styles.statusOptionSelected,
                  ]}
                >
                  <Text
                    style={[
                      styles.statusOptionText,
                      status === option && styles.statusOptionTextSelected,
                    ]}
                  >
                    {option}
                  </Text>
                </Pressable>
              ))}
            </View>
            {error ? <Text style={styles.error}>{error}</Text> : null}
            <View style={styles.modalActions}>
              {editing ? (
                <Pressable
                  accessibilityRole="button"
                  onPress={() => {
                    setIsCreating(false);
                    setConfirmingDelete(editing);
                  }}
                  style={styles.deleteButton}
                >
                  <Text style={styles.deleteButtonText}>Delete</Text>
                </Pressable>
              ) : null}
              <Pressable
                accessibilityRole="button"
                onPress={closeEditor}
                style={styles.cancelButton}
              >
                <Text style={styles.cancelText}>Cancel</Text>
              </Pressable>
              <Pressable
                accessibilityRole="button"
                onPress={saveIntegration}
                style={styles.saveButton}
              >
                <Text style={styles.saveButtonText}>
                  {editing ? "Save changes" : "Add integration"}
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
      <Modal
        animationType="fade"
        onRequestClose={() => setConfirmingDelete(null)}
        transparent
        visible={confirmingDelete !== null}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.confirmModal}>
            <Text style={styles.modalTitle}>Delete integration?</Text>
            <Text style={styles.confirmText}>
              {`Remove ${confirmingDelete?.name ?? "this integration"} from connected services?`}
            </Text>
            <View style={styles.modalActions}>
              <Pressable
                accessibilityRole="button"
                onPress={() => setConfirmingDelete(null)}
                style={styles.cancelButton}
              >
                <Text style={styles.cancelText}>Cancel</Text>
              </Pressable>
              <Pressable
                accessibilityRole="button"
                onPress={deleteIntegration}
                style={styles.deleteButton}
              >
                <Text style={styles.deleteButtonText}>Delete</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </DashboardSection>
  );
}

const styles = StyleSheet.create({
  headerActions: { flexDirection: "row", alignItems: "center", gap: 8 },
  backButton: {
    minHeight: 36,
    justifyContent: "center",
    paddingHorizontal: 8,
  },
  backButtonText: { color: "#0a55b2", fontSize: 10, fontWeight: "700" },
  addButton: {
    minHeight: 38,
    justifyContent: "center",
    paddingHorizontal: 16,
    borderRadius: 7,
    backgroundColor: "#0a55b2",
  },
  addButtonText: { color: "#ffffff", fontSize: 10, fontWeight: "700" },
  panel: {
    minHeight: 430,
    padding: 14,
    marginTop: 24,
    borderWidth: 1,
    borderColor: "#dce5ee",
    borderRadius: 9,
    backgroundColor: "#ffffff",
  },
  panelTitle: { color: "#29435f", fontSize: 11, fontWeight: "800" },
  table: {
    width: "100%",
    minWidth: 680,
    flexGrow: 1,
    marginTop: 8,
    overflow: "hidden",
    borderRadius: 6,
  },
  tableScrollContent: { flexGrow: 1, width: "100%" },
  row: {
    minHeight: 32,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#e5ebf2",
  },
  headerRow: { minHeight: 34, backgroundColor: "#f0f5fa" },
  cell: { color: "#29435f", fontSize: 10 },
  headerCell: { color: "#8294a8", fontSize: 9, fontWeight: "700" },
  connected: { color: "#32754b" },
  notConnected: { color: "#8294a8" },
  rowActions: { flexDirection: "row", alignItems: "center", gap: 8 },
  actionText: { color: "#0a55b2", fontSize: 9, fontWeight: "700" },
  deleteText: { color: "#a43d35", fontSize: 9, fontWeight: "700" },
  notice: { marginTop: 14, color: "#526a83", fontSize: 10 },
  modalBackdrop: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
    backgroundColor: "rgba(17, 37, 58, 0.42)",
  },
  modal: {
    width: "100%",
    maxWidth: 460,
    padding: 22,
    borderRadius: 9,
    backgroundColor: "#ffffff",
  },
  confirmModal: {
    width: "100%",
    maxWidth: 380,
    padding: 22,
    borderRadius: 9,
    backgroundColor: "#ffffff",
  },
  modalTitle: {
    marginBottom: 16,
    color: "#193553",
    fontSize: 18,
    fontWeight: "800",
  },
  fieldLabel: { marginBottom: 6, color: "#526a83", fontSize: 10, fontWeight: "700" },
  input: {
    minHeight: 40,
    marginBottom: 14,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: "#dce5ee",
    borderRadius: 6,
    color: "#29435f",
    fontSize: 11,
  },
  statusOptions: { flexDirection: "row", gap: 8, marginBottom: 8 },
  statusOption: {
    minHeight: 34,
    justifyContent: "center",
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: "#dce5ee",
    borderRadius: 6,
  },
  statusOptionSelected: { borderColor: "#0a55b2", backgroundColor: "#eef5fb" },
  statusOptionText: { color: "#526a83", fontSize: 10 },
  statusOptionTextSelected: { color: "#0a55b2", fontWeight: "700" },
  error: { marginTop: 4, color: "#a43d35", fontSize: 10 },
  confirmText: { color: "#526a83", fontSize: 11, lineHeight: 17 },
  modalActions: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 18,
  },
  cancelButton: {
    minHeight: 36,
    justifyContent: "center",
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: "#dce5ee",
    borderRadius: 6,
  },
  cancelText: { color: "#526a83", fontSize: 10, fontWeight: "700" },
  saveButton: {
    minHeight: 36,
    justifyContent: "center",
    paddingHorizontal: 14,
    borderRadius: 6,
    backgroundColor: "#0a55b2",
  },
  saveButtonText: { color: "#ffffff", fontSize: 10, fontWeight: "700" },
  deleteButton: {
    minHeight: 36,
    justifyContent: "center",
    paddingHorizontal: 12,
    borderRadius: 6,
    backgroundColor: "#a43d35",
  },
  deleteButtonText: { color: "#ffffff", fontSize: 10, fontWeight: "700" },
});
