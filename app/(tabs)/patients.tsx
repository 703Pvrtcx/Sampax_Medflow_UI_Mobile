import { Text, View, TextInput } from "react-native";
import { Search, UserRound, Plus } from "lucide-react-native";
import { Screen } from "@/components/ui/Screen";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

const patients = [
  { name: "Jordan Smith", id: "PT-00124", detail: "Last visit · 02 Dec 2026" },
  { name: "Casey Williams", id: "PT-00123", detail: "Last visit · 28 Nov 2026" },
  { name: "Morgan Lee", id: "PT-00122", detail: "Last visit · 21 Nov 2026" }
];

export default function PatientsScreen() {
  return <Screen>
    <View className="mb-5 flex-row items-center justify-between">
      <View><Text className="text-2xl font-bold text-slate-950 dark:text-white">Patients</Text><Text className="mt-1 text-sm text-slate-500">Patient directory</Text></View>
      <View className="h-11 w-11 items-center justify-center rounded-xl bg-blue-600"><Plus color="white" size={22}/></View>
    </View>
    <View className="mb-4 flex-row items-center rounded-xl border border-slate-200 bg-white px-4 dark:border-slate-800 dark:bg-slate-900">
      <Search color="#94a3b8" size={18}/><TextInput placeholder="Search patients..." placeholderTextColor="#94a3b8" className="flex-1 px-3 py-3.5 text-slate-900 dark:text-white"/>
    </View>
    <Text className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">Recently viewed</Text>
    {patients.map((p) => <Card key={p.id} className="mb-3 flex-row items-center gap-3">
      <View className="h-11 w-11 items-center justify-center rounded-full bg-blue-50 dark:bg-blue-950"><UserRound color="#2563eb" size={20}/></View>
      <View className="flex-1"><Text className="font-bold text-slate-900 dark:text-white">{p.name}</Text><Text className="mt-1 text-xs text-slate-500">{p.id} · {p.detail}</Text></View>
      <Text className="text-blue-600">›</Text>
    </Card>)}
    <Text className="mt-2 text-center text-xs leading-5 text-slate-400">Sample records only. Replace with API data and enforce patient-level permissions on the server.</Text>
  </Screen>;
}
