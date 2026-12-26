import { useLocalSearchParams } from 'expo-router';

import { AddToWorkoutScreen } from '@/features/workouts';

export default function AddToWorkout() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <AddToWorkoutScreen id={Number(id)} />;
}
