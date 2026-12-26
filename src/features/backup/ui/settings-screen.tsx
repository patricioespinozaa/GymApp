import { router } from 'expo-router';
import { useRef, useState } from 'react';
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

/** Long enough to draw what is going on, because the database stops the app while it works. */
const drawn = () => new Promise((resolve) => setTimeout(resolve, 50));

export function SettingsScreen() {
  const db = useDatabase();
  const last = useStored(lastBackupAt);
  const [openedAt] = useState(Date.now);
  const [busy, setBusy] = useState<'export' | 'import' | null>(null);
  const running = useRef(false);

  /** Runs one at a time: Android refuses to share or pick twice at once. */
  const run = async (what: 'export' | 'import', task: () => Promise<void>) => {
    if (running.current) return;
    running.current = true;
    setBusy(what);
    try {
      await task();
    } catch (error) {
      console.error(error);
      if (what === 'export') say(text.exportFailed, text.exportFailedDetail);
      else say(text.importFailed, text.importFailedDetail);
    }
    running.current = false;
    setBusy(null);
  };

  const exportAll = async () => {
    await drawn();
    const now = Date.now();
    await shareBackupFile(writeBackupFile(createBackup(db, now)), text.share);
    saveLastBackup(db, now);
  };

  const restore = async (backup: Backup) => {
    await drawn();
    restoreBackup(db, backup);
    say(text.imported, text.importedDetail(currentContents(db)));
  };

  const importFile = async () => {
    const content = await pickBackupFile();
    if (content === null) return;
    const backup = readBackup(content, migrations.length);
    if (typeof backup === 'string') {
      say(text.importFailed, text.problems[backup]);
      return;
    }
    const date = shortDate(backup.exportedAt, openedAt);
    Alert.alert(text.confirm, text.confirmDetail(date, contentsOf(backup), currentContents(db)), [
      { text: text.cancel, style: 'cancel' },
      {
        text: text.replace,
        style: 'destructive',
        onPress: () => void run('import', () => restore(backup)),
      },
    ]);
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
            detail={
              busy === 'export'
                ? text.exporting
                : text.last(last === null ? null : shortDate(last, openedAt))
            }
            icon="export"
            onPress={() => void run('export', exportAll)}
          />
          <ListRow
            title={text.import}
            detail={busy === 'import' ? text.importing : text.importDetail}
            icon="import"
            onPress={() => void run('import', importFile)}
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
