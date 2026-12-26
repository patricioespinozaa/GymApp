import { router } from 'expo-router';
import type { ReactNode } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';

import { useSetting } from '@/shared/platform/settings';
import { useStored } from '@/shared/platform/stored';
import { space } from '@/shared/theme/tokens';
import { Button } from '@/shared/ui/button';
import { EmptyState } from '@/shared/ui/empty-state';
import { ListRow } from '@/shared/ui/list-row';
import { Screen } from '@/shared/ui/screen';
import { ScreenHeader } from '@/shared/ui/screen-header';

import { getRoutine } from '../data/routine-store';
import { GoneState } from './gone-state';
import { RoutineFacts } from './routine-facts';
import { goalText, text, weightText } from './text';

interface Props {
  id: number;
  /** Main button, for what another feature does with the routine. */
  action?: ReactNode;
}

/** A routine. Pressing an exercise opens its goal. */
export function RoutineScreen({ id, action }: Props) {
  const routine = useStored((db) => getRoutine(db, id));
  const unit = useSetting('weightUnit');
  if (!routine) return <GoneState title={text.goneTitle} />;

  const { name, exercises } = routine;
  const add = () => router.push({ pathname: '/routine/[id]/add', params: { id } });
  const header = (
    <ScreenHeader title={name} onBack={router.back}>
      <Button
        label={text.edit}
        kind="quiet"
        icon="edit"
        onPress={() => router.push({ pathname: '/routine/[id]/edit', params: { id } })}
      />
    </ScreenHeader>
  );

  if (exercises.length === 0) {
    return (
      <Screen>
        {header}
        <EmptyState
          title={text.emptyTitle}
          detail={text.emptyDetail}
          action={text.addExercises}
          onAction={add}
        />
      </Screen>
    );
  }
  return (
    <Screen footer={action}>
      <FlatList
        data={exercises}
        keyExtractor={(entry) => String(entry.id)}
        ListHeaderComponent={
          <>
            {header}
            <View style={styles.size}>
              <RoutineFacts exercises={exercises} />
            </View>
          </>
        }
        ListFooterComponent={
          <View style={styles.add}>
            <Button label={text.addExercises} kind="secondary" icon="plus" onPress={add} />
          </View>
        }
        renderItem={({ item: { id: entry, exercise, goal } }) => (
          <View style={styles.margin}>
            <ListRow
              title={exercise.name}
              detail={goalText(exercise, goal)}
              value={weightText(goal, unit)}
              onPress={() =>
                router.push({ pathname: '/routine/[id]/goal/[entry]', params: { id, entry } })
              }
            />
          </View>
        )}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  size: { paddingBottom: space.s, paddingHorizontal: space.l },
  margin: { paddingHorizontal: space.l },
  add: { paddingHorizontal: space.l, paddingVertical: space.xl },
});
