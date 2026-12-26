import { useState, type ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { pressKey, REPS, WEIGHT, type NumberKey } from '@/shared/lib/number-entry';
import { space } from '@/shared/theme/tokens';
import { useTheme } from '@/shared/theme/use-theme';
import { AppText } from '@/shared/ui/app-text';
import { Button, IconButton } from '@/shared/ui/button';
import { Chip } from '@/shared/ui/chip';
import { CurrentSet } from '@/shared/ui/current-set';
import { ListRow } from '@/shared/ui/list-row';
import { NumberPad, ValueField } from '@/shared/ui/number-pad';
import { Panel } from '@/shared/ui/panel';
import { PlateStack } from '@/shared/ui/plate-stack';
import { ProgressStrip } from '@/shared/ui/progress-strip';
import { RestTimer } from '@/shared/ui/rest-timer';
import { SearchField } from '@/shared/ui/search-field';
import { SetRow, type SetState } from '@/shared/ui/set-row';
import { Stat } from '@/shared/ui/stat';
import { TabBar, type TabItem } from '@/shared/ui/tab-bar';

const REST = 120;
const muscles = ['Todos', 'Pecho', 'Espalda'];
const tabs: TabItem[] = [
  { key: 'today', label: 'Hoy', icon: 'home' },
  { key: 'routines', label: 'Rutinas', icon: 'routines' },
  { key: 'history', label: 'Historial', icon: 'calendar' },
  { key: 'exercises', label: 'Ejercicios', icon: 'dumbbell' },
];
const firstSets: SetState[] = ['done', 'failed', 'pending'];

function Section({ title, wide, children }: { title: string; wide?: boolean; children: ReactNode }) {
  return (
    <View style={styles.section}>
      <AppText variant="heading" accessibilityRole="header" style={styles.margin}>
        {title}
      </AppText>
      <View style={[styles.content, !wide && styles.margin]}>{children}</View>
    </View>
  );
}

/** Temporary start screen with every component, to check them on a phone. Nothing is saved. */
export function ComponentGalleryScreen() {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const [sets, setSets] = useState(firstSets);
  const [entry, setEntry] = useState({ weight: '5,5', reps: '10' });
  const [field, setField] = useState<'weight' | 'reps'>('weight');
  const [left, setLeft] = useState(84);
  const [query, setQuery] = useState('');
  const [muscle, setMuscle] = useState(muscles[0]);
  const [tab, setTab] = useState(tabs[0].key);
  const nothing = () => {};

  const type = (key: NumberKey) =>
    setEntry((now) => ({
      ...now,
      [field]: pressKey(now[field], key, field === 'weight' ? WEIGHT : REPS),
    }));
  const toggle = (index: number) =>
    setSets((now) =>
      now.map((state, i) => (i !== index ? state : state === 'done' ? 'pending' : 'done')),
    );

  return (
    <View style={[styles.screen, { backgroundColor: colors.bg }]}>
      <ScrollView
        contentContainerStyle={[styles.scroll, { paddingTop: insets.top + space.xl }]}
        keyboardShouldPersistTaps="handled"
      >
        <View style={[styles.margin, styles.top]}>
          <AppText variant="title" accessibilityRole="header" style={styles.grow}>
            Componentes
          </AppText>
          <IconButton icon="settings" accessibilityLabel="Ajustes" onPress={nothing} />
        </View>

        <Section title="Botones">
          <Button label="Empezar" onPress={nothing} />
          <Button label="Entrenamiento libre" kind="secondary" icon="plus" onPress={nothing} />
          <View style={styles.wrap}>
            <Button label="Editar" kind="quiet" icon="edit" onPress={nothing} />
            <Button label="Eliminar" kind="danger" onPress={nothing} />
            <Button label="Guardar" kind="secondary" disabled onPress={nothing} />
          </View>
        </Section>

        <Section title="Series">
          <Panel>
            {sets.map((state, index) => (
              <SetRow
                key={index}
                number={index + 1}
                effort="5,5 × 10"
                previous="5,5 × 9"
                state={state}
                onEdit={nothing}
                onToggle={() => toggle(index)}
              />
            ))}
          </Panel>
          <CurrentSet
            number={4}
            total={4}
            previous="5,5 × 9"
            values={[
              { label: 'Peso, 5,5 kg', text: '5,5', unit: 'kg' },
              { label: '10 repeticiones', text: '10' },
            ]}
            failed={false}
            onEdit={nothing}
            onMark={nothing}
          />
          <ProgressStrip parts={[1, 0.5, 0, 0]} />
        </Section>

        <Section title="Anotar una serie">
          <View style={styles.fields}>
            <ValueField
              label="Peso"
              value={entry.weight}
              unit="kg"
              active={field === 'weight'}
              onPress={() => setField('weight')}
            />
            <ValueField
              label="Reps"
              value={entry.reps}
              active={field === 'reps'}
              onPress={() => setField('reps')}
            />
          </View>
          <PlateStack plates={[1.5, 1.25]} unit="kg" />
          <NumberPad decimals={field === 'weight'} onKey={type} />
        </Section>

        <Section title="Descanso" wide>
          <RestTimer
            left={left}
            total={REST}
            onAdjust={(seconds) => setLeft((now) => Math.min(Math.max(now + seconds, 0), REST))}
            onSkip={() => setLeft(0)}
          />
        </Section>

        <Section title="Datos">
          <View style={styles.stats}>
            <Stat value="1 h 26" label="Duración" />
            <Stat value="28" label="Series" />
            <Stat value="1.936" unit="kg" label="Volumen" />
          </View>
        </Section>

        <Section title="Listas">
          <SearchField label="Buscar ejercicio" value={query} onChange={setQuery} />
          <View style={styles.wrap}>
            {muscles.map((name) => (
              <Chip
                key={name}
                label={name}
                selected={name === muscle}
                onPress={() => setMuscle(name)}
              />
            ))}
          </View>
          <View>
            <ListRow
              title="Torso"
              detail="9 ejercicios · 28 series"
              onPress={nothing}
            />
            <ListRow title="Elevaciones laterales" detail="Hombros" value="4 kg" />
          </View>
        </Section>
      </ScrollView>
      <TabBar items={tabs} current={tab} onSelect={setTab} bottomInset={insets.bottom} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  scroll: { gap: space.xxl, paddingBottom: space.xxl },
  top: { alignItems: 'center', flexDirection: 'row' },
  grow: { flex: 1 },
  margin: { marginHorizontal: space.l },
  section: { gap: space.m },
  content: { gap: space.m },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: space.s },
  stats: { columnGap: space.l, flexDirection: 'row', flexWrap: 'wrap', rowGap: space.m },
  fields: { flexDirection: 'row', gap: space.s },
});
