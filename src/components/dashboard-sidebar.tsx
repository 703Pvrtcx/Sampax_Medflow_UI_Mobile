import { router, type Href } from "expo-router";
import { useEffect, useState } from "react";
import {
    Pressable,
    StyleSheet,
    Text,
    useWindowDimensions,
    View,
} from "react-native";

import { FontSizes, ReceptionistFontSizes } from "@/constants/theme";
import { useMockUser, type MockRole } from "@/components/mock-user-context";

const staffMenuItems = [
  "Dashboard",
  "Patients",
  "Appointments",
  "Consultations",
  "Claims",
  "Medical Aids",
  "Documents",
  "Messages",
  "Tasks",
  "Reports",
  "Audit Logs",
  "Users & Roles",
  "Settings",
] as const;

const patientMenuItems = ["Home", "Appointments", "Claims", "Profile"] as const;

const menuRoutes: Record<string, Href> = {
  Dashboard: "/dashboard",
  Home: "/dashboard",
  Patients: "/patients",
  Appointments: "/appointments",
  Consultations: "/appointments/consultations",
  Claims: "/claims",
  "Medical Aids": "/claims/medical-aids",
  Documents: "/claims/documents",
  Messages: "/dashboard/messages",
  Tasks: "/dashboard/tasks",
  Reports: "/dashboard/reports",
  "Audit Logs": "/dashboard/audit-logs",
  "Users & Roles": "/dashboard/users-roles",
  Settings: "/settings",
  Profile: "/profile",
};

const roleMenus: Record<MockRole, readonly string[]> = {
  Patient: patientMenuItems,
  Practitioner: [
    "Dashboard",
    "Patients",
    "Appointments",
    "Consultations",
    "Claims",
    "Medical Aids",
    "Documents",
    "Messages",
    "Tasks",
    "Reports",
  ],
  "Practice Admin": staffMenuItems,
  "Claims Officer": [
    "Dashboard",
    "Claims",
    "Medical Aids",
    "Documents",
    "Messages",
    "Tasks",
    "Reports",
    "Settings",
  ],
  Receptionist: ["Dashboard", "Patients", "Appointments", "Messages", "Tasks"],
};

export function DashboardSidebar({
  active = "Dashboard",
}: {
  active?: string;
}) {
  const { role } = useMockUser();
  const { width } = useWindowDimensions();
  const isMobile = width < 760;
  const menuItems = roleMenus[role];
  const [isOpen, setIsOpen] = useState(true);

  useEffect(() => {
    setIsOpen(!isMobile);
  }, [isMobile]);

  return (
    <View
      style={[
        styles.sidebar,
        isMobile && styles.sidebarMobile,
        isMobile && !isOpen && styles.sidebarClosed,
      ]}
    >
      {isMobile && (
        <Pressable
          style={styles.menuToggle}
          onPress={() => setIsOpen((open) => !open)}
          accessibilityRole="button"
          accessibilityLabel={isOpen ? "Close menu" : "Open menu"}
        >
          <Text style={styles.menuToggleText}>{isOpen ? "×" : "☰"}</Text>
        </Pressable>
      )}
      {(!isMobile || isOpen) && (
        <View style={styles.menu}>
          {menuItems.map((item) => (
            <Pressable
              key={item}
              style={[
                styles.menuItem,
                active === item && styles.menuItemActive,
              ]}
              onPress={() => {
                router.navigate(menuRoutes[item]);
                if (isMobile) setIsOpen(false);
              }}
            >
              <View
                style={[
                  styles.menuDot,
                  active === item && styles.menuDotActive,
                ]}
              />
              <Text
                style={[
                  styles.menuLabel,
                  role === "Receptionist" && styles.receptionistMenuLabel,
                  active === item && styles.menuLabelActive,
                ]}
              >
                {item}
              </Text>
            </Pressable>
          ))}
        </View>
      )}

      {(!isMobile || isOpen) && (
        <View style={styles.helpBox}>
          <Text style={[styles.helpTitle, role === "Receptionist" && styles.receptionistMenuLabel]}>Need help?</Text>
          <Text style={[styles.helpText, role === "Receptionist" && styles.receptionistHelpText]}>Support & knowledge centre</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  sidebar: {
    width: 220,
    minHeight: "100%",
    paddingTop: 12,
    paddingHorizontal: 10,
    backgroundColor: "#ffffff",
    borderRightColor: "#dce5ee",
    borderRightWidth: 1,
  },
  sidebarClosed: {
    width: 0,
    paddingHorizontal: 0,
    paddingTop: 0,
    borderRightWidth: 0,
  },
  sidebarMobile: {
    position: "absolute",
    top: 0,
    bottom: 0,
    left: 0,
    zIndex: 20,
    elevation: 12,
    shadowColor: "#193553",
    shadowOffset: { width: 4, height: 0 },
    shadowOpacity: 0.18,
    shadowRadius: 12,
  },
  menuToggle: {
    position: "absolute",
    top: -44,
    left: 12,
    zIndex: 10,
    width: 34,
    height: 34,
    borderRadius: 7,
    backgroundColor: "#ffffff",
    borderColor: "#dce5ee",
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  menuToggleText: { color: "#193553", fontSize: 22, lineHeight: 24 },
  menu: { gap: 4, marginTop: 12 },
  menuItem: {
    minHeight: 32,
    borderRadius: 8,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 11,
  },
  menuItemActive: {
    backgroundColor: "#e8f2ff",
    borderLeftColor: "#0a55b2",
    borderLeftWidth: 3,
  },
  menuDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#e5edf4",
  },
  menuDotActive: { backgroundColor: "#ffd21f" },
  menuLabel: { color: "#29435f", fontSize: FontSizes.body, fontWeight: "600" },
  receptionistMenuLabel: { fontSize: ReceptionistFontSizes.label },
  menuLabelActive: { color: "#193553", fontWeight: "800" },
  helpBox: {
    backgroundColor: "#fff9dc",
    borderRadius: 9,
    padding: 12,
    marginTop: "auto",
    marginBottom: 16,
  },
  helpTitle: { color: "#193553", fontSize: FontSizes.body, fontWeight: "800" },
  helpText: { color: "#8294a8", fontSize: FontSizes.caption, marginTop: 7 },
  receptionistHelpText: { fontSize: ReceptionistFontSizes.caption },
});
