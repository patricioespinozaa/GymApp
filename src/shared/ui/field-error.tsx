import { StyleSheet, View } from 'react-native';

import { space } from '@/shared/theme/tokens';

import { AppText } from './app-text';
import { Icon } from './icon';

/** What to change in a form. A screen reader says it when it appears. */
export function FieldError({ message }: { message: string }) {
  return (
    <View accessibilityRole="alert" accessibilityLiveRegion="polite" style={styles.error}>
      <Icon name="alert" color="danger" size={20} />
      <AppText variant="caption" color="danger" style={styles.words}>
        {message}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  error: { alignItems: 'center', flexDirection: 'row', gap: space.s },
  words: { flex: 1 },
});
