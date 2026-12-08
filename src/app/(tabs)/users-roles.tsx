import { useState } from "react";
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

type UserRecord = {
  id: number;
  name: string;
  role: string;
  status: string;
  security: string;
};
const roleOptions = [
  "Practitioner",
  "Practice Admin",
  "Claims Officer",
  "Receptionist",
];
const initialUsers: UserRecord[] = [
  {
    id: 1,
    name: "Dr. Practitioner",
    role: "Practitioner",
    status: "Active",
    security: "MFA enabled",
  },
  {
    id: 2,
    name: "Admin User",
    role: "Practice Admin",
    status: "Active",
    security: "MFA enabled",
  },
  {
    id: 3,
    name: "Claims Clerk",
    role: "Claims Officer",
    status: "Active",
    security: "MFA enabled",
  },
  {
    id: 4,
    name: "Reception",
    role: "Receptionist",
    status: "Pending",
    security: "Invitation sent",
  },
];
const permissions = [
  ["View patient records", true, true, true, true],
  ["Edit clinical records", true, true, false, false],
  ["Create claims", true, true, true, false],
  ["Submit claims", true, true, true, false],
  ["Manage users", false, true, false, false],
  ["Reports", true, true, true, false],
] as const;

export default function UsersRolesScreen() {
  const [tab, setTab] = useState<"Users" | "Roles & Permissions">("Users");
  const [users, setUsers] = useState(initialUsers);
  const [isInviting, setIsInviting] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState(roleOptions[0]);
  const [error, setError] = useState("");

  function inviteUser() {
    if (!name.trim() || !email.trim()) {
      setError("Enter a name and email address.");
      return;
    }
    setUsers((current) => [
      ...current,
      {
        id: Date.now(),
        name: name.trim(),
        role,
        status: "Pending",
        security: "Invitation sent",
      },
    ]);
    setName("");
    setEmail("");
    setRole(roleOptions[0]);
    setError("");
    setIsInviting(false);
  }

  return (
    <DashboardSection
      active="Users & Roles"
      title={tab === "Users" ? "Users & Roles" : "Roles & Permissions"}
      headerAction={
        tab === "Users" ? (
          <Pressable
            accessibilityRole="button"
            onPress={() => setIsInviting(true)}
            style={styles.primaryButton}
          >
            <Text style={styles.primaryButtonText}>+ Invite user</Text>
          </Pressable>
        ) : null
      }
    >
      <View style={styles.tabs}>
        {(["Users", "Roles & Permissions"] as const).map((item) => (
          <Pressable
            key={item}
            accessibilityRole="button"
            accessibilityState={{ selected: tab === item }}
            onPress={() => setTab(item)}
            style={[styles.tab, tab === item && styles.tabActive]}
          >
            <Text
              style={[styles.tabText, tab === item && styles.tabTextActive]}
            >
              {item}
            </Text>
          </Pressable>
        ))}
      </View>

      <View style={styles.panel}>
        {tab === "Users" ? (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator
            style={styles.tableScroller}
            contentContainerStyle={styles.tableScrollContent}
          >
            <View style={styles.table}>
              <View style={[styles.tableRow, styles.tableHeader]}>
                {(["User", "Role", "Status", "Security"] as const).map(
                  (label, index) => (
                    <Text
                      key={label}
                      style={[
                        styles.cell,
                        styles[`col${index}`],
                        styles.tableLabel,
                      ]}
                    >
                      {label}
                    </Text>
                  ),
                )}
              </View>
              {users.map((user) => (
                <View key={user.id} style={styles.tableRow}>
                  <Text style={[styles.cell, styles.col0]}>{user.name}</Text>
                  <Text style={[styles.cell, styles.col1]}>{user.role}</Text>
                  <Text style={[styles.cell, styles.col2]}>{user.status}</Text>
                  <Text style={[styles.cell, styles.col3]}>
                    {user.security}
                  </Text>
                </View>
              ))}
            </View>
          </ScrollView>
        ) : (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator
            style={styles.tableScroller}
            contentContainerStyle={styles.tableScrollContent}
          >
            <View style={styles.table}>
              <View style={[styles.tableRow, styles.tableHeader]}>
                {[
                  "Permission",
                  "Practitioner",
                  "Admin",
                  "Claims",
                  "Reception",
                ].map((label, index) => (
                  <Text
                    key={label}
                    style={[
                      styles.cell,
                      index === 0 ? styles.permissionCell : styles.roleCell,
                      styles.tableLabel,
                    ]}
                  >
                    {label}
                  </Text>
                ))}
              </View>
              {permissions.map(([label, ...values]) => (
                <View key={label} style={styles.tableRow}>
                  <Text style={[styles.cell, styles.permissionCell]}>
                    {label}
                  </Text>
                  {values.map((enabled, index) => (
                    <Text
                      key={`${label}-${index}`}
                      style={[
                        styles.cell,
                        styles.roleCell,
                        enabled ? styles.allowed : styles.denied,
                      ]}
                    >
                      {enabled ? "□" : "—"}
                    </Text>
                  ))}
                </View>
              ))}
            </View>
          </ScrollView>
        )}
      </View>

      <Modal
        animationType="fade"
        onRequestClose={() => setIsInviting(false)}
        transparent
        visible={isInviting}
      >
        <View style={styles.backdrop}>
          <View style={styles.modal}>
            <Text style={styles.modalTitle}>Invite user</Text>
            <Text style={styles.label}>Full name</Text>
            <TextInput
              accessibilityLabel="Full name"
              onChangeText={(value) => {
                setName(value);
                setError("");
              }}
              placeholder="Name"
              placeholderTextColor="#8294a8"
              style={styles.input}
              value={name}
            />
            <Text style={styles.label}>Email address</Text>
            <TextInput
              accessibilityLabel="Email address"
              autoCapitalize="none"
              keyboardType="email-address"
              onChangeText={(value) => {
                setEmail(value);
                setError("");
              }}
              placeholder="name@practice.co.za"
              placeholderTextColor="#8294a8"
              style={styles.input}
              value={email}
            />
            <Text style={styles.label}>Role</Text>
            <View style={styles.roleOptions}>
              {roleOptions.map((item) => (
                <Pressable
                  key={item}
                  accessibilityRole="button"
                  accessibilityState={{ selected: role === item }}
                  onPress={() => setRole(item)}
                  style={[
                    styles.roleOption,
                    role === item && styles.roleOptionSelected,
                  ]}
                >
                  <Text
                    style={[
                      styles.roleOptionText,
                      role === item && styles.roleOptionTextSelected,
                    ]}
                  >
                    {item}
                  </Text>
                </Pressable>
              ))}
            </View>
            {error ? <Text style={styles.error}>{error}</Text> : null}
            <View style={styles.actions}>
              <Pressable
                accessibilityRole="button"
                onPress={() => setIsInviting(false)}
                style={styles.cancelButton}
              >
                <Text style={styles.cancelText}>Cancel</Text>
              </Pressable>
              <Pressable
                accessibilityRole="button"
                onPress={inviteUser}
                style={styles.primaryButton}
              >
                <Text style={styles.primaryButtonText}>Send invite</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </DashboardSection>
  );
}

