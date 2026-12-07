import { View, Text } from "react-native";
import { CalendarCheck, Users, Clock3, ArrowUpRight, Stethoscope } from "lucide-react-native";
import { Screen } from "@/components/ui/Screen";
import { Card } from "@/components/ui/Card";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StatCard } from "@/components/ui/StatCard";
import { useSessionStore } from "@/store/session";
import { Button } from "@/components/ui/Button";

const copy = {
  doctor: { greeting: "Your clinical overview", subtitle: "Here is your schedule for today.", stats: [["Appointments", "12", "Today's schedule"], ["Waiting", "4", "Patients in queue"], ["Completed", "8", "Consultations"]] },
  receptionist: { greeting: "Front desk overview", subtitle: "Keep your clinic running smoothly.", stats: [["Appointments", "24", "Scheduled today"], ["Checked in", "9", "Patients arrived"], ["Waiting", "5", "In the queue"]] },
  patient: { greeting: "Your health hub", subtitle: "Stay on top of your care.", stats: [["Upcoming", "1", "Next appointment"], ["Visits", "6", "Visit history"], ["Messages", "2", "Unread updates"]] },
  admin: { greeting: "Clinic overview", subtitle: "Monitor your clinic operations.", stats: [["Appointments", "24", "Today"], ["Patients", "320", "Registered"], ["Staff", "18", "Active users"]] }
} as const;

export default function DashboardScreen() {
  const user = useSessionStore((s) => s.user);
  const role = user?.role ?? "receptionist";
  const data = copy[role];
  return (
    <Screen>
      <View className="pb-7">
        <View className="mb-6 flex-row items-center justify-between">
          <View>
            <Text className="text-sm text-slate-500 dark:text-slate-400">Good morning,</Text>
            <Text className="mt-1 text-2xl font-bold text-slate-950 dark:text-white">{user?.name ?? "Clinic team"}</Text>
          </View>
          <View className="h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 dark:bg-blue-950"><Stethoscope color="#2563eb" size={23} /></View>
        </View>
        <View className="rounded-3xl bg-blue-600 p-5">
          <Text className="text-sm font-medium text-blue-100">{data.greeting}</Text>
          <Text className="mt-2 text-xl font-bold text-white">{data.subtitle}</Text>
          <View className="mt-4 flex-row items-center gap-2"><CalendarCheck color="white" size={16}/><Text className="text-sm text-blue-100">Monday · Clinic workspace</Text></View>
        </View>
        <SectionHeader title="At a glance" subtitle="A snapshot of your clinic" />
        <View className="flex-row flex-wrap gap-3">
          {data.stats.map(([label, value, note]) => <StatCard key={label} label={label} value={value} note={note} />)}
        </View>
        <SectionHeader title="Next appointment" action="View all" />
        <Card>
          <View className="flex-row items-center justify-between">
            <View className="flex-1">
              <Text className="text-base font-bold text-slate-900 dark:text-white">{role === "patient" ? "Dr. Alex Morgan" : "Jordan Smith"}</Text>
              <Text className="mt-1 text-sm text-slate-500 dark:text-slate-400">{role === "patient" ? "General consultation" : "General consultation · Room 2"}</Text>
            </View>
            <View className="rounded-xl bg-blue-50 px-3 py-2 dark:bg-blue-950"><Text className="font-bold text-blue-700 dark:text-blue-300">09:30</Text></View>
          </View>
          <View className="mt-4 flex-row items-center justify-between border-t border-slate-100 pt-3 dark:border-slate-800">
            <View className="flex-row items-center gap-2"><Clock3 size={15} color="#64748b"/><Text className="text-xs text-slate-500">Today · 30 minutes</Text></View>
            <ArrowUpRight size={18} color="#2563eb"/>
          </View>
        </Card>
        <SectionHeader title="Quick actions" />
        <View className="flex-row gap-3">
          <View className="flex-1"><Button variant="secondary" onPress={() => {}}>Appointments</Button></View>
          <View className="flex-1"><Button variant="outline" onPress={() => {}}>Patients</Button></View>
        </View>
      </View>
    </Screen>
  );
}
