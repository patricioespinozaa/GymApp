import type { Load } from '@/features/exercises';
import { formatWeight } from '@/shared/lib/weight';
import { useSetting } from '@/shared/platform/settings';
import { useStored } from '@/shared/platform/stored';
import { AppText } from '@/shared/ui/app-text';
import { PlateStack } from '@/shared/ui/plate-stack';

import { getEmptyWeights, listPlates } from '../data/plate-store';
import { platesFor } from '../domain/plates';
import { text } from './text';

interface Props {
  /** `null` without weight. */
  weightKg: number | null;
  load: Load;
}

/** Plates of each side for a weight. Nothing for an exercise or a user without plates. */
export function PlatesOfSet({ weightKg, load }: Props) {
  const plates = useStored(listPlates);
  const empty = useStored(getEmptyWeights);
  const unit = useSetting('weightUnit');
  if (weightKg === null || plates.length === 0) return null;
  const loading = platesFor(weightKg, load, plates, empty);
  if (!loading) return null;
  if ('plates' in loading) return <PlateStack plates={loading.plates} unit={unit} />;
  const closest = [loading.below, loading.above]
    .filter((weight) => weight !== null)
    .map((weight) => formatWeight(weight, unit));
  return <AppText>{text.unreachable(closest, unit)}</AppText>;
}
