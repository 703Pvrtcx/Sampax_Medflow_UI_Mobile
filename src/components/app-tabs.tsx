import { NativeTabs } from 'expo-router/unstable-native-tabs';
import { useColorScheme } from 'react-native';

import { useMockUser } from '@/components/mock-user-context';
import { Colors } from '@/constants/theme';

export default function AppTabs() {
  const { role } = useMockUser();
  const scheme = useColorScheme();
  const colors = Colors[scheme === 'unspecified' ? 'light' : scheme];

  return (
    <NativeTabs
      backgroundColor={colors.background}
      indicatorColor={colors.backgroundElement}
      labelStyle={{ selected: { color: colors.text } }}>
      <NativeTabs.Trigger name="dashboard">
        <NativeTabs.Trigger.Label>
          {role === 'Patient' ? 'Home' : 'Dashboard'}
        </NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          src={require('@/assets/images/tabIcons/home.png')}
          renderingMode="template"
        />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="appointments">
        <NativeTabs.Trigger.Label>Appointments</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          src={require('@/assets/images/tabIcons/explore.png')}
          renderingMode="template"
        />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="add-medical-aid" hidden />
      <NativeTabs.Trigger name="appointment-details" hidden />
      <NativeTabs.Trigger name="audit-logs" hidden />
      <NativeTabs.Trigger name="claim-detail" hidden />
      <NativeTabs.Trigger name="clinical-notes" hidden />
      <NativeTabs.Trigger name="consent-management" hidden />
      <NativeTabs.Trigger name="consultations" hidden />
      <NativeTabs.Trigger name="diagnoses" hidden />
      <NativeTabs.Trigger name="documents" hidden />
      <NativeTabs.Trigger name="medical-aid-detail" hidden />
      <NativeTabs.Trigger name="medical-aids" hidden />
      <NativeTabs.Trigger name="medications" hidden />
      <NativeTabs.Trigger name="membership-details" hidden />
      <NativeTabs.Trigger name="messages" hidden />
      <NativeTabs.Trigger name="notifications" hidden />
      <NativeTabs.Trigger name="patient-documents" hidden />
      <NativeTabs.Trigger name="patient-profile" hidden />
      <NativeTabs.Trigger name="patients" hidden />
      <NativeTabs.Trigger name="register-patient" hidden />
      <NativeTabs.Trigger name="register-practice" hidden />
      <NativeTabs.Trigger name="reports" hidden />
      <NativeTabs.Trigger name="tasks" hidden />
      <NativeTabs.Trigger name="users-roles" hidden />
      <NativeTabs.Trigger name="claims">
        <NativeTabs.Trigger.Label>Claims</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="profile">
        <NativeTabs.Trigger.Label>Profile</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
