import { router } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';

import {
  saveSetting,
  settingOptions,
  useSetting,
  type Settings,
} from '@/shared/platform/settings';
import { useDatabase } from '@/shared/platform/stored';
import { space } from '@/shared/theme/tokens';
import { AppText } from '@/shared/ui/app-text';
import { Screen } from '@/shared/ui/screen';
import { ScreenHeader } from '@/shared/ui/screen-header';
import { SelectRow } from '@/shared/ui/select-row';
import { trySave } from '@/shared/ui/try-save';

import { settingTexts } from './text';

/** The options of a setting. Pressing one saves it. */
export function ChoiceScreen<Name extends keyof Settings>({ setting }: { setting: Name }) {
  const db = useDatabase();
  const chosen = useSetting(setting);
  const { title, detail, option } = settingTexts[setting];
  const options: readonly Settings[Name][] = settingOptions[setting];
  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.scroll}>
        <ScreenHeader title={title} onBack={router.back} />
        <View style={styles.margin}>
          <AppText color="inkMuted">{detail}</AppText>
          <View accessibilityRole="radiogroup">
            {options.map((value) => (
              <SelectRow
                key={value}
                title={option(value)}
                selected={value === chosen}
                single
                onToggle={() => trySave(() => saveSetting(db, setting, value))}
              />
            ))}
          </View>
        </View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  scroll: { paddingBottom: space.xl },
  margin: { gap: space.s, paddingHorizontal: space.l },
});
