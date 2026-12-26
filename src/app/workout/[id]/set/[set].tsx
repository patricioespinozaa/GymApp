import { useLocalSearchParams } from 'expo-router';

import { SetScreen, type SetField } from '@/features/workouts';

export default function Set() {
  const { id, set, field } = useLocalSearchParams<{ id: string; set: string; field?: SetField }>();
  return <SetScreen workoutId={Number(id)} setId={Number(set)} field={field} />;
}
