import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, ScrollView, StyleSheet, View } from 'react-native';

import { shortDate } from '@/shared/lib/dates';
import { migrations } from '@/shared/platform/migrations';
import { useDatabase, useStored } from '@/shared/platform/stored';
import { space } from '@/shared/theme/tokens';
import { AppText } from '@/shared/ui/app-text';
import { ListRow } from '@/shared/ui/list-row';
import { Screen } from '@/shared/ui/screen';
import { ScreenHeader } from '@/shared/ui/screen-header';

import { pickBackupFile, shareBackupFile, writeBackupFile } from '../data/backup-file';
import {
  createBackup,
  currentContents,
  lastBackupAt,
  restoreBackup,
  saveLastBackup,
} from '../data/backup-store';
import { contentsOf, readBackup, type Backup } from '../domain/backup';
import { text } from './text';

const say = (title: string, detail: string) => Alert.alert(title, detail, [{ text: text.ok }]);

export function SettingsScreen() {
  const db = useDatabase();
  const last = useStored(lastBackupAt);
  const [openedAt] = useState(Date.now);

  const exportAll = async () => {
    try {
      const now = Date.now();
      const uri = writeBackupFile(createBackup(db, now));
      saveLastBackup(db, now);
      await shareBackupFile(uri, text.share);
    } catch (error) {
      console.error(error);
      say(text.exportFailed, text.exportFailedDetail);
    }
  };

  const restore = (backup: Backup) => {
    try {
      restoreBackup(db, backup);
      say(text.imported, text.importedDetail(contentsOf(backup)));
    } catch (error) {
      console.error(error);
      say(text.importFailed, text.importFailedDetail);
    }
  };

  const importFile = async () => {
    try {
      const content = await pickBackupFile();
      if (content === null) return;
      const backup = readBackup(content, migrations.length);
      if (typeof backup === 'string') {
        say(text.importFailed, text.problems[backup]);
        return;
      }
      const date = shortDate(backup.exportedAt, openedAt);
      Alert.alert(
        text.confirm,
        text.confirmDetail(date, contentsOf(backup), currentContents(db)),
        [
          { text: text.cancel, style: 'cancel' },
          { text: text.replace, style: 'destructive', onPress: () => restore(backup) },
        ],
      );
    } catch (error) {
      console.error(error);
      say(text.importFailed, text.importFailedDetail);
    }
  };

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.scroll}>
        <ScreenHeader title={text.title} onBack={router.back} />
        <View style={styles.margin}>
          <AppText variant="heading" accessibilityRole="header">
            {text.backup}
          </AppText>
          <AppText color="inkMuted">{text.detail}</AppText>
          <ListRow
            title={text.export}
            detail={text.last(last === null ? null : shortDate(last, openedAt))}
            icon="export"
            onPress={exportAll}
          />
          <ListRow
            title={text.import}
            detail={text.importDetail}
            icon="import"
            onPress={importFile}
          />
        </View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  scroll: { paddingBottom: space.xl },
  margin: { gap: space.xs, paddingHorizontal: space.l },
});
