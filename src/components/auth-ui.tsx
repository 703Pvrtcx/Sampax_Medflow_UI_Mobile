import { useState, type ReactNode } from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  type PressableProps,
  type StyleProp,
  type TextInputProps,
  type TextProps,
  type TextStyle,
  type ViewStyle,
} from "react-native";

import { Fonts } from "@/constants/theme";

export const AuthColors = {
  primary: "#0751aa",
  primaryText: "#0a55b2",
  heading: "#193553",
  body: "#29435f",
  muted: "#8294a8",
  border: "#dce5ee",
  placeholder: "#8294a8",
  white: "#ffffff",
} as const;

type AuthTextVariant =
  | "brand"
  | "hero"
  | "heading"
  | "body"
  | "small"
  | "label"
  | "button"
  | "caption"
  | "link";

type AuthTextProps = Omit<TextProps, "style"> & {
  children: ReactNode;
  variant?: AuthTextVariant;
  color?: string;
  style?: StyleProp<TextStyle>;
};

export function AuthText({
  children,
  variant = "body",
  color = AuthColors.heading,
  style,
  ...textProps
}: AuthTextProps) {
  return (
    <Text
      {...textProps}
      style={[styles.text, textVariants[variant], { color }, style]}
    >
      {children}
    </Text>
  );
}

type AuthBrandProps = {
  onPress?: PressableProps["onPress"];
  inverted?: boolean;
};

export function AuthBrand({ onPress, inverted = false }: AuthBrandProps) {
  return (
    <Pressable
      accessibilityLabel="MedFlow home"
      accessibilityRole="button"
      onPress={onPress}
      style={styles.brand}
    >
      <View style={styles.brandMark}>
        <View style={styles.brandMarkVertical} />
        <View style={styles.brandMarkHorizontal} />
      </View>
      <AuthText
        variant="brand"
        color={inverted ? AuthColors.white : AuthColors.heading}
      >
        MedFlow
      </AuthText>
    </Pressable>
  );
}

type AuthInputProps = TextInputProps & {
  label: string;
};

type AuthCodeInputProps = {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  length?: number;
};

export function AuthCodeInput({
  label,
  value,
  onChangeText,
  length = 6,
}: AuthCodeInputProps) {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View style={styles.field}>
      <AuthText variant="label" color={AuthColors.body}>
        {label}
      </AuthText>
      <View style={styles.codeInputContainer}>
        <View
          accessibilityElementsHidden
          importantForAccessibility="no-hide-descendants"
          pointerEvents="none"
          style={styles.codeSlots}
        >
          {Array.from({ length }, (_, index) => {
            const isActive = isFocused && index === Math.min(value.length, length - 1);
            return (
              <View
                key={index}
                style={[
                  styles.codeSlot,
                  isActive && styles.codeSlotActive,
                ]}
              >
                <Text style={styles.codeDigit}>{value[index] ?? ""}</Text>
              </View>
            );
          })}
        </View>
        <TextInput
          accessibilityLabel={label}
          accessibilityHint={`${length}-digit verification code`}
          autoComplete="one-time-code"
          caretHidden
          keyboardType="number-pad"
          maxLength={length}
          onBlur={() => setIsFocused(false)}
          onChangeText={(text) =>
            onChangeText(text.replace(/\D/g, "").slice(0, length))
          }
          onFocus={() => setIsFocused(true)}
          selectionColor="transparent"
          style={styles.codeInputOverlay}
          textContentType="oneTimeCode"
          underlineColorAndroid="transparent"
          value={value}
        />
      </View>
    </View>
  );
}

export function AuthInput({
  label,
  style,
  autoCapitalize = "none",
  ...inputProps
}: AuthInputProps) {
  return (
    <View style={styles.field}>
      <AuthText variant="label" color={AuthColors.body}>
        {label}
      </AuthText>
      <TextInput
        accessibilityLabel={label}
        autoCapitalize={autoCapitalize}
        placeholderTextColor={AuthColors.placeholder}
        selectionColor={AuthColors.primary}
        style={[styles.input, style]}
        {...inputProps}
      />
    </View>
  );
}

type AuthButtonProps = {
  label: string;
  onPress?: PressableProps["onPress"];
  variant?: "primary" | "outline";
  style?: StyleProp<ViewStyle>;
  disabled?: boolean;
};

