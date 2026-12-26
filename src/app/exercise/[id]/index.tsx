import { useLocalSearchParams } from 'expo-router';

import { ProgressScreen } from '@/features/workouts';

export default function ExerciseProgress() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <ProgressScreen exerciseId={Number(id)} />;
}