const styles = StyleSheet.create({
  tabs: { flexDirection: "row", gap: 6, marginTop: 20, marginBottom: 10 },
  tab: {
    minHeight: 34,
    justifyContent: "center",
    paddingHorizontal: 12,
    borderRadius: 6,
  },
  tabActive: { backgroundColor: "#e8f2ff" },
  tabText: { color: "#526a83", fontSize: 10, fontWeight: "600" },
  tabTextActive: { color: "#0a55b2", fontWeight: "800" },
  panel: {
    minHeight: 428,
    padding: 14,
    borderWidth: 1,
    borderColor: "#dce5ee",
    borderRadius: 9,
    backgroundColor: "#ffffff",
  },
  tableScroller: { flex: 1 },
  tableScrollContent: { flexGrow: 1 },
  table: { width: "100%", minWidth: 780 },
  tableHeader: { backgroundColor: "#f1f6fa" },
  tableRow: {
    width: "100%",
    minHeight: 44,
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#e4ebf1",
  },
  cell: { paddingHorizontal: 9, color: "#29435f", fontSize: 10 },
  col0: { flex: 1, minWidth: 150 },
  col1: { flex: 1, minWidth: 150 },
  col2: { flex: 1, minWidth: 150 },
  col3: { flex: 1, minWidth: 150 },
  permissionCell: { flex: 1.2, minWidth: 170 },
  roleCell: { flex: 1, minWidth: 130, textAlign: "left" },
  tableLabel: { color: "#8294a8", fontSize: 9, fontWeight: "700" },
  allowed: { color: "#0a55b2", fontSize: 14 },
  denied: { color: "#8294a8" },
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
    maxWidth: 460,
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
  roleOptions: { flexDirection: "row", flexWrap: "wrap", gap: 7 },
  roleOption: {
    minHeight: 32,
    justifyContent: "center",
    paddingHorizontal: 9,
    borderWidth: 1,
    borderColor: "#dce5ee",
    borderRadius: 6,
  },
  roleOptionSelected: { borderColor: "#0a55b2", backgroundColor: "#e8f2ff" },
  roleOptionText: { color: "#526a83", fontSize: 9 },
  roleOptionTextSelected: { color: "#0a55b2", fontWeight: "700" },
  error: { marginTop: 10, color: "#a43d35", fontSize: 10 },
  actions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 10,
    marginTop: 20,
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
