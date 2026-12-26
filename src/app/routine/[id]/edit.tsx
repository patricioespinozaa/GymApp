import { useLocalSearchParams } from 'expo-router';

import { EditRoutineScreen } from '@/features/routines';

export default function EditRoutine() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <EditRoutineScreen id={Number(id)} />;
}
