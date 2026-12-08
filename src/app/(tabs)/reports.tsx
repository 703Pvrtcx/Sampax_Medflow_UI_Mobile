import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { DashboardSection } from "@/components/dashboard-section";

const filterOptions = {
  date: ["Last 30 days", "This month", "Last 90 days"],
  practice: ["All branches", "Johannesburg", "Cape Town"],
  report: ["Claims performance", "Revenue summary", "Appointment activity"],
};

const claimStatuses = [
  { label: "Submitted", count: 18 },
  { label: "Accepted", count: 31 },
  { label: "Rejected", count: 3 },
  { label: "Resubmitted", count: 2 },
];

export default function ReportsScreen() {
  const [date, setDate] = useState(filterOptions.date[0]);
  const [practice, setPractice] = useState(filterOptions.practice[0]);
  const [report, setReport] = useState(filterOptions.report[0]);
  const [runLabel, setRunLabel] = useState("");

  function cycleFilter<K extends keyof typeof filterOptions>(
    key: K,
    value: (typeof filterOptions)[K][number],
    update: (next: (typeof filterOptions)[K][number]) => void,
  ) {
    const options = filterOptions[key];
    const nextIndex = (options.indexOf(value) + 1) % options.length;
    update(options[nextIndex]);
    setRunLabel("");
  }

  return (
    <DashboardSection active="Reports" title="Reports & Analytics">
      <View style={styles.filtersPanel}>
        <Text style={styles.panelTitle}>Report filters</Text>
        <View style={styles.filterRow}>
          <FilterButton
            label="Date range"
            value={date}
            onPress={() => cycleFilter("date", date, setDate)}
          />
          <FilterButton
            label="Practice"
            value={practice}
            onPress={() => cycleFilter("practice", practice, setPractice)}
          />
          <FilterButton
            label="Report"
            value={report}
            onPress={() => cycleFilter("report", report, setReport)}
          />
          <Pressable
            accessibilityRole="button"
            onPress={() => setRunLabel(`${report} · ${date} · ${practice}`)}
            style={styles.runButton}
          >
            <Text style={styles.runButtonText}>Run report</Text>
          </Pressable>
        </View>
        {runLabel ? (
          <Text accessibilityLiveRegion="polite" style={styles.runLabel}>
            Showing: {runLabel}
          </Text>
        ) : null}
      </View>

      <View style={styles.resultsRow}>
        <View style={styles.resultPanel}>
          <Text style={styles.panelTitle}>Claims by status</Text>
          {claimStatuses.map((item) => (
            <View key={item.label} style={styles.chartRow}>
              <Text style={styles.chartLabel}>{item.label}</Text>
              <View style={styles.barTrack}>
                <View
                  style={[styles.bar, { width: `${(item.count / 31) * 100}%` }]}
                />
              </View>
              <Text style={styles.chartCount}>{item.count}</Text>
            </View>
          ))}
        </View>

        <View style={styles.resultPanel}>
          <Text style={styles.panelTitle}>Revenue & collections</Text>
          <Metric label="Billed" value="R 124,500" />
          <Metric label="Paid" value="R 98,200" />
          <Metric label="Outstanding" value="R 26,300" />
          <Metric label="Average days" value="12.4" />
        </View>
      </View>
    </DashboardSection>
  );
}

function FilterButton({
  label,
  value,
  onPress,
}: {
  label: string;
  value: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${label}: ${value}. Change filter`}
      onPress={onPress}
      style={styles.filterField}
    >
      <Text style={styles.filterLabel}>{label}</Text>
      <View style={styles.filterValueRow}>
        <Text numberOfLines={1} style={styles.filterValue}>
          {value}
        </Text>
        <Text style={styles.chevron}>⌄</Text>
      </View>
    </Pressable>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.metricRow}>
      <Text style={styles.metricLabel}>{label}</Text>
      <Text style={styles.metricValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  filtersPanel: {
    padding: 14,
    marginTop: 24,
    borderWidth: 1,
    borderColor: "#dce5ee",
    borderRadius: 9,
    backgroundColor: "#ffffff",
  },
  panelTitle: { color: "#29435f", fontSize: 12, fontWeight: "800" },
  filterRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    flexWrap: "wrap",
    gap: 12,
    paddingHorizontal: 8,
    paddingTop: 8,
  },
  filterField: {
    flex: 1,
    minWidth: 150,
    minHeight: 52,
    justifyContent: "center",
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: "#dce5ee",
    borderRadius: 6,
  },
  filterLabel: { marginBottom: 4, color: "#8294a8", fontSize: 9 },
  filterValueRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 6,
  },
  filterValue: { color: "#29435f", fontSize: 10 },
  chevron: { color: "#8294a8", fontSize: 14 },
  runButton: {
    minHeight: 38,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 16,
    borderRadius: 7,
    backgroundColor: "#0a55b2",
  },
  runButtonText: { color: "#ffffff", fontSize: 10, fontWeight: "700" },
  runLabel: {
    marginTop: 10,
    marginHorizontal: 8,
    color: "#526a83",
    fontSize: 10,
  },
  resultsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 18,
    marginTop: 22,
  },
  resultPanel: {
    flex: 1,
    flexBasis: 320,
    minHeight: 360,
    padding: 14,
    borderWidth: 1,
    borderColor: "#dce5ee",
    borderRadius: 9,
    backgroundColor: "#ffffff",
  },
  chartRow: {
    minHeight: 56,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 8,
  },
  chartLabel: { width: 86, color: "#29435f", fontSize: 10 },
  barTrack: { flex: 1, height: 14, justifyContent: "center" },
  bar: {
    height: 14,
    minWidth: 12,
    borderRadius: 7,
    backgroundColor: "#2871ce",
  },
  chartCount: {
    width: 24,
    color: "#29435f",
    fontSize: 10,
    fontWeight: "700",
    textAlign: "right",
  },
  metricRow: {
    minHeight: 56,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    paddingHorizontal: 8,
  },
  metricLabel: { color: "#29435f", fontSize: 10 },
  metricValue: { color: "#29435f", fontSize: 14, fontWeight: "800" },
});