export function AuthButton({
  label,
  onPress,
  variant = "primary",
  style,
  disabled = false,
}: AuthButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        variant === "primary" ? styles.primaryButton : styles.outlineButton,
        pressed && !disabled && styles.buttonPressed,
        disabled && styles.buttonDisabled,
        style,
      ]}
    >
      <AuthText
        variant="button"
        color={variant === "primary" ? AuthColors.white : AuthColors.primaryText}
      >
        {label}
      </AuthText>
    </Pressable>
  );
}

type AuthCheckboxProps = {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
};

export function AuthCheckbox({
  label,
  checked,
  onChange,
}: AuthCheckboxProps) {
  return (
    <Pressable
      accessibilityLabel={label}
      accessibilityRole="checkbox"
      accessibilityState={{ checked }}
      onPress={() => onChange(!checked)}
      style={styles.checkbox}
    >
      <View style={[styles.checkboxBox, checked && styles.checkboxBoxChecked]}>
        {checked && <Text style={styles.checkmark}>✓</Text>}
      </View>
      <AuthText variant="small" color={AuthColors.muted}>
        {label}
      </AuthText>
    </Pressable>
  );
}

const textVariants = StyleSheet.create({
  brand: { fontSize: 26, fontWeight: "800" },
  hero: { fontSize: 25, fontWeight: "800", lineHeight: 32 },
  heading: { fontSize: 26, fontWeight: "700", lineHeight: 34 },
  body: { fontSize: 16, lineHeight: 24 },
  small: { fontSize: 14, lineHeight: 20 },
  label: { fontSize: 14, lineHeight: 20, fontWeight: "600" },
  button: { fontSize: 16, lineHeight: 22, fontWeight: "700" },
  caption: { fontSize: 12, lineHeight: 18 },
  link: { fontSize: 14, lineHeight: 20, fontWeight: "600" },
});

const styles = StyleSheet.create({
  brand: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },
  brandMark: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: "#ffd21f",
    borderWidth: 1,
    borderColor: AuthColors.white,
    alignItems: "center",
    justifyContent: "center",
  },
  brandMarkVertical: {
    position: "absolute",
    width: 5,
    height: 26,
    backgroundColor: "#0a4fa8",
  },
  brandMarkHorizontal: {
    width: 26,
    height: 5,
    backgroundColor: "#0a4fa8",
  },
  text: {
    fontFamily: Fonts.sans,
  },
  field: {
    gap: 7,
  },
  codeInputContainer: {
    position: "relative",
    minHeight: 52,
  },
  codeSlots: {
    ...StyleSheet.absoluteFillObject,
    flexDirection: "row",
    gap: 10,
  },
  codeSlot: {
    flex: 1,
    minWidth: 0,
    borderWidth: 1,
    borderColor: AuthColors.border,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: AuthColors.white,
  },
  codeSlotActive: {
    borderColor: AuthColors.primary,
    borderWidth: 2,
  },
  codeDigit: {
    color: AuthColors.heading,
    fontFamily: Fonts.sans,
    fontSize: 20,
    fontWeight: "600",
  },
  codeInputOverlay: {
    ...StyleSheet.absoluteFillObject,
    opacity: 0,
    zIndex: 1,
    color: "transparent",
  },
  input: {
    minHeight: 48,
    borderColor: AuthColors.border,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 14,
    color: AuthColors.body,
    fontFamily: Fonts.sans,
    fontSize: 16,
  },
  button: {
    minHeight: 48,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 16,
  },
  primaryButton: {
    backgroundColor: AuthColors.primary,
  },
  outlineButton: {
    backgroundColor: AuthColors.white,
    borderColor: AuthColors.primaryText,
    borderWidth: 1,
  },
  buttonPressed: {
    opacity: 0.82,
  },
  buttonDisabled: {
    opacity: 0.55,
  },
  checkbox: {
    minHeight: 44,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  checkboxBox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: AuthColors.muted,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: AuthColors.white,
  },
  checkboxBoxChecked: {
    backgroundColor: AuthColors.primary,
    borderColor: AuthColors.primary,
  },
  checkmark: {
    color: AuthColors.white,
    fontSize: 14,
    lineHeight: 18,
    fontWeight: "700",
  },
});
