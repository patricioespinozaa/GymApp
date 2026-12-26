import { useState, type ReactElement } from 'react';
import { FlatList, ScrollView, StyleSheet, View } from 'react-native';

import { useStored } from '@/shared/platform/stored';
import { space } from '@/shared/theme/tokens';
import { Chip } from '@/shared/ui/chip';
import { EmptyState } from '@/shared/ui/empty-state';
import { SearchField } from '@/shared/ui/search-field';

import { listExercises } from '../data/exercise-store';
import { findExercises, MUSCLES, type Exercise, type Muscle } from '../domain/exercise';
import { muscleNames, text } from './text';

interface Props {
  /** `detail` is the muscle group. */
  renderRow: (exercise: Exercise, detail: string) => ReactElement;
  /** Creates an exercise with the name that was searched and not found. */
  onCreate: (name: string) => void;
}

/** The library, with its search and its filter. */
export function ExerciseBrowser({ renderRow, onCreate }: Props) {
  const library = useStored(listExercises);
  const [query, setQuery] = useState('');
  const [muscle, setMuscle] = useState<Muscle | null>(null);
  const found = findExercises(library, query, muscle);
  const name = query.trim();

  return (
    <FlatList
      contentContainerStyle={styles.list}
      data={found}
      keyExtractor={(exercise) => String(exercise.id)}
      keyboardShouldPersistTaps="handled"
      ListHeaderComponent={
        <>
          <View style={styles.margin}>
            <SearchField label={text.search} value={query} onChange={setQuery} />
          </View>
          <ScrollView
            contentContainerStyle={styles.chips}
            horizontal
            keyboardShouldPersistTaps="handled"
            showsHorizontalScrollIndicator={false}
          >
            <Chip label={text.all} selected={!muscle} onPress={() => setMuscle(null)} />
            {MUSCLES.map((one) => (
              <Chip
                key={one}
                label={muscleNames[one]}
                selected={muscle === one}
                onPress={() => setMuscle(one)}
              />
            ))}
          </ScrollView>
        </>
      }
      ListEmptyComponent={
        <EmptyState
          title={text.noneTitle}
          detail={text.noneDetail}
          action={name ? text.addNamed(name) : text.add}
          onAction={() => onCreate(name)}
        />
      }
      renderItem={({ item }) => (
        <View style={styles.margin}>{renderRow(item, muscleNames[item.muscle])}</View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  list: { flexGrow: 1, paddingBottom: space.xl },
  margin: { paddingHorizontal: space.l },
  chips: { gap: space.s, paddingHorizontal: space.l, paddingVertical: space.m },
});
