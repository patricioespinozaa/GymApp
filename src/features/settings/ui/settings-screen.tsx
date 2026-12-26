import { router, type Href } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';

import { BackupSection } from '@/features/backup';
import { PlatesRow } from '@/features/plates';
import { useSetting, type Settings } from '@/shared/platform/settings';
import { space } from '@/shared/theme/tokens';
import { AppText } from '@/shared/ui/app-text';
import { ListRow } from '@/shared/ui/list-row';
import { Screen } from '@/shared/ui/screen';
import { ScreenHeader } from '@/shared/ui/screen-header';

import { settingTexts, text } from './text';

function SettingRow<Name extends keyof Settings>({ name, href }: { name: Name; href: Href }) {
  const { title, option } = settingTexts[name];
  return (
    <ListRow title={title} detail={option(useSetting(name))} onPress={() => router.push(href)} />
  );
}

export function SettingsScreen() {
  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.scroll}>
        <ScreenHeader title={text.title} onBack={router.back} />
        <View style={styles.sections}>
          <View>
            <AppText variant="heading" accessibilityRole="header">
              {text.training}
            </AppText>
            <SettingRow name="weightUnit" href="/settings/unit" />
            <SettingRow name="restSeconds" href="/settings/rest" />
            <PlatesRow />
            <SettingRow name="theme" href="/settings/theme" />
          </View>
          <BackupSection />
        </View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  scroll: { paddingBottom: space.xl },
  sections: { gap: space.xl, paddingHorizontal: space.l },
});
