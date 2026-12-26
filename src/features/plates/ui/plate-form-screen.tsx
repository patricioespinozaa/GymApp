import { router } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { parseEntry, WEIGHT, type NumberFormat } from '@/shared/lib/number-entry';
import { formatWeight, readWeight } from '@/shared/lib/weight';
import { useSetting } from '@/shared/platform/settings';
import { useDatabase, useStored } from '@/shared/platform/stored';
import { space } from '@/shared/theme/tokens';
import { Button, IconButton } from '@/shared/ui/button';
import { EmptyState } from '@/shared/ui/empty-state';
import { FieldError } from '@/shared/ui/field-error';
import { NumberPad, ValueField } from '@/shared/ui/number-pad';
import { Screen } from '@/shared/ui/screen';
import { ScreenHeader } from '@/shared/ui/screen-header';
import { trySave } from '@/shared/ui/try-save';
import { useNumberEntry } from '@/shared/ui/use-number-entry';

import { deletePlate, listPlates, savePlate } from '../data/plate-store';
import { checkPlate, type PlateProblem } from '../domain/plates';
import { text } from './text';

/** Up to 99 plates. */
const COUNT: NumberFormat = { integers: 2, decimals: 0 };

/** Weight and number of some plates. Without `id`, new ones. */
export function PlateFormScreen({ id }: { id?: number }) {
  const db = useDatabase();
  const unit = useSetting('weightUnit');
  const plates = useStored(listPlates);
  const saved = plates.find((plate) => plate.id === id);
  const { values, active, open, press } = useNumberEntry<'weight' | 'count'>(
    {
      weight: saved ? formatWeight(saved.weightKg, unit) : '',
      count: String(saved?.count ?? 4),
    },
    'weight',
    { weight: WEIGHT, count: COUNT },
  );
  const [problem, setProblem] = useState<PlateProblem | null>(null);

  if (id !== undefined && !saved) {
    return (
      <Screen>
        <EmptyState title={text.goneTitle} action={text.back} onAction={router.back} />
      </Screen>
    );
  }

  const save = () => {
    const weightKg = readWeight(values.weight, unit, saved?.weightKg ?? null);
    const count = parseEntry(values.count);
    const found = checkPlate(
      weightKg,
      count,
      plates.filter((plate) => plate.id !== id),
    );
    setProblem(found);
    if (found || !weightKg || !count) return;
    if (trySave(() => savePlate(db, { weightKg, count }, id))) router.back();
  };
  const remove = (plate: number) => {
    router.back();
    trySave(() => deletePlate(db, plate));
  };

  return (
    <Screen
      footer={
        <>
          {problem && <FieldError message={text.problems[problem]} />}
          <NumberPad
            decimals={active === 'weight'}
            onKey={(key) => {
              press(key);
              setProblem(null);
            }}
          />
          <Button label={text.save} onPress={save} />
        </>
      }
    >
      <ScrollView>
        <ScreenHeader title={saved ? text.editTitle : text.newTitle} onBack={router.back} compact>
          {saved && (
            <IconButton
              icon="trash"
              accessibilityLabel={text.remove}
              onPress={() => remove(saved.id)}
            />
          )}
        </ScreenHeader>
        <View style={styles.form}>
          <ValueField
            label={text.weight}
            value={values.weight}
            unit={unit}
            active={active === 'weight'}
            onPress={() => open('weight')}
          />
          <ValueField
            label={text.howMany}
            value={values.count}
            active={active === 'count'}
            onPress={() => open('count')}
          />
        </View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  form: { flexDirection: 'row', gap: space.s, padding: space.l },
});
