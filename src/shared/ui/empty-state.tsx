import { StyleSheet, View } from 'react-native';

import { space } from '@/shared/theme/tokens';
import { useTheme } from '@/shared/theme/use-theme';

import { AppText } from './app-text';
import { Button } from './button';

interface Props {
  title: string;
  detail?: string;
  /** Label of the button that fixes it. */
  action?: string;
  onAction?: () => void;
}

/** What a view says when it has nothing to show, next to the thumb. */
export function EmptyState({ title, detail, action, onAction }: Props) {
  const { colors } = useTheme();
  return (
    <View style={[styles.state, { backgroundColor: colors.bg }]}>
      <AppText variant="title" accessibilityRole="header">
        {title}
      </AppText>
      {detail && <AppText color="inkMuted">{detail}</AppText>}
      {action && onAction && (
        <View style={styles.action}>
          <Button label={action} onPress={onAction} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  state: {
    flexGrow: 1,
    gap: space.m,
    justifyContent: 'flex-end',
    paddingBottom: space.xl,
    paddingHorizontal: space.l,
  },
  action: { paddingTop: space.m },
});
