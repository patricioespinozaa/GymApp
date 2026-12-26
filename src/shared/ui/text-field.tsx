import { StyleSheet, TextInput, View } from 'react-native';

import { radius, size, space, type } from '@/shared/theme/tokens';
import { useTheme } from '@/shared/theme/use-theme';

import { AppText } from './app-text';
import { FieldError } from './field-error';

interface Props {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  /** What to change. */
  error?: string;
  autoFocus?: boolean;
  onSubmit?: () => void;
}

/** Short text with its name above. */
export function TextField({
  label,
  value,
  onChange,
  placeholder,
  error,
  autoFocus,
  onSubmit,
}: Props) {
  const { colors } = useTheme();
  return (
    <View style={styles.field}>
      <AppText variant="label">{label}</AppText>
      <TextInput
        accessibilityLabel={label}
        autoCapitalize="sentences"
        autoFocus={autoFocus}
        maxLength={80}
        onChangeText={onChange}
        onSubmitEditing={onSubmit}
        placeholder={placeholder}
        placeholderTextColor={colors.inkMuted}
        returnKeyType="done"
        selectionColor={colors.accentInk}
        style={[
          styles.input,
          {
            backgroundColor: colors.surfaceRaised,
            borderColor: error ? colors.danger : colors.control,
            color: colors.ink,
          },
        ]}
        value={value}
      />
      {error && <FieldError message={error} />}
    </View>
  );
}

const styles = StyleSheet.create({
  field: { gap: space.s },
  // No line height: Android cuts the text of an input that has one.
  input: {
    borderRadius: radius.m,
    borderWidth: 1,
    fontFamily: type.body.fontFamily,
    fontSize: type.body.fontSize,
    minHeight: size.touchMain,
    paddingHorizontal: space.l,
    paddingVertical: space.s,
  },
});
