import { StyleSheet, View } from 'react-native';

import { formatMinutes } from '@/shared/lib/format';
import { space } from '@/shared/theme/tokens';
import { Stat } from '@/shared/ui/stat';

import { countSets, estimateMinutes, type RoutineExercise } from '../domain/routine';
import { text } from './text';

/** How long a routine is: exercises, sets and about how much time. */
export function RoutineFacts({ exercises }: { exercises: RoutineExercise[] }) {
  const sets = countSets(exercises);
  return (
    <View style={styles.row}>
      <Stat value={String(exercises.length)} label={text.exerciseUnit(exercises.length)} />
      <Stat value={String(sets)} label={text.setUnit(sets)} />
      <Stat value={formatMinutes(estimateMinutes(exercises))} label={text.time} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { columnGap: space.l, flexDirection: 'row', flexWrap: 'wrap', rowGap: space.s },
});
