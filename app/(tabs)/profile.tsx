import { Text, View, Pressable } from "react-native";
import { Moon, Sun, LogOut, ChevronRight, ShieldCheck, UserRound } from "lucide-react-native";
import { router } from "expo-router";
import { useColorScheme } from "nativewind";
import { Screen } from "@/components/ui/Screen";
import { Card } from "@/components/ui/Card";
import { useSessionStore } from "@/store/session";

export default function ProfileScreen() {
  const { colorScheme, toggleColorScheme } = useColorScheme();
  const { user, clearSession } = useSessionStore();
  return <Screen>
    <Text className="mb-5 text-2xl font-bold text-slate-950 dark:text-white">Profile & settings</Text>
    <Card className="mb-5 flex-row items-center gap-3">
      <View className="h-14 w-14 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-950"><UserRound color="#2563eb" size={25}/></View>
      <View className="flex-1"><Text className="font-bold text-slate-900 dark:text-white">{user?.name ?? "Demo user"}</Text><Text className="mt-1 text-xs text-slate-500">{user?.email}</Text><Text className="mt-1 text-xs font-semibold capitalize text-blue-600">{user?.role}</Text></View>
    </Card>
    <Text className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">Preferences</Text>
    <Card className="mb-3">
      <Pressable onPress={toggleColorScheme} className="flex-row items-center py-1">
        {colorScheme === "dark" ? <Sun color="#f59e0b" size={20}/> : <Moon color="#64748b" size={20}/>}
        <Text className="ml-3 flex-1 font-medium text-slate-800 dark:text-slate-100">{colorScheme === "dark" ? "Switch to light mode" : "Switch to dark mode"}</Text>
        <ChevronRight color="#94a3b8" size={18}/>
      </Pressable>
    </Card>
    <Card className="mb-5">
      <View className="flex-row items-center py-1"><ShieldCheck color="#16a34a" size={20}/><Text className="ml-3 flex-1 font-medium text-slate-800 dark:text-slate-100">Privacy & security</Text><ChevronRight color="#94a3b8" size={18}/></View>
    </Card>
    <Pressable onPress={() => { clearSession(); router.replace("/sign-in"); }} className="flex-row items-center justify-center rounded-xl border border-red-200 bg-red-50 py-4 dark:border-red-900 dark:bg-red-950">
      <LogOut color="#dc2626" size={18}/><Text className="ml-2 font-semibold text-red-600">Sign out</Text>
    </Pressable>
    <Text className="mt-6 text-center text-xs text-slate-400">Clinic Mobile · Starter v1.0.0</Text>
  </Screen>;
}
