import { useLocalSearchParams } from 'expo-router';

import { AddExercisesScreen } from '@/features/routines';

export default function AddExercises() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <AddExercisesScreen id={Number(id)} />;
}
