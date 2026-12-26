import { useLocalSearchParams } from 'expo-router';

import { PlateFormScreen } from '@/features/plates';

export default function EditPlate() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <PlateFormScreen id={Number(id)} />;
}
