import { useLocalSearchParams } from 'expo-router';

import { RoutineScreen } from '@/features/routines';

export default function Routine() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <RoutineScreen id={Number(id)} />;
}
