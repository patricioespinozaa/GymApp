import { StyleSheet, TextInput, View } from 'react-native';

import { radius, size, space, type } from '@/shared/theme/tokens';
import { useTheme } from '@/shared/theme/use-theme';

import { Icon } from './icon';

interface Props {
  /** Says what is searched: "Buscar ejercicio". Also its accessible name. */
  label: string;
  value: string;
  onChange: (value: string) => void;
}

export function SearchField({ label, value, onChange }: Props) {
  const { colors } = useTheme();
  return (
    <View style={[styles.field, { backgroundColor: colors.surfaceRaised, borderColor: colors.control }]}>
      <Icon name="search" color="inkMuted" size={20} />
      <TextInput
        accessibilityLabel={label}
        autoCorrect={false}
        onChangeText={onChange}
        placeholder={label}
        placeholderTextColor={colors.inkMuted}
        returnKeyType="search"
        selectionColor={colors.accentInk}
        style={[styles.input, { color: colors.ink }]}
        value={value}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    alignItems: 'center',
    borderRadius: radius.m,
    borderWidth: 1,
    flexDirection: 'row',
    gap: space.m,
    paddingHorizontal: space.l,
  },
  // No line height: Android cuts the text of an input that has one.
  input: {
    flex: 1,
    fontFamily: type.body.fontFamily,
    fontSize: type.body.fontSize,
    minHeight: size.touch,
    minWidth: 0,
    paddingVertical: space.s,
  },
});
