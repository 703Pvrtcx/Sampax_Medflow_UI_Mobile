import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  type PressableProps,
  type StyleProp,
  type TextInputProps,
  type TextStyle,
  type ViewStyle,
} from "react-native";

import { ReceptionistFontSizes } from "@/constants/theme";

type WorkspaceButtonProps = Omit<PressableProps, "children" | "style"> & {
  label: string;
  variant?: "primary" | "secondary";
  large?: boolean;
  style?: StyleProp<ViewStyle>;
  labelStyle?: StyleProp<TextStyle>;
};

export function WorkspaceButton({
  label,
  variant = "primary",
  large = false,
  style,
  labelStyle,
  ...props
}: WorkspaceButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      {...props}
      style={[
        styles.button,
        large && styles.largeButton,
        variant === "secondary" ? styles.secondaryButton : styles.primaryButton,
        style,
      ]}
    >
      <Text
        style={[
          styles.buttonLabel,
          large && styles.largeButtonLabel,
          variant === "secondary"
            ? styles.secondaryButtonLabel
            : styles.primaryButtonLabel,
          labelStyle,
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

export function WorkspaceInput({
  large = false,
  style,
  ...props
}: TextInputProps & { large?: boolean }) {
  return (
    <TextInput
      placeholderTextColor="#8294a8"
      {...props}
      style={[styles.input, large && styles.largeInput, style]}
    />
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 40,
    minWidth: 40,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 16,
    borderRadius: 7,
  },
  largeButton: { minHeight: 44, minWidth: 44 },
  primaryButton: { backgroundColor: "#0a55b2" },
  secondaryButton: {
    borderWidth: 1,
    borderColor: "#dce5ee",
    backgroundColor: "#ffffff",
  },
  buttonLabel: {
    fontSize: 12,
    fontWeight: "700",
  },
  largeButtonLabel: { fontSize: ReceptionistFontSizes.label },
  primaryButtonLabel: { color: "#ffffff" },
  secondaryButtonLabel: { color: "#0a55b2" },
  input: {
    minHeight: 40,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: "#dce5ee",
    borderRadius: 7,
    backgroundColor: "#ffffff",
    color: "#29435f",
    fontSize: 13,
  },
  largeInput: {
    minHeight: 44,
    fontSize: ReceptionistFontSizes.body,
  },
});
