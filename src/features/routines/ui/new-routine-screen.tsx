import { router } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { useDatabase } from '@/shared/platform/stored';
import { space } from '@/shared/theme/tokens';
import { Button } from '@/shared/ui/button';
import { Screen } from '@/shared/ui/screen';
import { ScreenHeader } from '@/shared/ui/screen-header';
import { TextField } from '@/shared/ui/text-field';
import { trySave } from '@/shared/ui/try-save';

import { createRoutine } from '../data/routine-store';
import { text } from './text';

export function NewRoutineScreen() {
  const db = useDatabase();
  const [name, setName] = useState('');
  const [checked, setChecked] = useState(false);
  const empty = name.trim() === '';

  const create = () => {
    setChecked(true);
    if (empty) return;
    trySave(() => {
      const id = createRoutine(db, name);
      router.replace({ pathname: '/routine/[id]', params: { id } });
    });
  };

  return (
    <Screen footer={<Button label={text.create} onPress={create} />}>
      <ScrollView keyboardShouldPersistTaps="handled">
        <ScreenHeader title={text.add} onBack={router.back} />
        <View style={styles.form}>
          <TextField
            label={text.name}
            value={name}
            onChange={setName}
            placeholder={text.namePlaceholder}
            error={checked && empty ? text.noName : undefined}
            autoFocus
            onSubmit={create}
          />
        </View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({ form: { paddingHorizontal: space.l } });
