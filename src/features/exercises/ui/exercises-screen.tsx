import { router } from 'expo-router';

import { IconButton } from '@/shared/ui/button';
import { ListRow } from '@/shared/ui/list-row';
import { Screen } from '@/shared/ui/screen';
import { ScreenHeader } from '@/shared/ui/screen-header';

import { ExerciseBrowser } from './exercise-browser';
import { text } from './text';

const create = (name = '') => router.push({ pathname: '/exercise/new', params: { name } });

export function ExercisesScreen() {
  return (
    <Screen inTabs>
      <ScreenHeader title={text.title}>
        <IconButton icon="plus" accessibilityLabel={text.add} onPress={() => create()} />
      </ScreenHeader>
      <ExerciseBrowser
        onCreate={create}
        renderRow={({ id, name }, detail) => (
          <ListRow
            title={name}
            detail={detail}
            onPress={() => router.push({ pathname: '/exercise/[id]', params: { id } })}
          />
        )}
      />
    </Screen>
  );
}
