import { router } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';

import { formatWeight } from '@/shared/lib/weight';
import { useSetting } from '@/shared/platform/settings';
import { useStored } from '@/shared/platform/stored';
import { space } from '@/shared/theme/tokens';
import { AppText } from '@/shared/ui/app-text';
import { Button } from '@/shared/ui/button';
import { ListRow } from '@/shared/ui/list-row';
import { Screen } from '@/shared/ui/screen';
import { ScreenHeader } from '@/shared/ui/screen-header';

import { getEmptyWeights, listPlates } from '../data/plate-store';
import type { Implement } from '../domain/plates';
import { implementNames, text } from './text';

const implementRoutes = {
  bar: '/settings/plates/bar',
  dumbbell: '/settings/plates/dumbbell',
} as const;

/** The plates of the user, and what the bar and the dumbbells weigh without them. */
export function PlatesScreen() {
  const plates = useStored(listPlates);
  const empty = useStored(getEmptyWeights);
  const unit = useSetting('weightUnit');
  const weight = (kilograms: number) => `${formatWeight(kilograms, unit)} ${unit}`;
  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.scroll}>
        <ScreenHeader title={text.title} onBack={router.back} />
        <View style={styles.sections}>
          <AppText color="inkMuted">{text.detail}</AppText>
          <View>
            {plates.map(({ id, weightKg, count }) => (
              <ListRow
                key={id}
                title={weight(weightKg)}
                detail={text.count(count)}
                onPress={() =>
                  router.push({ pathname: '/settings/plates/[id]', params: { id } })
                }
              />
            ))}
          </View>
          <Button
            label={text.add}
            kind={plates.length > 0 ? 'secondary' : 'primary'}
            icon="plus"
            onPress={() => router.push('/settings/plates/new')}
          />
          <View>
            <AppText variant="heading" accessibilityRole="header">
              {text.emptySection}
            </AppText>
            {(Object.keys(implementRoutes) as Implement[]).map((kind) => (
              <ListRow
                key={kind}
                title={implementNames[kind]}
                detail={empty[kind] > 0 ? weight(empty[kind]) : text.notCounted}
                onPress={() => router.push(implementRoutes[kind])}
              />
            ))}
          </View>
        </View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  scroll: { paddingBottom: space.xl },
  sections: { gap: space.l, paddingHorizontal: space.l },
});
