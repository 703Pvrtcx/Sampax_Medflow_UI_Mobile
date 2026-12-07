import { useState } from "react";
import {
    Modal,
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View
} from "react-native";

import { DashboardSection } from "@/components/dashboard-section";

type DocumentRecord = {
  id: number;
  name: string;
  patient: string;
  category: string;
  updated: string;
};

const categories = ["All", "Clinical", "Claims", "Referrals"];
const initialDocuments: DocumentRecord[] = [
  {
    id: 1,
    name: "Consultation notes - 26 Sep",
    patient: "Thandiwe Mokoena",
    category: "Clinical",
    updated: "Today",
  },
  {
    id: 2,
    name: "Pathology results",
    patient: "Lerato Dlamini",
    category: "Clinical",
    updated: "Yesterday",
  },
  {
    id: 3,
    name: "Claim CLM-000251",
    patient: "Patric Ndlovu",
    category: "Claims",
    updated: "24 Sep 2026",
  },
  {
    id: 4,
    name: "Specialist referral",
    patient: "Sipho Khumalo",
    category: "Referrals",
    updated: "23 Sep 2026",
  },
];

export default function DocumentsScreen() {
  const [documents, setDocuments] = useState(initialDocuments);
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [isAdding, setIsAdding] = useState(false);
  const [name, setName] = useState("");
  const [patient, setPatient] = useState("");
  const [error, setError] = useState("");
  const filteredDocuments = documents.filter((document) => {
    const matchesCategory =
      category === "All" || document.category === category;
    const searchText = `${document.name} ${document.patient}`.toLowerCase();
    return matchesCategory && searchText.includes(search.trim().toLowerCase());
  });

  function addDocument() {
    if (!name.trim()) {
      setError("Enter a document name.");
      return;
    }
    setDocuments((current) => [
      {
        id: Date.now(),
        name: name.trim(),
        patient: patient.trim() || "Not linked",
        category: "Clinical",
        updated: "Today",
      },
      ...current,
    ]);
    setName("");
    setPatient("");
    setError("");
    setIsAdding(false);
  }

  return (
    <DashboardSection
      active="Documents"
      title="Documents"
      headerAction={
        <Pressable
          accessibilityRole="button"
          onPress={() => setIsAdding(true)}
          style={styles.primaryButton}
        >
          <Text style={styles.primaryButtonText}>+ Add document</Text>
        </Pressable>
      }
    >
      <View style={styles.panel}>
        <View style={styles.toolbar}>
          <TextInput
            accessibilityLabel="Search documents"
            onChangeText={setSearch}
            placeholder="Search documents or patients"
            placeholderTextColor="#8294a8"
            style={styles.searchInput}
            value={search}
          />
          <View style={styles.filters}>
            {categories.map((item) => (
              <Pressable
                key={item}
                accessibilityRole="button"
                accessibilityState={{ selected: category === item }}
                onPress={() => setCategory(item)}
                style={[
                  styles.filter,
                  category === item && styles.filterActive,
                ]}
              >
                <Text
                  style={[
                    styles.filterText,
                    category === item && styles.filterTextActive,
                  ]}
                >
                  {item}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>
        <View style={styles.tableHeader}>
          <Text style={[styles.cell, styles.nameCell, styles.tableLabel]}>
            Document
          </Text>
          <Text style={[styles.cell, styles.patientCell, styles.tableLabel]}>
            Patient
          </Text>
          <Text style={[styles.cell, styles.categoryCell, styles.tableLabel]}>
            Category
          </Text>
          <Text style={[styles.cell, styles.dateCell, styles.tableLabel]}>
            Updated
          </Text>
        </View>
        {filteredDocuments.map((document) => (
          <View key={document.id} style={styles.tableRow}>
            <Text style={[styles.cell, styles.nameCell, styles.documentName]}>
              {document.name}
            </Text>
            <Text style={[styles.cell, styles.patientCell]}>
              {document.patient}
            </Text>
            <Text style={[styles.cell, styles.categoryCell]}>
              {document.category}
            </Text>
            <Text style={[styles.cell, styles.dateCell, styles.muted]}>
              {document.updated}
            </Text>
          </View>
        ))}
        {filteredDocuments.length === 0 ? (
          <Text style={styles.empty}>No matching documents.</Text>
        ) : null}
      </View>

      <Modal
        animationType="fade"
        onRequestClose={() => setIsAdding(false)}
        transparent
        visible={isAdding}
      >
        <View style={styles.backdrop}>
          <View style={styles.modal}>
            <Text style={styles.modalTitle}>Add document record</Text>
            <Text style={styles.label}>Document name</Text>
            <TextInput
              accessibilityLabel="Document name"
              onChangeText={(value) => {
                setName(value);
                setError("");
              }}
              placeholder="e.g. Consultation notes"
              placeholderTextColor="#8294a8"
              style={styles.input}
              value={name}
            />
            <Text style={styles.label}>Patient</Text>
            <TextInput
              accessibilityLabel="Patient"
              onChangeText={setPatient}
              placeholder="Patient name (optional)"
              placeholderTextColor="#8294a8"
              style={styles.input}
              value={patient}
            />
            {error ? <Text style={styles.error}>{error}</Text> : null}
            <View style={styles.actions}>
              <Pressable
                accessibilityRole="button"
                onPress={() => setIsAdding(false)}
                style={styles.cancelButton}
              >
                <Text style={styles.cancelText}>Cancel</Text>
              </Pressable>
              <Pressable
                accessibilityRole="button"
                onPress={addDocument}
                style={styles.primaryButton}
              >
                <Text style={styles.primaryButtonText}>Add record</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </DashboardSection>
  );
}

const styles = StyleSheet.create({
  panel: {
    minHeight: 526,
    marginTop: 24,
    padding: 14,
    borderWidth: 1,
    borderColor: "#dce5ee",
    borderRadius: 9,
    backgroundColor: "#ffffff",
  },
  toolbar: { gap: 12, padding: 8, marginBottom: 12 },
  searchInput: {
    minHeight: 38,
    paddingHorizontal: 11,
    borderWidth: 1,
    borderColor: "#dce5ee",
    borderRadius: 6,
    color: "#29435f",
    fontSize: 11,
  },
  filters: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  filter: {
    minHeight: 30,
    justifyContent: "center",
    paddingHorizontal: 11,
    borderRadius: 6,
    backgroundColor: "#f2f6fa",
  },
  filterActive: { backgroundColor: "#e8f2ff" },
  filterText: { color: "#526a83", fontSize: 10 },
  filterTextActive: { color: "#0a55b2", fontWeight: "700" },
  tableHeader: {
    flexDirection: "row",
    paddingVertical: 11,
    backgroundColor: "#f1f6fa",
  },
  tableRow: {
    minHeight: 48,
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#e4ebf1",
  },
  cell: { paddingHorizontal: 8, color: "#29435f", fontSize: 10 },
  nameCell: { flex: 1.3 },
  patientCell: { flex: 1.2 },
  categoryCell: { flex: 0.7 },
  dateCell: { flex: 0.7 },
  tableLabel: { color: "#8294a8", fontSize: 9, fontWeight: "700" },
  documentName: { fontWeight: "700" },
  muted: { color: "#8294a8" },
  empty: { padding: 18, color: "#8294a8", fontSize: 11 },
  primaryButton: {
    minHeight: 38,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 16,
    borderRadius: 7,
    backgroundColor: "#0a55b2",
  },
  primaryButtonText: { color: "#ffffff", fontSize: 10, fontWeight: "700" },
  backdrop: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
    backgroundColor: "rgba(17, 37, 58, 0.42)",
  },
  modal: {
    width: "100%",
    maxWidth: 440,
    padding: 22,
    borderRadius: 9,
    backgroundColor: "#ffffff",
  },
  modalTitle: {
    marginBottom: 18,
    color: "#193553",
    fontSize: 18,
    fontWeight: "800",
  },
  label: { marginBottom: 6, color: "#29435f", fontSize: 10, fontWeight: "700" },
  input: {
    minHeight: 40,
    paddingHorizontal: 10,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#dce5ee",
    borderRadius: 6,
    color: "#29435f",
    fontSize: 11,
  },
  error: { marginBottom: 8, color: "#a43d35", fontSize: 10 },
  actions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 10,
    marginTop: 8,
  },
  cancelButton: {
    minHeight: 38,
    justifyContent: "center",
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: "#dce5ee",
    borderRadius: 7,
  },
  cancelText: { color: "#526a83", fontSize: 10, fontWeight: "700" },
});
