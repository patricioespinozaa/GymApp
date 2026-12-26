import { File, Paths } from 'expo-file-system';
import { shareAsync } from 'expo-sharing';

import { fileName, type Backup } from '../domain/backup';

/** Writes a file that only the app sees. Returns its address. */
export function writeBackupFile(backup: Backup): string {
  const file = new File(Paths.cache, fileName(backup.exportedAt));
  file.create({ overwrite: true });
  file.writeSync(JSON.stringify(backup));
  return file.uri;
}

/** Asks where to send the file. It cannot tell whether it was sent. */
export function shareBackupFile(uri: string, title: string): Promise<void> {
  return shareAsync(uri, { mimeType: 'application/json', dialogTitle: title });
}

/** Content of the file that the user picks. `null` if they pick none. */
export async function pickBackupFile(): Promise<string | null> {
  // Of any type: some apps lose the one of a JSON file.
  const { result } = await File.pickFileAsync();
  return result && result.text();
}
