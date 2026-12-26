import { useLocalSearchParams } from 'expo-router';

import { ExerciseFormScreen } from '@/features/exercises';

export default function EditExercise() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <ExerciseFormScreen id={Number(id)} />;
}
