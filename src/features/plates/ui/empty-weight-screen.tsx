import { router } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';

import { WEIGHT } from '@/shared/lib/number-entry';
import { formatWeight, readWeight } from '@/shared/lib/weight';
import { useSetting } from '@/shared/platform/settings';
import { useDatabase, useStored } from '@/shared/platform/stored';
import { space } from '@/shared/theme/tokens';
import { AppText } from '@/shared/ui/app-text';
import { Button } from '@/shared/ui/button';
import { NumberPad, ValueField } from '@/shared/ui/number-pad';
import { Screen } from '@/shared/ui/screen';
import { ScreenHeader } from '@/shared/ui/screen-header';
import { trySave } from '@/shared/ui/try-save';
import { useNumberEntry } from '@/shared/ui/use-number-entry';

import { getEmptyWeights, saveEmptyWeight } from '../data/plate-store';
import type { Implement } from '../domain/plates';
import { implementNames, text } from './text';

/** What the bar or a dumbbell weighs without plates. */
export function EmptyWeightScreen({ kind }: { kind: Implement }) {
  const db = useDatabase();
  const unit = useSetting('weightUnit');
  const saved = useStored(getEmptyWeights)[kind];
  const { values, press } = useNumberEntry(
    { weight: formatWeight(saved, unit) },
    'weight',
    { weight: WEIGHT },
  );
  const save = () => {
    const weightKg = readWeight(values.weight, unit, saved || null);
    if (trySave(() => saveEmptyWeight(db, kind, weightKg))) router.back();
  };
  return (
    <Screen
      footer={
        <>
          <NumberPad decimals onKey={press} />
          <Button label={text.save} onPress={save} />
        </>
      }
    >
      <ScrollView>
        <ScreenHeader title={implementNames[kind]} onBack={router.back} compact />
        <View style={styles.form}>
          <View style={styles.row}>
            <ValueField
              label={text.emptyWeight}
              value={values.weight}
              unit={unit}
              active
              onPress={() => {}}
            />
          </View>
          <AppText variant="caption" color="inkMuted">
            {text.emptyDetail}
          </AppText>
        </View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  form: { gap: space.m, padding: space.l },
  row: { flexDirection: 'row' },
});
