import { Text, type TextProps } from 'react-native';

import { type, type ColorName, type TextVariant } from '@/shared/theme/tokens';
import { useTheme } from '@/shared/theme/use-theme';

interface Props extends TextProps {
  variant?: TextVariant;
  color?: ColorName;
}

/**
 * How many times the largest styles can grow with the text size of the phone. They are
 * readable already, and would push out what is next to them. The rest has no limit.
 */
const growth: Partial<Record<TextVariant, number>> = {
  numeralXl: 1,
  numeralL: 1.3,
  numeralM: 1.3,
  title: 1.5,
};

/** Text of the design system. Every text of the app goes through it. */
export function AppText({ variant = 'body', color = 'ink', style, ...props }: Props) {
  const { colors } = useTheme();
  return (
    <Text
      maxFontSizeMultiplier={growth[variant]}
      {...props}
      style={[type[variant], { color: colors[color] }, style]}
    />
  );
}
