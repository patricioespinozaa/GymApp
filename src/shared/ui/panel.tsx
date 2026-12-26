import { useId, type ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import Svg, { Defs, LinearGradient, RadialGradient, Rect, Stop } from 'react-native-svg';

import { lit, radius } from '@/shared/theme/tokens';
import { LitContext, useTheme } from '@/shared/theme/use-theme';

interface Props {
  children: ReactNode;
  /** Space inside it. */
  style?: StyleProp<ViewStyle>;
}

/** Groups what belongs together. */
export function Panel({ children, style }: Props) {
  const { colors } = useTheme();
  return <View style={[styles.panel, { backgroundColor: colors.surface }, style]}>{children}</View>;
}

/** Panel with a strip of light on top, for what to do now. One per view. */
export function LitPanel({ children, style }: Props) {
  const { scheme } = useTheme();
  const { ground, glow, strength, strip } = lit[scheme];
  // The web version shares the ids of every drawing on the page.
  const id = useId().replace(/\W/g, '');
  return (
    <View testID="lit-panel" style={[styles.panel, { backgroundColor: ground[1] }, style]}>
      <View pointerEvents="none" style={StyleSheet.absoluteFill}>
        <Svg width="100%" height="100%">
          <Defs>
            <LinearGradient id={`ground${id}`} x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor={ground[0]} />
              <Stop offset="0.45" stopColor={ground[1]} />
              <Stop offset="1" stopColor={ground[2]} />
            </LinearGradient>
            <RadialGradient id={`glow${id}`} cx="0.5" cy="0" r="1">
              <Stop offset="0" stopColor={glow} stopOpacity={strength} />
              <Stop offset="0.7" stopColor={glow} stopOpacity={0} />
            </RadialGradient>
          </Defs>
          <Rect width="100%" height="100%" fill={`url(#ground${id})`} />
          <Rect width="100%" height="100%" fill={`url(#glow${id})`} />
        </Svg>
      </View>
      <View
        style={[
          styles.strip,
          { backgroundColor: strip, boxShadow: `0px 0px 20px 4px ${strip}8C` },
        ]}
      />
      <LitContext value>{children}</LitContext>
    </View>
  );
}

const styles = StyleSheet.create({
  panel: { borderRadius: radius.l, overflow: 'hidden' },
  strip: {
    borderBottomLeftRadius: 3,
    borderBottomRightRadius: 3,
    height: 3,
    left: 28,
    position: 'absolute',
    right: 28,
    top: 0,
  },
});
