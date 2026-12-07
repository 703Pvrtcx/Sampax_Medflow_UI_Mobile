import { router } from "expo-router";
import { useState } from "react";
import {
    Modal,
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    useWindowDimensions,
    View,
} from "react-native";

import { mockRoles, useMockUser } from "@/components/mock-user-context";
import { ReceptionistFontSizes } from "@/constants/theme";

export function DashboardTopBar() {
  const { name, initials, role, setRole } = useMockUser();
  const { width } = useWindowDimensions();
  const isMobile = width < 760;
  const [searchOpen, setSearchOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  return (
    <View style={styles.topBar}>
      <View style={[styles.brand, isMobile && styles.brandMobile]}>
        <View style={styles.logo}>
          <View style={styles.logoVertical} />
          <View style={styles.logoHorizontal} />
        </View>
        <View>
          <Text style={[styles.brandName, role === "Receptionist" && styles.receptionistBrandName]}>MedFlow</Text>
          <Text style={[styles.brandSubtitle, role === "Receptionist" && styles.receptionistCaption]}>
            Healthcare Management Platform
          </Text>
        </View>
      </View>
      <View style={[styles.accountArea, isMobile && styles.accountAreaMobile]}>
        <Pressable
          style={[styles.searchButton, isMobile && styles.searchButtonMobile]}
          onPress={() => setSearchOpen(true)}
          accessibilityRole="button"
          accessibilityLabel="Open global search"
        >
          <Text style={styles.searchIcon}>⌕</Text>
          {!isMobile && (
            <Text style={[styles.search, role === "Receptionist" && styles.receptionistCaption]}>
              Search patients, claims, records...
            </Text>
          )}
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Signed in as ${name}, ${role}. Change mock user role`}
          onPress={() => setUserMenuOpen(true)}
          style={styles.userButton}
        >
          <View style={styles.userArea}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{initials}</Text>
            </View>
            <Text style={[
              styles.userName,
              isMobile && styles.userNameMobile,
              role === "Receptionist" && styles.receptionistCaption,
            ]}>
              {name}
            </Text>
          </View>
        </Pressable>
      </View>
      <Modal
        visible={userMenuOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setUserMenuOpen(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.roleModal}>
            <Text style={[styles.modalTitle, role === "Receptionist" && styles.receptionistModalTitle]}>Mock signed-in user</Text>
            <Text style={[styles.roleHint, role === "Receptionist" && styles.receptionistCaption]}>Select a role to preview its workspace.</Text>
            {mockRoles.map((option) => (
              <Pressable
                key={option}
                accessibilityRole="button"
                accessibilityState={{ selected: role === option }}
                onPress={() => {
                  setRole(option);
                  setUserMenuOpen(false);
                  router.replace("/dashboard");
                }}
                style={[
                  styles.roleOption,
                  role === option && styles.roleOptionSelected,
                ]}
              >
                <Text
                  style={[
                    styles.roleOptionText,
                    role === "Receptionist" && styles.receptionistCaption,
                    role === option && styles.roleOptionTextSelected,
                  ]}
                >
                  {role === option ? "✓  " : ""}
                  {option}
                </Text>
              </Pressable>
            ))}
            <Pressable
              accessibilityRole="button"
              onPress={() => setUserMenuOpen(false)}
              style={styles.cancelRoleButton}
            >
              <Text style={styles.cancelRoleText}>Cancel</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
      <Modal
        visible={searchOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setSearchOpen(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.searchModal}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Global search</Text>
              <Pressable
                onPress={() => setSearchOpen(false)}
                accessibilityLabel="Close search"
              >
                <Text style={styles.closeButton}>×</Text>
              </Pressable>
            </View>
            <TextInput
              autoFocus
              style={styles.modalInput}
              placeholder="Search patients, claims, records..."
              placeholderTextColor="#8294a8"
            />
            <Text style={styles.modalHint}>
              Search across your healthcare workspace.
            </Text>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  topBar: {
    height: 56,
    backgroundColor: "#ffffff",
    borderBottomColor: "#dce5ee",
    borderBottomWidth: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
  },
  brand: { flexDirection: "row", alignItems: "center", gap: 8 },
  brandMobile: { paddingLeft: 44 },
  logo: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: "#ffd21f",
    borderColor: "#0a4fa8",
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  logoVertical: {
    position: "absolute",
    width: 4,
    height: 17,
    backgroundColor: "#0a4fa8",
  },
  logoHorizontal: { width: 17, height: 4, backgroundColor: "#0a4fa8" },
  brandName: { color: "#193553", fontSize: 14, fontWeight: "800" },
  brandSubtitle: { color: "#8294a8", fontSize: 7, marginTop: 2 },
  receptionistBrandName: { fontSize: 16 },
  receptionistCaption: { fontSize: ReceptionistFontSizes.caption },
  accountArea: { flexDirection: "row", alignItems: "center", gap: 22 },
  accountAreaMobile: { gap: 8 },
  searchButton: {
    minHeight: 34,
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    paddingHorizontal: 9,
    borderWidth: 1,
    borderColor: "#dce5ee",
    borderRadius: 6,
    backgroundColor: "#ffffff",
  },
  searchButtonMobile: {
    width: 32,
    height: 32,
    minHeight: 32,
    borderRadius: 7,
    paddingHorizontal: 0,
    justifyContent: "center",
  },
  searchIcon: {
    color: "#0a55b2",
    fontSize: 18,
    lineHeight: 20,
    textAlign: "center",
  },
  search: { color: "#667d94", fontSize: 10, lineHeight: 14 },
  userArea: { alignItems: "flex-end", gap: 3 },
  userButton: { padding: 3 },
  avatar: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#0751aa",
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: { color: "#ffffff", fontSize: 8, fontWeight: "700" },
  userName: { color: "#8294a8", fontSize: 8 },
  userNameMobile: { fontSize: 9 },
  modalBackdrop: {
    flex: 1,
    backgroundColor: "rgba(25, 53, 83, 0.28)",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  searchModal: {
    width: "100%",
    maxWidth: 520,
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 20,
    shadowColor: "#193553",
    shadowOpacity: 0.2,
    shadowRadius: 18,
    elevation: 8,
  },
  roleModal: {
    width: "100%",
    maxWidth: 380,
    padding: 20,
    backgroundColor: "#ffffff",
    borderRadius: 12,
  },
  modalHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  modalTitle: { color: "#193553", fontSize: 16, fontWeight: "800" },
  receptionistModalTitle: { fontSize: ReceptionistFontSizes.section },
  roleHint: { color: "#8294a8", fontSize: 11, marginTop: 6, marginBottom: 12 },
  roleOption: {
    minHeight: 42,
    justifyContent: "center",
    paddingHorizontal: 12,
    borderRadius: 6,
  },
  roleOptionSelected: { backgroundColor: "#e8f2ff" },
  roleOptionText: { color: "#29435f", fontSize: 12 },
  roleOptionTextSelected: { color: "#0a55b2", fontWeight: "700" },
  cancelRoleButton: { alignSelf: "flex-end", marginTop: 10, padding: 8 },
  cancelRoleText: { color: "#526a83", fontSize: 11, fontWeight: "700" },
  closeButton: { color: "#8294a8", fontSize: 25, lineHeight: 25 },
  modalInput: {
    height: 42,
    borderColor: "#dce5ee",
    borderWidth: 1,
    borderRadius: 7,
    paddingHorizontal: 12,
    color: "#29435f",
    fontSize: 12,
  },
  modalHint: { color: "#8294a8", fontSize: 10, marginTop: 10 },
});
