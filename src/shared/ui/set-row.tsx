import { Pressable, StyleSheet, View } from 'react-native';

import { radius, size, space } from '@/shared/theme/tokens';
import { useTheme } from '@/shared/theme/use-theme';

import { AppText } from './app-text';
import { FieldError } from './field-error';
import { Icon } from './icon';

/** `failed`: the set could not be saved and its values are kept. */
export type SetState = 'pending' | 'done' | 'failed';

const text = {
  previous: (effort: string) => `antes ${effort}`,
  edit: (set: number, effort: string, previous?: string) =>
    `Cambiar serie ${set}: ${effort}${previous ? `, antes ${previous}` : ''}`,
  done: (set: number) => `Serie ${set} hecha`,
  failed: 'No se guardó. Toca la casilla para reintentar.',
};

interface Props {
  /** Position in the exercise, from 1. */
  number: number;
  /** What was done or is about to be, such as "5,5 × 10". */
  effort: string;
  /** Result of the last time, if there is one. */
  previous?: string;
  state: SetState;
  /** Opens the number pad. */
  onEdit: () => void;
  onToggle: () => void;
}

/** A set that is not the current one. It saves nothing: `onToggle` does. */
export function SetRow({ number, effort, previous, state, onEdit, onToggle }: Props) {
  const { colors } = useTheme();
  const done = state === 'done';
  return (
    <View>
      <View style={styles.row}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={text.edit(number, effort, previous)}
          onPress={onEdit}
          style={styles.values}
        >
          <AppText variant="numeralM" color="inkMuted" style={styles.number}>
            {number}
          </AppText>
          <AppText variant="numeralM" color={done ? 'ink' : 'inkMuted'}>
            {effort}
          </AppText>
          {previous && (
            <AppText variant="caption" color="inkMuted" style={styles.previous}>
              {text.previous(previous)}
            </AppText>
          )}
        </Pressable>
        <Pressable
          accessibilityRole="checkbox"
          accessibilityLabel={text.done(number)}
          accessibilityState={{ checked: done }}
          onPress={onToggle}
          style={styles.checkArea}
        >
          <View
            style={[
              styles.box,
              done
                ? { backgroundColor: colors.accent, borderColor: colors.accent }
                : { borderColor: colors.control },
            ]}
          >
            {done && <Icon name="check" color="onAccent" size={20} />}
          </View>
        </Pressable>
      </View>
      {state === 'failed' && (
        <View style={styles.error}>
          <FieldError message={text.failed} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { alignItems: 'center', flexDirection: 'row', paddingRight: space.xs },
  values: {
    alignContent: 'center',
    alignItems: 'center',
    columnGap: space.m,
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    minHeight: 52,
    paddingLeft: space.l,
  },
  number: { minWidth: 20 },
  previous: { flexGrow: 1, textAlign: 'right' },
  checkArea: {
    alignItems: 'center',
    height: size.touch,
    justifyContent: 'center',
    width: size.touch,
  },
  box: {
    alignItems: 'center',
    borderRadius: radius.s,
    borderWidth: 2,
    height: 32,
    justifyContent: 'center',
    width: 32,
  },
  error: { paddingBottom: space.m, paddingHorizontal: space.l },
});
