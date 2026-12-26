import { Pressable, StyleSheet } from 'react-native';

import { radius, size, space, type ColorName } from '@/shared/theme/tokens';
import { useTheme } from '@/shared/theme/use-theme';

import { AppText } from './app-text';
import { Icon, type IconName } from './icon';

type Kind = 'primary' | 'secondary' | 'quiet' | 'danger';

const looks: Record<Kind, { ground?: ColorName; pressed: ColorName; ink: ColorName }> = {
  primary: { ground: 'accent', pressed: 'accent', ink: 'onAccent' },
  secondary: { ground: 'surfaceRaised', pressed: 'surface', ink: 'ink' },
  quiet: { pressed: 'surface', ink: 'ink' },
  danger: { pressed: 'surface', ink: 'danger' },
};

interface ButtonProps {
  /** A verb that says what happens. */
  label: string;
  onPress: () => void;
  /** `primary` is the main action: one per screen. */
  kind?: Kind;
  icon?: IconName;
  disabled?: boolean;
  /** Use it when the label alone does not say enough, such as "−15". */
  accessibilityLabel?: string;
}

export function Button({
  label,
  onPress,
  kind = 'primary',
  icon,
  disabled = false,
  accessibilityLabel,
}: ButtonProps) {
  const { colors } = useTheme();
  const look = looks[kind];
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        kind === 'primary' && styles.main,
        look.ground && { backgroundColor: colors[look.ground] },
        pressed && { backgroundColor: colors[look.pressed] },
        pressed && kind === 'primary' && styles.dimmed,
        disabled && styles.disabled,
      ]}
    >
      {icon && <Icon name={icon} color={look.ink} size={20} />}
      <AppText variant="label" color={look.ink} style={styles.label}>
        {label}
      </AppText>
    </Pressable>
  );
}

interface IconButtonProps {
  icon: IconName;
  /** Read by the screen reader, since there is no text. */
  accessibilityLabel: string;
  onPress: () => void;
  disabled?: boolean;
}

export function IconButton({
  icon,
  accessibilityLabel,
  onPress,
  disabled = false,
}: IconButtonProps) {
  const { colors } = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.icon,
        pressed && { backgroundColor: colors.surface },
        disabled && styles.disabled,
      ]}
    >
      <Icon name={icon} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    borderRadius: radius.m,
    flexDirection: 'row',
    gap: space.s,
    justifyContent: 'center',
    minHeight: size.touch,
    minWidth: size.touch,
    paddingHorizontal: space.l,
    paddingVertical: space.m,
  },
  main: { minHeight: size.touchMain },
  dimmed: { opacity: 0.8 },
  disabled: { opacity: 0.5 },
  label: { flexShrink: 1, textAlign: 'center' },
  icon: {
    alignItems: 'center',
    borderRadius: radius.m,
    height: size.touch,
    justifyContent: 'center',
    width: size.touch,
  },
});
