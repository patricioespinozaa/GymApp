import { router } from 'expo-router';

import { formatWeight } from '@/shared/lib/weight';
import { useSetting } from '@/shared/platform/settings';
import { useStored } from '@/shared/platform/stored';
import { ListRow } from '@/shared/ui/list-row';

import { listPlates } from '../data/plate-store';
import { text } from './text';

/** Row of "Ajustes" with the plates of the user. Opens "Mis discos". */
export function PlatesRow() {
  const plates = useStored(listPlates);
  const unit = useSetting('weightUnit');
  const weights = plates.map(({ weightKg }) => formatWeight(weightKg, unit)).join(' · ');
  return (
    <ListRow
      title={text.title}
      detail={weights ? `${weights} ${unit}` : text.none}
      onPress={() => router.push('/settings/plates')}
    />
  );
}
