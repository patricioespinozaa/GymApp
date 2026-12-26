import { useLocalSearchParams } from 'expo-router';

import { ExerciseFormScreen } from '@/features/exercises';

export default function NewExercise() {
  const { name } = useLocalSearchParams<{ name?: string }>();
  return <ExerciseFormScreen name={name} />;
}
