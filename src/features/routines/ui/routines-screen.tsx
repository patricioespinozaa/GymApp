import { router } from 'expo-router';
import { FlatList, Pressable, StyleSheet, View } from 'react-native';

import { useStored } from '@/shared/platform/stored';
import { space } from '@/shared/theme/tokens';
import { AppText } from '@/shared/ui/app-text';
import { IconButton } from '@/shared/ui/button';
import { EmptyState } from '@/shared/ui/empty-state';
import { LitPanel, Panel } from '@/shared/ui/panel';
import { Screen } from '@/shared/ui/screen';
import { ScreenHeader } from '@/shared/ui/screen-header';

import { listRoutines, type RoutineSummary } from '../data/routine-store';
import { text } from './text';

const create = () => router.push('/routine/new');

function RoutineCard({ routine, due }: { routine: RoutineSummary; due: boolean }) {
  const { id, name, exerciseCount, setCount } = routine;
  const Ground = due ? LitPanel : Panel;
  return (
    <Ground>
      <Pressable
        accessibilityRole="button"
        onPress={() => router.push({ pathname: '/routine/[id]', params: { id } })}
        style={({ pressed }) => [styles.card, pressed && styles.pressed]}
      >
        <View style={styles.words}>
          {due && (
            <AppText variant="caption" color="accentInk">
              {text.due}
            </AppText>
          )}
          <AppText variant={due ? 'title' : 'heading'}>{name}</AppText>
          <AppText variant="caption" color="inkMuted">
            {text.exercises(exerciseCount)}
          </AppText>
        </View>
        <View style={styles.sets}>
          <AppText variant="numeralL">{setCount}</AppText>
          <AppText variant="caption" color="inkMuted">
            {text.setUnit(setCount)}
          </AppText>
        </View>
      </Pressable>
    </Ground>
  );
}

interface Props {
  /** Routine to do next, which another feature knows. */
  dueId?: number | null;
}

export function RoutinesScreen({ dueId }: Props) {
  const routines = useStored(listRoutines);
  return (
    <Screen inTabs>
      <ScreenHeader title={text.title}>
        <IconButton icon="plus" accessibilityLabel={text.add} onPress={create} />
      </ScreenHeader>
      {routines.length === 0 ? (
        <EmptyState
          title={text.noneTitle}
          detail={text.noneDetail}
          action={text.create}
          onAction={create}
        />
      ) : (
        <FlatList
          contentContainerStyle={styles.list}
          data={routines}
          keyExtractor={(routine) => String(routine.id)}
          renderItem={({ item }) => <RoutineCard routine={item} due={item.id === dueId} />}
        />
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  list: { gap: space.m, paddingBottom: space.xl, paddingHorizontal: space.l },
  card: { alignItems: 'center', flexDirection: 'row', gap: space.m, padding: 20 },
  pressed: { opacity: 0.7 },
  words: { flex: 1, gap: 2 },
  sets: { alignItems: 'flex-end' },
});
