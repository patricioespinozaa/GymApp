import { router } from 'expo-router';
import { FlatList, StyleSheet } from 'react-native';

import { useStored } from '@/shared/platform/stored';
import { space } from '@/shared/theme/tokens';
import { IconButton } from '@/shared/ui/button';
import { EmptyState } from '@/shared/ui/empty-state';
import { ListRow } from '@/shared/ui/list-row';
import { Screen } from '@/shared/ui/screen';
import { ScreenHeader } from '@/shared/ui/screen-header';

import { listRoutines } from '../data/routine-store';
import { text } from './text';

const create = () => router.push('/routine/new');

export function RoutinesScreen() {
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
          renderItem={({ item }) => (
            <ListRow
              title={item.name}
              detail={text.exercises(item.exerciseCount)}
              onPress={() => router.push({ pathname: '/routine/[id]', params: { id: item.id } })}
            />
          )}
        />
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  list: { paddingBottom: space.xl, paddingHorizontal: space.l },
});
