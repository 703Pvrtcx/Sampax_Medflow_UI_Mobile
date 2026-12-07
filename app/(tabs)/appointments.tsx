import { Text, View } from "react-native";
import { CalendarDays, Clock3 } from "lucide-react-native";
import { Screen } from "@/components/ui/Screen";
import { Card } from "@/components/ui/Card";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Badge } from "@/components/ui/Badge";

const appointments = [
  { name: "Jordan Smith", type: "General consultation", time: "09:30", status: "Checked in" as const },
  { name: "Casey Williams", type: "Follow-up", time: "10:15", status: "Confirmed" as const },
  { name: "Morgan Lee", type: "Annual check-up", time: "11:00", status: "Pending" as const }
];

export default function AppointmentsScreen() {
  return <Screen>
    <View className="mb-5"><Text className="text-2xl font-bold text-slate-950 dark:text-white">Appointments</Text><Text className="mt-1 text-sm text-slate-500 dark:text-slate-400">Manage your daily schedule.</Text></View>
    <Card className="mb-5 flex-row items-center justify-between">
      <View><Text className="text-xs font-semibold uppercase tracking-wider text-slate-500">Today</Text><Text className="mt-1 text-lg font-bold text-slate-900 dark:text-white">Monday, 7 December</Text></View>
      <View className="rounded-xl bg-blue-50 p-3 dark:bg-blue-950"><CalendarDays color="#2563eb" size={22}/></View>
    </Card>
    <SectionHeader title="Today's schedule" subtitle="3 sample appointments"/>
    {appointments.map((item) => <Card key={item.time} className="mb-3">
      <View className="flex-row items-center gap-3">
        <View className="h-12 w-12 items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800"><Clock3 size={20} color="#2563eb"/></View>
        <View className="flex-1"><Text className="font-bold text-slate-900 dark:text-white">{item.name}</Text><Text className="mt-1 text-xs text-slate-500">{item.type}</Text></View>
        <Text className="font-bold text-slate-900 dark:text-white">{item.time}</Text>
      </View>
      <View className="mt-3 flex-row justify-end"><Badge label={item.status} tone={item.status === "Checked in" ? "success" : item.status === "Pending" ? "warning" : "info"}/></View>
    </Card>)}
  </Screen>;
}
