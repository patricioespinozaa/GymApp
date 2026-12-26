import { RoutinesScreen } from '@/features/routines';
import { useDueRoutineId } from '@/features/workouts';

export default function Routines() {
  return <RoutinesScreen dueId={useDueRoutineId()} />;
}
