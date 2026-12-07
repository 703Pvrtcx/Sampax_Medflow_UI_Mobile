import { useState } from "react";
import { View, Text, TextInput, Pressable, KeyboardAvoidingView, Platform } from "react-native";
import { router } from "expo-router";
import { Stethoscope, Moon, Sun, ShieldCheck, UserRound, ClipboardList } from "lucide-react-native";
import { useColorScheme } from "nativewind";
import { useSessionStore } from "@/store/session";
import { UserRole } from "@/types/auth";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

const roles: { value: UserRole; label: string; icon: any }[] = [
  { value: "doctor", label: "Doctor", icon: Stethoscope },
  { value: "receptionist", label: "Reception", icon: ClipboardList },
  { value: "patient", label: "Patient", icon: UserRound },
];

export default function SignInScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<UserRole>("receptionist");
  const { setSession } = useSessionStore();
  const { colorScheme, toggleColorScheme } = useColorScheme();
  return (
    <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} className="flex-1 bg-slate-50 dark:bg-slate-950">
      <View className="flex-1 justify-center px-6 py-10">
        <View className="mb-8 flex-row items-center justify-between">
          <View className="h-14 w-14 items-center justify-center rounded-2xl bg-blue-600">
            <Stethoscope color="white" size={28} />
          </View>
          <Pressable onPress={toggleColorScheme} className="rounded-full border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
            {colorScheme === "dark" ? <Sun size={19} color="#f59e0b" /> : <Moon size={19} color="#475569" />}
          </Pressable>
        </View>
        <Text className="text-3xl font-bold tracking-tight text-slate-950 dark:text-white">Welcome back</Text>
        <Text className="mt-2 text-base text-slate-500 dark:text-slate-400">Sign in to your clinic workspace.</Text>
        <Card className="mt-8">
          <Text className="mb-3 text-sm font-semibold text-slate-700 dark:text-slate-200">Continue as</Text>
          <View className="flex-row gap-2">
            {roles.map((item) => {
              const Icon = item.icon;
              const active = role === item.value;
              return (
                <Pressable key={item.value} onPress={() => setRole(item.value)} className={`flex-1 items-center rounded-xl border p-3 ${active ? "border-blue-600 bg-blue-50 dark:bg-blue-950" : "border-slate-200 dark:border-slate-700"}`}>
                  <Icon size={20} color={active ? "#2563eb" : "#64748b"} />
                  <Text className={`mt-2 text-xs font-semibold ${active ? "text-blue-700 dark:text-blue-300" : "text-slate-500"}`}>{item.label}</Text>
                </Pressable>
              );
            })}
          </View>
          <Text className="mb-2 mt-6 text-sm font-medium text-slate-700 dark:text-slate-200">Email address</Text>
          <TextInput value={email} onChangeText={setEmail} placeholder="you@clinic.com" placeholderTextColor="#94a3b8" keyboardType="email-address" autoCapitalize="none" className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white" />
          <Text className="mb-2 mt-4 text-sm font-medium text-slate-700 dark:text-slate-200">Password</Text>
          <TextInput value={password} onChangeText={setPassword} placeholder="Enter your password" placeholderTextColor="#94a3b8" secureTextEntry className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white" />
          <Button className="mt-6" onPress={() => { setSession({ id: "demo-user", name: role === "doctor" ? "Dr. Alex Morgan" : role === "patient" ? "Jordan Smith" : "Taylor Reed", email: email || "demo@clinic.com", role }); router.replace("/(tabs)"); }}>
            Sign in to demo
          </Button>
          <Text className="mt-3 text-center text-xs leading-5 text-slate-400">Demo access only. Connect the authentication API before using real accounts.</Text>
        </Card>
        <View className="mt-6 flex-row items-center justify-center gap-2">
          <ShieldCheck size={15} color="#64748b" />
          <Text className="text-xs text-slate-500">Secure clinic workspace</Text>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}
