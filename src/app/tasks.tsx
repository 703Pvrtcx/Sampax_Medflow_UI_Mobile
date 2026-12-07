import { useState } from "react";
import {
    Modal,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    useWindowDimensions,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { DashboardSidebar } from "@/components/dashboard-sidebar";
import { DashboardTopBar } from "@/components/dashboard-topbar";
import { FontSizes, MaxContentWidth } from "@/constants/theme";

type TaskStatus = "To do" | "In progress" | "Done";

type Task = {
  id: number;
  title: string;
  due: string;
  assignee: string;
  status: TaskStatus;
};

const statuses: TaskStatus[] = ["To do", "In progress", "Done"];

const initialTasks: Task[] = [
  {
    id: 1,
    title: "Verify medical aid",
    due: "Today",
    assignee: "you",
    status: "To do",
  },
  {
    id: 2,
    title: "Review rejected claim",
    due: "Today",
    assignee: "you",
    status: "To do",
  },
  {
    id: 3,
    title: "Call patient",
    due: "Today",
    assignee: "you",
    status: "To do",
  },
  {
    id: 4,
    title: "Prepare bureau batch",
    due: "Today",
    assignee: "you",
    status: "In progress",
  },
  {
    id: 5,
    title: "Review lab result",
    due: "Today",
    assignee: "you",
    status: "In progress",
  },
  {
    id: 6,
    title: "Submit CLM-000250",
    due: "Today",
    assignee: "you",
    status: "Done",
  },
  {
    id: 7,
    title: "Upload referral",
    due: "Today",
    assignee: "you",
    status: "Done",
  },
];

export default function TasksScreen() {
  const { width } = useWindowDimensions();
  const isMobile = width < 760;
  const [tasks, setTasks] = useState(initialTasks);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [assignee, setAssignee] = useState("you");
  const [due, setDue] = useState("Today");
  const [status, setStatus] = useState<TaskStatus>("To do");
  const [error, setError] = useState("");

  function closeCreateTask() {
    setIsCreateOpen(false);
    setTitle("");
    setAssignee("you");
    setDue("Today");
    setStatus("To do");
    setError("");
  }

  function createTask() {
    const taskTitle = title.trim();
    if (!taskTitle) {
      setError("Enter a task name.");
      return;
    }

    setTasks((currentTasks) => [
      {
        id: Date.now(),
        title: taskTitle,
        due: due.trim() || "No due date",
        assignee: assignee.trim() || "Unassigned",
        status,
      },
      ...currentTasks,
    ]);
    closeCreateTask();
  }

  return (
    <View style={styles.page}>
      <SafeAreaView style={styles.safeArea}>
        <DashboardTopBar />
        <View style={styles.layout}>
          <DashboardSidebar active="Tasks" />
          <ScrollView
            style={styles.content}
            contentContainerStyle={[
              styles.container,
              isMobile && styles.containerMobile,
            ]}
          >
            <View
              style={[styles.pageHeader, isMobile && styles.pageHeaderMobile]}
            >
              <Text style={styles.title}>Tasks</Text>
              <Pressable
                accessibilityRole="button"
                onPress={() => setIsCreateOpen(true)}
                style={styles.primaryButton}
              >
                <Text style={styles.primaryButtonText}>+ New task</Text>
              </Pressable>
            </View>

            <View style={styles.board}>
              <Text style={styles.boardTitle}>Task board</Text>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={isMobile}
                contentContainerStyle={[
                  styles.columns,
                  isMobile && styles.columnsMobile,
                ]}
              >
                {statuses.map((taskStatus) => {
                  const columnTasks = tasks.filter(
                    (task) => task.status === taskStatus,
                  );
                  return (
                    <View key={taskStatus} style={styles.column}>
                      <View style={styles.columnHeader}>
                        <Text style={styles.columnTitle}>{taskStatus}</Text>
                        <Text style={styles.taskCount}>
                          {columnTasks.length}
                        </Text>
                      </View>
                      {columnTasks.map((task) => (
                        <View key={task.id} style={styles.taskCard}>
                          <Text style={styles.taskTitle}>{task.title}</Text>
                          <Text style={styles.taskMeta}>
                            {task.due} · Assigned to {task.assignee}
                          </Text>
                        </View>
                      ))}
                      {columnTasks.length === 0 && (
                        <Text style={styles.emptyColumn}>No tasks yet</Text>
                      )}
                    </View>
                  );
                })}
              </ScrollView>
            </View>
          </ScrollView>
        </View>
      </SafeAreaView>

      <Modal
        animationType="fade"
        onRequestClose={closeCreateTask}
        transparent
        visible={isCreateOpen}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalPanel}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>New task</Text>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Close new task form"
                onPress={closeCreateTask}
                style={styles.closeButton}
              >
                <Text style={styles.closeButtonText}>×</Text>
              </Pressable>
            </View>

            <View style={styles.field}>
              <Text style={styles.fieldLabel}>Task name</Text>
              <TextInput
                accessibilityLabel="Task name"
                autoFocus
                onChangeText={(value) => {
                  setTitle(value);
                  setError("");
                }}
                onSubmitEditing={createTask}
                placeholder="e.g. Follow up with patient"
                placeholderTextColor="#8294a8"
                returnKeyType="done"
                style={styles.input}
                value={title}
              />
            </View>
            <View style={styles.formRow}>
              <View style={styles.field}>
                <Text style={styles.fieldLabel}>Assigned to</Text>
                <TextInput
                  accessibilityLabel="Assigned to"
                  onChangeText={setAssignee}
                  placeholder="you"
                  placeholderTextColor="#8294a8"
                  style={styles.input}
                  value={assignee}
                />
              </View>
              <View style={styles.field}>
                <Text style={styles.fieldLabel}>Due</Text>
                <TextInput
                  accessibilityLabel="Due date"
                  onChangeText={setDue}
                  placeholder="Today"
                  placeholderTextColor="#8294a8"
                  style={styles.input}
                  value={due}
                />
              </View>
            </View>
            <View style={styles.field}>
              <Text style={styles.fieldLabel}>Status</Text>
              <View style={styles.statusOptions}>
                {statuses.map((taskStatus) => (
                  <Pressable
                    key={taskStatus}
                    accessibilityRole="button"
                    accessibilityState={{ selected: status === taskStatus }}
                    onPress={() => setStatus(taskStatus)}
                    style={[
                      styles.statusOption,
                      status === taskStatus && styles.statusOptionSelected,
                    ]}
                  >
                    <Text
                      style={[
                        styles.statusOptionText,
                        status === taskStatus &&
                          styles.statusOptionTextSelected,
                      ]}
                    >
                      {taskStatus}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>
            {error ? <Text style={styles.errorText}>{error}</Text> : null}
            <View style={styles.actions}>
              <Pressable
                accessibilityRole="button"
                onPress={closeCreateTask}
                style={styles.secondaryButton}
              >
                <Text style={styles.secondaryButtonText}>Cancel</Text>
              </Pressable>
              <Pressable
                accessibilityRole="button"
                onPress={createTask}
                style={styles.primaryButton}
              >
                <Text style={styles.primaryButtonText}>Create task</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: "#f4f8fb" },
  safeArea: { flex: 1 },
  layout: { flex: 1, flexDirection: "row" },
  content: { flex: 1 },
  container: {
    width: "100%",
    maxWidth: MaxContentWidth,
    alignSelf: "center",
    padding: 26,
    flexGrow: 1,
  },
  containerMobile: { padding: 16 },
  pageHeader: {
    minHeight: 32,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 16,
    marginBottom: 26,
  },
  pageHeaderMobile: { alignItems: "flex-start" },
  title: { color: "#193553", fontSize: FontSizes.heading, fontWeight: "800" },
  primaryButton: {
    minHeight: 38,
    minWidth: 158,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 16,
    borderRadius: 7,
    backgroundColor: "#0a55b2",
  },
  primaryButtonText: { color: "#ffffff", fontSize: 10, fontWeight: "700" },
  board: {
    minHeight: 526,
    backgroundColor: "#ffffff",
    borderColor: "#dce5ee",
    borderWidth: 1,
    borderRadius: 9,
    padding: 22,
  },
  boardTitle: {
    color: "#29435f",
    fontSize: 12,
    fontWeight: "800",
    marginBottom: 4,
  },
  columns: { width: "100%", flexGrow: 1, gap: 28 },
  columnsMobile: { width: 744, flexGrow: 0 },
  column: { flex: 1, minWidth: 0 },
  columnHeader: {
    minHeight: 36,
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    paddingHorizontal: 8,
  },
  columnTitle: { color: "#29435f", fontSize: 12, fontWeight: "800" },
  taskCount: { color: "#8294a8", fontSize: 10 },
  taskCard: {
    minHeight: 62,
    justifyContent: "center",
    paddingHorizontal: 13,
    paddingVertical: 10,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#dce5ee",
    borderRadius: 8,
    backgroundColor: "#ffffff",
  },
  taskTitle: { color: "#29435f", fontSize: 10, fontWeight: "500" },
  taskMeta: { color: "#8294a8", fontSize: 9, marginTop: 7 },
  emptyColumn: {
    color: "#8294a8",
    fontSize: 10,
    paddingHorizontal: 8,
    paddingVertical: 12,
  },
  modalBackdrop: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
    backgroundColor: "rgba(17, 37, 58, 0.42)",
  },
  modalPanel: {
    width: "100%",
    maxWidth: 460,
    padding: 22,
    borderRadius: 9,
    borderWidth: 1,
    borderColor: "#dce5ee",
    backgroundColor: "#ffffff",
  },
  modalHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  modalTitle: { color: "#193553", fontSize: 18, fontWeight: "800" },
  closeButton: {
    width: 32,
    height: 32,
    alignItems: "center",
    justifyContent: "center",
  },
  closeButtonText: { color: "#8294a8", fontSize: 24, lineHeight: 28 },
  field: { flex: 1, marginBottom: 14 },
  fieldLabel: {
    color: "#29435f",
    fontSize: 10,
    fontWeight: "700",
    marginBottom: 6,
  },
  input: {
    minHeight: 40,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: "#dce5ee",
    borderRadius: 6,
    color: "#29435f",
    fontSize: 11,
    backgroundColor: "#ffffff",
  },
  formRow: { flexDirection: "row", gap: 12 },
  statusOptions: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  statusOption: {
    minHeight: 34,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 11,
    borderWidth: 1,
    borderColor: "#dce5ee",
    borderRadius: 6,
    backgroundColor: "#ffffff",
  },
  statusOptionSelected: { borderColor: "#0a55b2", backgroundColor: "#eaf2fc" },
  statusOptionText: { color: "#526a83", fontSize: 10 },
  statusOptionTextSelected: { color: "#0a55b2", fontWeight: "700" },
  errorText: { color: "#a43d35", fontSize: 10, marginTop: 2 },
  actions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    flexWrap: "wrap",
    gap: 10,
    marginTop: 10,
  },
  secondaryButton: {
    minHeight: 38,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: "#dce5ee",
    borderRadius: 7,
    backgroundColor: "#ffffff",
  },
  secondaryButtonText: { color: "#526a83", fontSize: 10, fontWeight: "700" },
});
