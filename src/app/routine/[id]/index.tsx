import { useLocalSearchParams } from 'expo-router';

import { RoutineScreen } from '@/features/routines';
import { StartButton } from '@/features/workouts';

export default function Routine() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <RoutineScreen id={Number(id)} action={<StartButton routineId={Number(id)} />} />;
}
