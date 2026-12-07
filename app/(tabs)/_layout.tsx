import { Tabs } from "expo-router";
import { Home, CalendarDays, Users, UserCircle } from "lucide-react-native";
import { useColorScheme } from "nativewind";

export default function TabsLayout() {
  const { colorScheme } = useColorScheme();
  const active = "#2563eb";
  const inactive = colorScheme === "dark" ? "#94a3b8" : "#64748b";
  return (
    <Tabs screenOptions={{
      headerShown: false,
      tabBarActiveTintColor: active,
      tabBarInactiveTintColor: inactive,
      tabBarStyle: { backgroundColor: colorScheme === "dark" ? "#0f172a" : "#ffffff", borderTopColor: colorScheme === "dark" ? "#1e293b" : "#e2e8f0", height: 66, paddingTop: 8, paddingBottom: 8 },
      tabBarLabelStyle: { fontSize: 11, fontWeight: "600" }
    }}>
      <Tabs.Screen name="index" options={{ title: "Home", tabBarIcon: ({ color, size }) => <Home color={color} size={size} /> }} />
      <Tabs.Screen name="appointments" options={{ title: "Appointments", tabBarIcon: ({ color, size }) => <CalendarDays color={color} size={size} /> }} />
      <Tabs.Screen name="patients" options={{ title: "Patients", tabBarIcon: ({ color, size }) => <Users color={color} size={size} /> }} />
      <Tabs.Screen name="profile" options={{ title: "Profile", tabBarIcon: ({ color, size }) => <UserCircle color={color} size={size} /> }} />
    </Tabs>
  );
}
