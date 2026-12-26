import { useLocalSearchParams } from 'expo-router';

import { GoalScreen } from '@/features/routines';

export default function Goal() {
  const { id, entry } = useLocalSearchParams<{ id: string; entry: string }>();
  return <GoalScreen routineId={Number(id)} entryId={Number(entry)} />;
}
